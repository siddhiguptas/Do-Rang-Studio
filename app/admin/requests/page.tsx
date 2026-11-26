import { getCommissionRequests } from "@/features/commissions/admin-actions";
import { RequestsView } from "./requests-view";

export const revalidate = 0;

export default async function AdminRequestsPage() {
  const requests = await getCommissionRequests();

  return (
    <div className="py-2">
      <RequestsView initialRequests={requests} />
    </div>
  );
}
