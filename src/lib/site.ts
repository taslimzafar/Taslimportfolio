export const siteUrl = new URL(
  process.env.SITE_URL || "https://taslimportfolio.vercel.app",
).origin;
