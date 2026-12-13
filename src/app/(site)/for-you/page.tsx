import { pageMetadata } from "@/config/seo";
import ForYouContent from "./ForYouContent";

// A server file, so it can export metadata; the page itself stays a client
// component in ForYouContent.
export const metadata = pageMetadata({
  title: "For Physicians & Health Systems | NoteDoctor.AI",
  description:
    "How NoteDoctor.AI helps physicians, practice staff and health systems check prior authorization requirements up front and spend less time on paperwork.",
  path: "/for-you/",
});

export default function ForYouPage() {
  return <ForYouContent />;
}
