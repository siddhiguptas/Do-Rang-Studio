import { getEnquiriesAdmin } from "@/features/enquiries/admin-actions";
import { EnquiriesList } from "./enquiries-list";

export const revalidate = 0;

export default async function AdminEnquiriesPage() {
  const enquiries = await getEnquiriesAdmin();

  return (
    <div className="py-2">
      <EnquiriesList initialEnquiries={enquiries} />
    </div>
  );
}
