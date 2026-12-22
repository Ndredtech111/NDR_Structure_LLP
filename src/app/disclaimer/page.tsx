import LegalPage from "@/components/ui/LegalPage";
import { pageMeta } from "@/lib/seo";
export const metadata = pageMeta({ title: "Disclaimer", description: "Important disclaimers regarding information on the NDR Structure LLP website.", path: "/disclaimer" });
export default function Page() {
  return <LegalPage title="Disclaimer" intro="Important information about the content of this website." sections={[
    { h: "General information only", p: ["Content on this website is for general information and is not legal, financial, tax or investment advice. Consult qualified professionals before making property decisions."] },
    { h: "No guaranteed returns", p: ["Real estate values can fall as well as rise. Nothing here promises or guarantees any return, appreciation or rental income."] },
    { h: "Illustrative content", p: ["Imagery, renderings, plans and sample listings are illustrative and may not represent the final product. Specifications, amenities and prices are subject to change and confirmation."] },
    { h: "Third-party information", p: ["Links to third-party sites are provided for convenience; we are not responsible for their content."] },
  ]} />;
}
