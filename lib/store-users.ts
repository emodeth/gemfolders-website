/** Pulls "413" or "10,000+" out of the store page's "<n> users" label. */
export function parseUserCount(html: string): string | null {
  const match =
    html.match(/>([\d][\d,.]*\+?)<\/span>\s*<span[^>]*>\s*users?\s*</i) ??
    html.match(/([\d][\d,.]*\+?)\s+users?\b/i)
  return match ? match[1] : null
}
