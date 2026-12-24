import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { StickyMobileBar } from "@/components/layout/StickyMobileBar";

export default function PublicLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div id="top" className="flex min-h-screen flex-col bg-white text-[#0B2D71]">
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
      <StickyMobileBar />
    </div>
  );
}
