import LegalPage from "@/components/ui/LegalPage";
import { pageMeta } from "@/lib/seo";
export const metadata = pageMeta({ title: "Privacy Policy", description: "How NDR Structure LLP collects, uses and protects personal information.", path: "/privacy-policy" });
export default function Page() {
  return <LegalPage title="Privacy Policy" intro="How we handle the information you share with us." sections={[
    { h: "Information we collect", p: ["When you submit an enquiry or application we collect the details you provide — such as your name, phone number, email address, property preferences, budget and message — and, for job applications, your resume.", "We may also record technical and campaign details such as the page you submitted from, referral source and UTM parameters to understand which channels reach you."] },
    { h: "How we use it", p: ["To respond to your enquiry, arrange site visits, share project information you request, and improve our services. We do not sell your personal information."] },
    { h: "Sharing", p: ["We may share information with service providers and project partners strictly as needed to fulfil your request, and where required by law."] },
    { h: "Retention and security", p: ["We keep personal information only as long as needed for the purposes above and apply reasonable safeguards. No method of transmission is completely secure."] },
    { h: "Your rights", p: ["You may request access to, correction of, or deletion of your personal information by contacting us using the details on the Contact page."] },
  ]} />;
}
