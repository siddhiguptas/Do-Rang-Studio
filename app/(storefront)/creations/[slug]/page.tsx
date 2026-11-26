import { redirect } from "next/navigation";

export default function CreationDetailRedirect({
  params,
}: {
  params: { slug: string };
}) {
  redirect(`/shop/${params.slug}`);
}
