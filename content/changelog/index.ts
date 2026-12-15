import type { MDXContent } from "mdx/types";

/**
 * Changelog entries. The changelog is hidden while content/site.ts → sections.changelog is false.
 *
 * To add an entry: create content/changelog/<YYYY-MM-DD-slug>.mdx with front matter (title,
 * date "YYYY-MM-DD", modules: [feature slugs], draft: false) and add a line here:
 *   "<YYYY-MM-DD-slug>": () => import("./<YYYY-MM-DD-slug>.mdx"),
 */
export const changelogEntries: Record<string, () => Promise<{ default: MDXContent }>> = {};
