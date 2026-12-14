export function getOriginalListingUrl(description: string | null): string | null {
  const match = description?.match(/https?:\/\/[^\s<>"']+/i)
  if (!match) return null

  const candidate = match[0].replace(/[),.;!?،]+$/u, '')
  try {
    const url = new URL(candidate)
    return url.protocol === 'http:' || url.protocol === 'https:' ? url.href : null
  } catch {
    return null
  }
}
