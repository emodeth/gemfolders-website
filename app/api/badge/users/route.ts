// Shields.io endpoint badge for the Chrome Web Store user count.
// shields.io's built-in chrome-web-store/users badge can no longer parse the
// store page, so we read the count ourselves and hand shields a JSON payload:
// https://img.shields.io/endpoint?url=https://www.gemfolders.com/api/badge/users

import { parseUserCount } from "@/lib/store-users"

const STORE_URL =
  "https://chromewebstore.google.com/detail/gemini-folders-bookmarks/dnlonnjaceadodcffgillnlkgfoaclfi?hl=en"

// Re-fetch the store page at most every 6 hours.
export const revalidate = 21600

export async function GET() {
  let message = "n/a"
  let color = "lightgrey"
  try {
    const res = await fetch(STORE_URL, {
      headers: {
        "User-Agent": "Mozilla/5.0 (compatible; gemfolders-badge/1.0)",
        "Accept-Language": "en"
      },
      next: { revalidate }
    })
    if (res.ok) {
      const count = parseUserCount(await res.text())
      if (count) {
        message = count
        color = "blue"
      }
    }
  } catch {
    // Keep the neutral fallback badge.
  }
  return Response.json(
    { schemaVersion: 1, label: "users", message, color, cacheSeconds: revalidate },
    { headers: { "Cache-Control": `public, s-maxage=${revalidate}, stale-while-revalidate=86400` } }
  )
}
