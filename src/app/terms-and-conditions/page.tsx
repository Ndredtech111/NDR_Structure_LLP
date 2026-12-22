import LegalPage from "@/components/ui/LegalPage";
import { pageMeta } from "@/lib/seo";
export const metadata = pageMeta({ title: "Terms & Conditions", description: "Terms governing use of the NDR Structure LLP website.", path: "/terms-and-conditions" });
export default function Page() {
  return <LegalPage title="Terms & Conditions" intro="Please read these terms before using this website." sections={[
    { h: "Use of this website", p: ["This website is provided for general information about NDR Structure LLP and the properties and services it offers. By using it you agree to these terms."] },
    { h: "Information accuracy", p: ["We take care to keep information accurate, but project details, specifications, availability and pricing may change without notice and do not constitute an offer or contract. Images are illustrative."] },
    { h: "Enquiries", p: ["Submitting an enquiry does not create a binding agreement for the purchase or sale of any property."] },
    { h: "Intellectual property", p: ["All content, branding and design on this website belongs to NDR Structure LLP or its licensors and may not be reproduced without permission."] },
    { h: "Limitation of liability", p: ["To the extent permitted by law, NDR Structure LLP is not liable for losses arising from reliance on information on this website. Governing law and jurisdiction: [to be confirmed by counsel]."] },
  ]} />;
}
