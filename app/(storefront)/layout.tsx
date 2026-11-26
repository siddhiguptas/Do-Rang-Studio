import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { FloatingCompanion } from "@/components/ui/floating-companion";

export default function StorefrontLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-col relative">
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
      <FloatingCompanion />
    </div>
  );
}
