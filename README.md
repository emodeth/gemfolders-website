<p align="center">
  <img src="app/icon.png" alt="Gemfolders Logo" width="128" height="128" />
</p>

<h1 align="center">Gemfolders</h1>

<p align="center">
  <strong>Organize your Gemini conversations and ideas in one place.</strong>
</p>

<p align="center">
  <a href="https://chromewebstore.google.com/detail/gemini-folders-bookmarks/dnlonnjaceadodcffgillnlkgfoaclfi">
    <img src="https://img.shields.io/badge/Chrome_Web_Store-Install-4285F4?style=for-the-badge&logo=googlechrome&logoColor=white" alt="Chrome Web Store" />
  </a>
  &nbsp;
  <a href="https://www.gemfolders.com">
    <img src="https://img.shields.io/badge/Website-gemfolders.com-FF6F61?style=for-the-badge&logo=googlechrome&logoColor=white" alt="Website" />
  </a>
</p>

<p align="center">
  <a href="https://chromewebstore.google.com/detail/gemini-folders-bookmarks/dnlonnjaceadodcffgillnlkgfoaclfi">
    <img src="https://img.shields.io/chrome-web-store/rating/dnlonnjaceadodcffgillnlkgfoaclfi?style=flat-square&label=Rating" alt="Chrome Web Store Rating" />
  </a>
  <a href="https://chromewebstore.google.com/detail/gemini-folders-bookmarks/dnlonnjaceadodcffgillnlkgfoaclfi">
    <img src="https://img.shields.io/endpoint?url=https%3A%2F%2Fwww.gemfolders.com%2Fapi%2Fbadge%2Fusers&style=flat-square&label=Users" alt="Chrome Web Store Users" />
  </a>
  <a href="https://chromewebstore.google.com/detail/gemini-folders-bookmarks/dnlonnjaceadodcffgillnlkgfoaclfi">
    <img src="https://img.shields.io/chrome-web-store/v/dnlonnjaceadodcffgillnlkgfoaclfi?style=flat-square&label=Version" alt="Chrome Web Store Version" />
  </a>
  <img src="https://img.shields.io/badge/license-MIT-green?style=flat-square" alt="License" />
</p>

---

Stop losing important threads. Gemfolders is a browser extension that brings structure to your Google Gemini workflow with native folders, instant search, bookmarks and saved prompts — all directly inside Gemini's sidebar.

This repository is the website at [gemfolders.com](https://www.gemfolders.com). The extension itself lives in [emodeth/gemfolders](https://github.com/emodeth/gemfolders).

## 🛠️ What's New in v2.1.1

- **Gemini's new page** — Folders, bookmarks and the chat buttons now also work on the redesigned Gemini page that Google is rolling out.
- **Better prompt list** — The list that opens on `/` has folder filters and a "new prompt" button, and always opens where there is room.
- **Buying from the website** — The plan you pick is remembered when you sign in, and checkout opens on its own.
- **Fewer false warnings** — The "Gemini layout changed" notice no longer appears in narrow windows or on shared chats.

## ✨ Features

- **📁 Custom Folders** — Create, rename, and color-code folders to categorize chats by project, topic, or client.
- **🔖 Bookmarks** — Pin important conversations for instant one-click access.
- **🔍 Search** — Instantly find past chats by title or keyword. No more endless scrolling.
- **📝 Prompts** — Save the prompts you reuse and insert them with `/`.
- **🖱️ Drag & Drop** — Move chats between folders effortlessly.
- **⚡ Native Sidebar Integration** — Blends seamlessly into Gemini's interface without disrupting your flow.
- **🌗 Theme Aware** — Automatically adapts to Gemini's light and dark modes.
- **🔒 Privacy-Focused** — Without an account, your folders, bookmarks and prompts stay local in your browser. We never collect or share your chat content.
- **🔄 Cloud Sync** — Sign in to back up your folders, bookmarks and prompts and use them on any computer.
- **📤 Export** — Download your folders, bookmarks, and cached chat info as a JSON file at any time.

## 💎 Plans

|                           | Folders   | Bookmarks | Prompts   | Subfolder depth | Bulk move | Cloud sync |
| ------------------------- | --------- | --------- | --------- | --------------- | --------- | ---------- |
| Without an account        | 5         | 5         | 3         | 1 level         | —         | —          |
| Free account              | 10        | 10        | 3         | 2 levels        | —         | ✓          |
| Pro (monthly or lifetime) | Unlimited | Unlimited | Unlimited | Unlimited       | ✓         | ✓          |

Pro is $3.99 a month, or $29.99 once for lifetime. Signed-in users can try Pro free for 7 days from inside the extension.

## 🌐 The website

The home page is one route, [`app/page.tsx`](app/page.tsx), built from these sections in order:

| Section | Component | What it shows |
| --- | --- | --- |
| Navbar | `Navbar`, `MobileNavbar` | Floating pill with section links and a Download button |
| Hero | `HeroSection`, `AddToChrome` | Headline with the folders and bookmarks chips, and the install button |
| Video | `VideoSection` | `public/videos/gemfolders_video_hero.mp4` with `public/images/hero-poster.jpg` as its poster |
| Features | `Features` | Four cards drawn like the extension's own rows, then four lines that highlight as you scroll |
| Reviews | `Reviews` | Two cards that rotate through `socialProof.testimonials` |
| Pricing | `Pricing` | Lifetime and Monthly, with the buy button |
| FAQ | `FAQSection`, `FAQItem` | Questions from `faqs` |
| Closing | `ClosingCtaFooter` | Install button and the legal links |

Copy, prices, reviews and FAQ live in [`lib/data.tsx`](lib/data.tsx). Prices there must match Polar.

### How buying from the pricing section works

The buy button calls `triggerPricingPurchase` in [`lib/pricing-purchase.ts`](lib/pricing-purchase.ts), which sends the chosen plan to the installed extension:

1. **Extension not installed** (or Firefox, where a page cannot message an add-on): the store listing opens.
2. **Installed and signed in**: the extension opens the Polar checkout for that plan.
3. **Installed, not signed in**: the extension opens its sign-in page with the plan remembered, and goes on to checkout after sign-in.
4. **Might already have that plan**: the extension opens Gemini, checks again, and either says so or continues to checkout.

After payment the buyer lands on the thank-you page at `/success`.

### Run it locally

```bash
pnpm install
```

```bash
pnpm dev
```

`pnpm build` makes the production build and `pnpm lint` runs ESLint.

## 🚀 Getting Started

Install Gemfolders from the [Chrome Web Store](https://chromewebstore.google.com/detail/gemini-folders-bookmarks/dnlonnjaceadodcffgillnlkgfoaclfi) — it's free to get started.

## 👤 Author

**Emirhan Keskin**

## 🔗 Links

- 🌐 **Website:** [gemfolders.com](https://www.gemfolders.com)
- 🏪 **Github Repo:** [gemfolders](https://github.com/emodeth/gemfolders)
- 🏪 **Chrome Web Store:** [Install Gemfolders](https://chromewebstore.google.com/detail/gemini-folders-bookmarks/dnlonnjaceadodcffgillnlkgfoaclfi)
- 📺 **Demo Video:** [Watch on YouTube](https://youtu.be/zsiw4Z9-ajI?si=hXfGFZyc7mnl7jCU)
- 📧 **Contact:** emirhankeskindev@gmail.com
- 🔐 **Privacy Policy:** [gemfolders.com/legal/privacy](https://www.gemfolders.com/legal/privacy)

---

<p align="center">
  <sub><em>Not affiliated with Google or Gemini.</em></sub>
</p>
