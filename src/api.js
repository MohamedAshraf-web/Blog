// The JSON file plays the role of the backend response.
import data from "./data/posts.json";

export const posts = data.posts;
export const siteInfo = data.siteInfo;

// Counts are computed from the real posts (the "count" field in the JSON is not accurate).
export const categories = [...new Set(posts.map((p) => p.category))].map((name) => ({
  name,
  count: posts.filter((p) => p.category === name).length,
}));

export const getPostBySlug = (slug) => posts.find((p) => p.slug === slug);

const arDate = new Intl.DateTimeFormat("ar-EG", { day: "numeric", month: "long", year: "numeric" });
export const formatDate = (d) => arDate.format(new Date(d));

export const PAGE_SIZE = 6;
