import { EXTENSION_ID } from "@/lib/constants";

const CHROME_STORE_URL =
  "https://chromewebstore.google.com/detail/gemini-folders-bookmarks/dnlonnjaceadodcffgillnlkgfoaclfi";

// TODO-confirm: replace with the real listing URL once the add-on is
// published on addons.mozilla.org.
export const FIREFOX_ADDON_URL =
  "https://addons.mozilla.org/firefox/addon/gemfolders/";

export function isFirefox(userAgent: string = globalThis.navigator?.userAgent ?? "") {
  return /Firefox\//.test(userAgent);
}

export function triggerPricingPurchase(planName: string) {
  // Firefox does not support externally_connectable, so a web page can never
  // message the extension there (and it can't open moz-extension:// pages
  // either). Send Firefox users to the add-on listing instead. Users who
  // already have the add-on upgrade from inside it: the Gemfolders sidebar
  // paywall, or Add-ons > Gemfolders > Options > "Upgrade to Pro"
  // (options.html#upgrade).
  if (isFirefox()) {
    globalThis.open(FIREFOX_ADDON_URL, "_blank");
    return;
  }

  interface ChromeRuntime {
    sendMessage: (
      extensionId: string,
      message: { action: string; plan?: string },
      callback?: (response: unknown) => void,
    ) => void;
    lastError?: { message: string };
  }

  interface Chrome {
    runtime?: ChromeRuntime;
  }

  const chrome = (globalThis as unknown as { chrome?: Chrome }).chrome;

  if (chrome?.runtime?.sendMessage) {
    chrome.runtime.sendMessage(
      EXTENSION_ID,
      { action: "TRIGGER_PURCHASE", plan: planName },
      (response: unknown) => {
        if (chrome.runtime?.lastError) {
          console.log(
            "Extension not found or communication error:",
            chrome.runtime.lastError,
          );
          globalThis.open(CHROME_STORE_URL, "_blank");
        } else {
          console.log("Extension response:", response);
        }
      },
    );
  } else {
    globalThis.open(CHROME_STORE_URL, "_blank");
  }
}
