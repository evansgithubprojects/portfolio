export const site = {
  name: "Evan McGhee",
  title: "Evan McGhee — Projects",
  tagline: "Full-stack products that are useful and accessible",
  description:
    "Evan McGhee builds full-stack products that are useful and accessible.",
};

/**
 * Absolute site URL, needed so link previews get full image URLs.
 * Set NEXT_PUBLIC_SITE_URL once there's a custom domain; on Vercel the
 * production URL is used automatically.
 */
export const siteUrl = new URL(
  process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "http://localhost:3000"),
);
