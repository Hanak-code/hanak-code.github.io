import Carousel from "@/components/Carousel";
import { SITE, SITE_TITLE } from "./site";

export default function Page() {
  return (
    <>
      {/* The ring draws its own labels, so the page's only real text is this
          heading plus the project list. Without it the document had no name
          at all for a screen reader or a crawler. */}
      <h1 className="sr-only">{SITE_TITLE}</h1>
      <Carousel />
    </>
  );
}
