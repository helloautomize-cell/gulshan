export const isIndexable =
  process.env.NEXT_PUBLIC_ALLOW_INDEXING === "true" ||
  (process.env.VERCEL_ENV
    ? process.env.VERCEL_ENV === "production"
    : process.env.NODE_ENV === "production");
