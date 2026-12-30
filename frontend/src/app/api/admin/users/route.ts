import { NextResponse } from "next/server";
import { z } from "zod";
import { getAppBaseUrl, resolveCrmActor } from "@/lib/crmAuth";

const createUserSchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters").max(100),
  email: z.string().trim().email("Valid email is required").max(150),
  role: z.enum(["Admin", "Sales Executive", "Coordinator"]),
  has_access: z.boolean().optional().default(true),
});

const patchUserSchema = z
  .object({
    id: z.string().trim().min(1, "User ID is required"),
    name: z.string().trim().min(2, "Name must be at least 2 characters").max(100).optional(),
    email: z.string().trim().email("Valid email is required").max(150).optional(),
    role: z.enum(["Admin", "Sales Executive", "Coordinator"]).optional(),
    has_access: z.boolean().optional(),
  })
  .refine(
    (val) =>
      val.name !== undefined ||
      val.email !== undefined ||
      val.role !== undefined ||
      val.has_access !== undefined,
    { message: "No fields provided to update" }
  );

async function findAuthUserByEmail(
  supabaseAdmin: NonNullable<ReturnType<typeof import("@/lib/crmAuth").getSupabaseAdminClient>>,
  email: string
) {
  const target = email.trim().toLowerCase();
  let page = 1;
  while (page <= 10) {
    const { data, error } = await supabaseAdmin.auth.admin.listUsers({
      page,
      perPage: 100,
    });
    if (error || !data?.users?.length) break;
    const match = data.users.find((u) => u.email?.toLowerCase() === target);
    if (match) return match;
    if (data.users.length < 100) break;
    page += 1;
  }
  return null;
}

export async function GET(request: Request) {
  const auth = await resolveCrmActor(request);
  if (!auth.ok) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }

  const { data, error } = await auth.supabaseAdmin
    .from("crm_users")
    .select("*")
    .order("name", { ascending: true });

  if (error) {
    const status = error.code === "42501" ? 403 : 500;
    return NextResponse.json(
      { error: error.message, code: error.code, users: [] },
      { status }
    );
  }

  return NextResponse.json({ users: data ?? [], actor: auth.actor });
}

export async function POST(request: Request) {
  const auth = await resolveCrmActor(request);
  if (!auth.ok) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }

  if (!auth.actor.isAdmin) {
    return NextResponse.json(
      { error: "Forbidden: Only Admin users can invite or create CRM users." },
      { status: 403 }
    );
  }

  try {
    const body = await request.json();
    const parsed = createUserSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid user payload" },
        { status: 400 }
      );
    }

    const normalizedEmail = parsed.data.email.toLowerCase();

    // Check if already in crm_users
    const { data: existingCrm } = await auth.supabaseAdmin
      .from("crm_users")
      .select("id")
      .ilike("email", normalizedEmail)
      .maybeSingle();

    if (existingCrm) {
      return NextResponse.json(
        { error: "A CRM user with this email already exists." },
        { status: 409 }
      );
    }

    // Send Supabase Auth invitation email
    const baseUrl = getAppBaseUrl(request);
    const redirectTo = `${baseUrl}/auth/callback?next=/admin/set-password`;

    let invited = false;
    let inviteNote = "";
    const existingAuthUser = await findAuthUserByEmail(
      auth.supabaseAdmin,
      normalizedEmail
    );

    if (!existingAuthUser) {
      const { data: inviteData, error: inviteError } =
        await auth.supabaseAdmin.auth.admin.inviteUserByEmail(normalizedEmail, {
          redirectTo,
          data: {
            name: parsed.data.name,
            role: parsed.data.role,
          },
        });

      if (inviteError) {
        return NextResponse.json(
          { error: `Failed to send Supabase invite email: ${inviteError.message}` },
          { status: 500 }
        );
      }

      invited = true;
      inviteNote = `Invite email sent to ${normalizedEmail}.`;

      // If access is created as revoked, ensure Auth user is banned as defense-in-depth
      if (!parsed.data.has_access && inviteData.user?.id) {
        await auth.supabaseAdmin.auth.admin.updateUserById(inviteData.user.id, {
          ban_duration: "876000h",
        });
      }
    } else {
      inviteNote = "Existing Supabase Auth account linked to CRM.";
      if (!parsed.data.has_access) {
        await auth.supabaseAdmin.auth.admin.updateUserById(existingAuthUser.id, {
          ban_duration: "876000h",
        });
      } else {
        await auth.supabaseAdmin.auth.admin.updateUserById(existingAuthUser.id, {
          ban_duration: "none",
        });
      }
    }

    const { data, error } = await auth.supabaseAdmin
      .from("crm_users")
      .insert([
        {
          name: parsed.data.name,
          email: normalizedEmail,
          role: parsed.data.role,
          has_access: parsed.data.has_access,
        },
      ])
      .select("*")
      .single();

    if (error) {
      const status = error.code === "42501" ? 403 : 500;
      return NextResponse.json({ error: error.message, code: error.code }, { status });
    }

    return NextResponse.json(
      { success: true, user: data, invited, message: inviteNote },
      { status: 201 }
    );
  } catch {
    return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
  }
}

