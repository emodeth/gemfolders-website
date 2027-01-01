import ChromeLogo from "./ChromeLogo";
import { closingSection } from "@/lib/data";

/** The one install button, used in the hero and at the end of the page. */
const AddToChrome = () => (
  <div className="flex flex-col items-center">
    <a
      href={closingSection.chromeStoreUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex h-[50px] items-center gap-2.5 whitespace-nowrap rounded-full bg-primary pl-[18px] pr-6 text-base font-medium text-white transition-colors hover:bg-[#1883fe] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
    >
      <ChromeLogo className="size-[22px] shrink-0" />
      Add to Chrome
    </a>
    <p className="mt-3 text-sm text-neutral-600">Free · No credit card</p>
  </div>
);

export default AddToChrome;
