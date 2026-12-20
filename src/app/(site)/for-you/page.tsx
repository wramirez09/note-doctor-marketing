import { pageMetadata } from "@/config/seo";
import ForYouContent from "./ForYouContent";

export const metadata = pageMetadata({
  title: "For Physicians & Health Systems | NoteDoctor.AI",
  description:
    "How NoteDoctor.AI helps physicians, practice staff and health systems check prior authorization requirements up front and spend less time on paperwork.",
  path: "/for-you/",
});

export default function ForYouPage() {
  return <ForYouContent />;
}
