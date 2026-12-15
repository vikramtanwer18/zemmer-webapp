import type { MDXContent } from "mdx/types";

/**
 * Published blog posts. The blog is hidden while content/site.ts → sections.blog is false.
 *
 * To add a post: create content/blog/<slug>.mdx with front matter (title, description, date
 * "YYYY-MM-DD", author, tags, draft: false) and add a line here:
 *   "<slug>": () => import("./<slug>.mdx"),
 */
export const blogPosts: Record<string, () => Promise<{ default: MDXContent }>> = {};
