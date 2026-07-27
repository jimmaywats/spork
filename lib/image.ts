export function proxyImageUrl(url: string | undefined): string {
  if (!url) return "";

  // Already a proxied URL
  if (url.startsWith("/api/image")) return url;

  // Don't proxy data URLs or relative URLs
  if (url.startsWith("data:") || url.startsWith("/")) return url;

  // Proxy external URLs
  return `/api/image?url=${encodeURIComponent(url)}`;
}
