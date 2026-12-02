/**
 * Resolves public/static asset paths against Vite's configured BASE_URL
 * so assets work cleanly both at domain root ("/") and GitHub Pages
 * repository subpaths ("/<repo>/").
 */
export function assetUrl(path: string): string {
  const base = import.meta.env.BASE_URL || "./";
  const normalizedBase = base.endsWith("/") ? base : `${base}/`;
  const cleanPath = path.replace(/^\/+/, "");
  return `${normalizedBase}${cleanPath}`;
}
