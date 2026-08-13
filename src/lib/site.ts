/** Resolve the public site origin for OG / share tags. */
export function getSiteUrl() {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "");
  if (explicit) return explicit;

  const railway = process.env.RAILWAY_PUBLIC_DOMAIN?.replace(/\/$/, "");
  if (railway) {
    return railway.startsWith("http") ? railway : `https://${railway}`;
  }

  const vercel = process.env.VERCEL_URL?.replace(/\/$/, "");
  if (vercel) {
    return vercel.startsWith("http") ? vercel : `https://${vercel}`;
  }

  return "http://localhost:3000";
}
