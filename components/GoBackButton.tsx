"use client";

import { Button } from "@/components/ui/button";

export default function GoBackButton() {
  const goBack = () => {
    // A page opened in a new tab has nothing to go back to.
    if (window.history.length > 1) window.history.back();
    else window.location.assign("/");
  };

  return (
    <Button
      type="button"
      variant="outline"
      onClick={goBack}
      className="min-h-13 cursor-pointer bg-white px-6 hover:border-primary"
    >
      Go back
    </Button>
  );
}
