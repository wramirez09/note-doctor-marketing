import { pageMetadata } from "@/config/seo";
import Breadcrumb from "@/components/Common/Breadcrumb";
import Contact from "@/components/Contact";

export const metadata = pageMetadata({
  title: "Contact NoteDoctor.AI | Sales, Support & Partnerships",
  description:
    "Talk to the NoteDoctor.AI team about prior authorization screening for your practice or health system, support, or partnerships.",
  path: "/contact/",
});

const ContactPage = () => {
  return (
    <div style={{ backgroundColor: "var(--bg2)" }}>
      <Breadcrumb pageName="Contact Page" />

      <Contact showNewsLetterSignUp={false} />
    </div>
  );
};

export default ContactPage;
