import React from "react";

export default function PrivacyPolicy() {
  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-12">
        <h1 className="text-3xl font-bold tracking-tight text-black sm:text-4xl mb-4">
          Privacy Policy
        </h1>
        <p className="text-gray-500 font-medium text-sm">
          Last updated: December 21, 2026
        </p>
      </div>

      <div className="space-y-10">
        <section>
          <h2 className="text-xl font-bold text-black mb-3">1. Introduction</h2>
          <p className="text-gray-800 leading-relaxed text-base">
            Gem Folders (&quot;we&quot;, &quot;us&quot;, or &quot;our&quot;) operates the browser extension. This Privacy Policy explains how we collect, use, and protect your personal data when you use our services.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-black mb-3">2. Data We Collect</h2>
          <p className="text-gray-800 mb-4 text-base">We collect minimal data to provide our services:</p>
          <ul className="space-y-2 text-gray-800 text-base">
            <li className="flex items-start">
              <span className="mr-2 mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-black"></span>
              <span>
                <span className="font-bold text-black">Name:</span> We collect your name to personalize your experience and communicate with you effectively.
              </span>
            </li>
            <li className="flex items-start">
              <span className="mr-2 mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-black"></span>
              <span>
                <span className="font-bold text-black">Email:</span> We collect your email address to send you important information regarding your account and communication.
              </span>
            </li>
            <li className="flex items-start">
              <span className="mr-2 mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-black"></span>
              <span>
                <span className="font-bold text-black">Payment Information:</span> We collect payment details to process your orders securely. However, we do not store your payment information on our servers. Payments are processed by trusted third-party payment processors.
              </span>
            </li>
            <li className="flex items-start">
              <span className="mr-2 mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-black"></span>
              <span>
                <span className="font-bold text-black">Folders and Bookmarks:</span> If you sign in, the folders and bookmarks you create (including folder names and the titles and links of chats you organize) are synced to your account so you can use them on other devices. If you don&apos;t sign in, this data stays only in your browser. We never collect the content of your Gemini conversations.
              </span>
            </li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-bold text-black mb-3">3. How We Use Your Data</h2>
          <p className="text-gray-800 leading-relaxed text-base">
            We use your data to provide and improve our services. This includes personalizing your experience, processing payments, and communicating with you about your account.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-black mb-3">4. Third-Party Services</h2>
          <p className="text-gray-800 mb-4 text-base">
            We use trusted third-party services for specific functions:
          </p>
          <ul className="space-y-2 text-gray-800 text-base">
            <li className="flex items-start">
              <span className="mr-2 mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-black"></span>
              <span>
                <span className="font-bold text-black">Payment Processing:</span> We use Polar.sh for payment processing. We do not store your credit card details.
              </span>
            </li>
            <li className="flex items-start">
              <span className="mr-2 mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-black"></span>
              <span>
                <span className="font-bold text-black">Authentication and Storage:</span> We use Supabase to sign you in and to store your account and synced folders and bookmarks.
              </span>
            </li>
            <li className="flex items-start">
              <span className="mr-2 mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-black"></span>
              <span>
                <span className="font-bold text-black">Analytics:</span> We use PostHog (EU cloud) for anonymous usage analytics. See &quot;Analytics&quot; below for details.
              </span>
            </li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-bold text-black mb-3">5. Analytics</h2>
          <p className="text-gray-800 mb-4 text-base">
            We use PostHog, hosted in the EU, to understand how Gem Folders is used and to spot problems early:
          </p>
          <ul className="space-y-2 text-gray-800 text-base">
            <li className="flex items-start">
              <span className="mr-2 mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-black"></span>
              <span>
                <span className="font-bold text-black">Extension usage events:</span> The extension sends anonymous usage events to PostHog, such as how often features are used and errors like &quot;Gemini layout changed&quot;.
              </span>
            </li>
            <li className="flex items-start">
              <span className="mr-2 mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-black"></span>
              <span>
                <span className="font-bold text-black">Install ID:</span> Each installation has a random install ID. If you sign in, that install ID is linked to your account ID (not your email address).
              </span>
            </li>
            <li className="flex items-start">
              <span className="mr-2 mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-black"></span>
              <span>
                <span className="font-bold text-black">What we never collect:</span> We never collect your chat content, chat titles, folder names or prompts through analytics.
              </span>
            </li>
            <li className="flex items-start">
              <span className="mr-2 mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-black"></span>
              <span>
                <span className="font-bold text-black">Opting out:</span> You can turn analytics off at any time in the extension&apos;s Settings with the &quot;Share anonymous usage data&quot; toggle.
              </span>
            </li>
            <li className="flex items-start">
              <span className="mr-2 mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-black"></span>
              <span>
                <span className="font-bold text-black">Website:</span> This website uses cookieless PostHog page analytics. No analytics cookies are set.
              </span>
            </li>
            <li className="flex items-start">
              <span className="mr-2 mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-black"></span>
              <span>
                <span className="font-bold text-black">Uninstall survey:</span> The optional survey shown after uninstalling sends only the reason you choose, the extension version, your browser, the number of days since install and whether you wrote a comment. The comment text itself is not sent or stored.
              </span>
            </li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-bold text-black mb-3">6. Updates to the Privacy Policy</h2>
          <p className="text-gray-800 leading-relaxed text-base">
            We may update this Privacy Policy from time to time to reflect changes in our practices or for other operational, legal, or regulatory reasons. Any updates will be posted on this page, and we may notify you via email about significant changes.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-black mb-3">7. Contact Us</h2>
          <div className="text-gray-800 leading-relaxed space-y-1 text-base">
            <p>
              If you have any questions about this Privacy Policy, please contact us.
            </p>
            <p>
              Email: emirhankeskindev@gmail.com
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}
