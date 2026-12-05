import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { FloatingCompanion } from "@/components/ui/floating-companion";
import { SiteSettingsProvider } from "@/components/providers/site-settings-provider";
import { getResolvedStoreSettings } from "@/features/settings/queries";

export default async function StorefrontLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const settings = await getResolvedStoreSettings();

  return (
    <SiteSettingsProvider settings={settings}>
      <div className="flex min-h-screen flex-col relative">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer settings={settings} />
        <FloatingCompanion />
      </div>
    </SiteSettingsProvider>
  );
}
