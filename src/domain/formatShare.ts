/** The share comes from sample points, so it never claims all or nothing. */
export function formatShare(share: number) {
  if (share < 0.01) return 'less than 1%'
  if (share > 0.99) return 'more than 99%'
  return `about ${Math.round(share * 100)}%`
}
