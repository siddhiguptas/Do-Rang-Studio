import { getSiteSettingsAdmin } from "@/features/settings/admin-actions";
import { SiteSettingsForm } from "./settings-form";

export const revalidate = 0;

export default async function AdminSettingsPage() {
  const settings = await getSiteSettingsAdmin();

  return (
    <div className="py-2">
      <SiteSettingsForm initialSettings={settings} />
    </div>
  );
}
