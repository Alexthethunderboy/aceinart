/** The address used in shared links. Vercel supplies its own; set NEXT_PUBLIC_SITE_URL once there is a domain. */
const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || (vercel ? `https://${vercel}` : "http://localhost:3000");