export async function PATCH(request: Request) {
  const auth = await resolveCrmActor(request);
  if (!auth.ok) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }

  if (!auth.actor.isAdmin) {
    return NextResponse.json(
      { error: "Forbidden: Only Admin users can update CRM users." },
      { status: 403 }
    );
  }

  try {
    const body = await request.json();
    const parsed = patchUserSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid update payload" },
        { status: 400 }
      );
    }

    const updates: Record<string, string | boolean> = {};
    if (parsed.data.name !== undefined) updates.name = parsed.data.name;
    if (parsed.data.email !== undefined) updates.email = parsed.data.email.toLowerCase();
    if (parsed.data.role !== undefined) updates.role = parsed.data.role;
    if (parsed.data.has_access !== undefined) updates.has_access = parsed.data.has_access;

    const { data, error } = await auth.supabaseAdmin
      .from("crm_users")
      .update(updates)
      .eq("id", parsed.data.id)
      .select("*")
      .single();

    if (error) {
      const status = error.code === "42501" ? 403 : 500;
      return NextResponse.json({ error: error.message, code: error.code }, { status });
    }

    // Sync ban state in Supabase Auth when has_access changes
    if (parsed.data.has_access !== undefined && data?.email) {
      const authUser = await findAuthUserByEmail(auth.supabaseAdmin, data.email);
      if (authUser) {
        await auth.supabaseAdmin.auth.admin.updateUserById(authUser.id, {
          ban_duration: parsed.data.has_access ? "none" : "876000h",
        });
      }
    }

    return NextResponse.json({ success: true, user: data });
  } catch {
    return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
  }
}

export async function DELETE(request: Request) {
  const auth = await resolveCrmActor(request);
  if (!auth.ok) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }

  if (!auth.actor.isAdmin) {
    return NextResponse.json(
      { error: "Forbidden: Only Admin users can delete CRM users." },
      { status: 403 }
    );
  }

  try {
    const { id } = await request.json();
    if (!id) {
      return NextResponse.json({ error: "User ID required" }, { status: 400 });
    }

    const { data: targetUser } = await auth.supabaseAdmin
      .from("crm_users")
      .select("email")
      .eq("id", id)
      .maybeSingle();

    // Unassign any leads linked to this user before deletion
    await auth.supabaseAdmin.from("enquiries").update({ assigned_to: null }).eq("assigned_to", id);

    const { error } = await auth.supabaseAdmin.from("crm_users").delete().eq("id", id);
    if (error) {
      const status = error.code === "42501" ? 403 : 500;
      return NextResponse.json({ error: error.message, code: error.code }, { status });
    }

    if (targetUser?.email) {
      const authUser = await findAuthUserByEmail(auth.supabaseAdmin, targetUser.email);
      if (authUser) {
        await auth.supabaseAdmin.auth.admin.deleteUser(authUser.id);
      }
    }

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
  }
}
