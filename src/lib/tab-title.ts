/**
 * The one tab-title format: "<title> · <site name>". Every page that writes
 * the site name into its title uses this, so the separator and the order
 * live in exactly one place.
 */
export function withSiteName(title: string, siteName: string): string {
  return `${title} · ${siteName}`;
}
