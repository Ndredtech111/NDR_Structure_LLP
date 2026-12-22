import LegalPage from "@/components/ui/LegalPage";
import { pageMeta } from "@/lib/seo";
export const metadata = pageMeta({ title: "RERA Disclosures", description: "RERA registration information and how to verify project registrations.", path: "/rera-disclosures" });
export default function Page() {
  return <LegalPage title="RERA Disclosures" intro="Transparency on project registrations under the Real Estate (Regulation and Development) Act, 2016." sections={[
    { h: "Project registrations", p: ["Registration numbers for each project will be published on its project page and listed here once confirmed: [RERA registration details — to be provided by the company]. No registration numbers are shown until verified."] },
    { h: "Verify independently", p: ["We encourage every buyer to verify a project's registration, promoter details, approvals and timelines on the official Karnataka RERA website before making a payment."] },
    { h: "Agent registration", p: ["Real estate agent registration details of NDR Structure LLP, where applicable: [to be provided by the company]."] },
  ]} />;
}
