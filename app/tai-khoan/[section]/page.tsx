import { notFound } from "next/navigation";
import AccountPageContent from "../../account/AccountPageContent";

const accountSections = new Set(["ho-so", "dia-chi", "bao-mat", "cai-dat", "don-hang", "quan-tri"]);

export default async function PersonalAccountSectionPage({
  params,
}: {
  params: Promise<{ section: string }>;
}) {
  const { section } = await params;
  if (!accountSections.has(section)) notFound();
  return <AccountPageContent />;
}
