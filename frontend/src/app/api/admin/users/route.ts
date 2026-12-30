import { NextResponse } from "next/server";
import { z } from "zod";
import { resolveCrmActor } from "@/lib/crmAuth";

const createUserSchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters").max(100),
  email: z.string().trim().email("Valid email is required").max(150),
  password: z.string().min(6, "Password must be at least 6 characters").max(128),
  role: z.enum(["Admin", "Sales Executive", "Coordinator"]),
  has_access: z.boolean().optional().default(true),
});

const patchUserSchema = z
  .object({
    id: z.string().trim().min(1, "User ID is required"),
    name: z.string().trim().min(2, "Name must be at least 2 characters").max(100).optional(),
    email: z.string().trim().email("Valid email is required").max(150).optional(),
    password: z.string().min(6, "Password must be at least 6 characters").max(128).optional(),
    role: z.enum(["Admin", "Sales Executive", "Coordinator"]).optional(),
    has_access: z.boolean().optional(),
  })
  .refine(
    (val) =>
      val.name !== undefined ||
      val.email !== undefined ||
      val.password !== undefined ||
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

    // Create Supabase Auth user directly with confirmed email and password (no email invite)
    const { data: createdAuthData, error: createAuthError } =
      await auth.supabaseAdmin.auth.admin.createUser({
        email: normalizedEmail,
        password: parsed.data.password,
        email_confirm: true,
        user_metadata: {
          name: parsed.data.name,
          role: parsed.data.role,
        },
      });

    if (createAuthError || !createdAuthData.user) {
      const msg = createAuthError?.message || "Failed to create authentication account.";
      const isDuplicate =
        /already|registered|exists/i.test(msg);
      return NextResponse.json(
        {
          error: isDuplicate
            ? "An account with this email already exists."
            : msg,
        },
        { status: isDuplicate ? 409 : 400 }
      );
    }

    // If created with access revoked, ban the auth user as defense-in-depth
    if (!parsed.data.has_access) {
      await auth.supabaseAdmin.auth.admin.updateUserById(createdAuthData.user.id, {
        ban_duration: "876000h",
      });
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
      // Roll back the Auth user if inserting into crm_users failed
      await auth.supabaseAdmin.auth.admin.deleteUser(createdAuthData.user.id);
      const status = error.code === "42501" ? 403 : 500;
      return NextResponse.json({ error: error.message, code: error.code }, { status });
    }

    return NextResponse.json(
      {
        success: true,
        user: data,
        message: `User created for ${normalizedEmail}. Share these login credentials with the user.`,
      },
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

    const { data: existingBeforeUpdate } = await auth.supabaseAdmin
      .from("crm_users")
      .select("*")
      .eq("id", parsed.data.id)
      .maybeSingle();

    const updates: Record<string, string | boolean> = {};
    if (parsed.data.name !== undefined) updates.name = parsed.data.name;
    if (parsed.data.email !== undefined) updates.email = parsed.data.email.toLowerCase();
    if (parsed.data.role !== undefined) updates.role = parsed.data.role;
    if (parsed.data.has_access !== undefined) updates.has_access = parsed.data.has_access;

    let data = existingBeforeUpdate;
    if (Object.keys(updates).length > 0) {
      const updatedRes = await auth.supabaseAdmin
        .from("crm_users")
        .update(updates)
        .eq("id", parsed.data.id)
        .select("*")
        .single();

      if (updatedRes.error) {
        const status = updatedRes.error.code === "42501" ? 403 : 500;
        return NextResponse.json(
          { error: updatedRes.error.message, code: updatedRes.error.code },
          { status }
        );
      }
      data = updatedRes.data;
    }

    if (!data) {
      return NextResponse.json({ error: "CRM user not found." }, { status: 404 });
    }

    // Sync Supabase Auth user (password reset, email change, metadata, and ban state)
    const lookupEmail = existingBeforeUpdate?.email || data.email;
    const authUser = lookupEmail
      ? await findAuthUserByEmail(auth.supabaseAdmin, lookupEmail)
      : null;

    if (authUser) {
      const authUpdate: {
        email?: string;
        email_confirm?: boolean;
        password?: string;
        ban_duration?: string;
        user_metadata?: { name: string; role: string };
      } = {};

      if (parsed.data.email && parsed.data.email.toLowerCase() !== lookupEmail.toLowerCase()) {
        authUpdate.email = parsed.data.email.toLowerCase();
        authUpdate.email_confirm = true;
      }
      if (parsed.data.password) {
        authUpdate.password = parsed.data.password;
      }
      if (parsed.data.has_access !== undefined) {
        authUpdate.ban_duration = parsed.data.has_access ? "none" : "876000h";
      }
      if (parsed.data.name !== undefined || parsed.data.role !== undefined) {
        authUpdate.user_metadata = { name: data.name, role: data.role };
      }

      if (Object.keys(authUpdate).length > 0) {
        const { error: authUpdErr } = await auth.supabaseAdmin.auth.admin.updateUserById(
          authUser.id,
          authUpdate
        );
        if (authUpdErr) {
          return NextResponse.json(
            { error: `Updated CRM profile, but Auth update failed: ${authUpdErr.message}` },
            { status: 400 }
          );
        }
      }
    } else if (parsed.data.password && data.email) {
      // Create Auth credentials if a legacy CRM user row had no Auth account yet
      const { data: newAuth, error: authCreateErr } =
        await auth.supabaseAdmin.auth.admin.createUser({
          email: data.email.toLowerCase(),
          password: parsed.data.password,
          email_confirm: true,
          user_metadata: { name: data.name, role: data.role },
        });
      if (authCreateErr) {
        return NextResponse.json(
          { error: `Updated CRM profile, but failed to set password: ${authCreateErr.message}` },
          { status: 400 }
        );
      }
      if (!data.has_access && newAuth.user) {
        await auth.supabaseAdmin.auth.admin.updateUserById(newAuth.user.id, {
          ban_duration: "876000h",
        });
      }
    }

    return NextResponse.json({
      success: true,
      user: data,
      passwordUpdated: Boolean(parsed.data.password),
    });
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
