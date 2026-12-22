import type { Metadata } from "next";
import BlogListPage from "@/components/blog/BlogListPage";
import JsonLd from "@/components/seo/JsonLd";
import { blogIndex } from "@/content/blog-page";
import { getPosts, getPublishedPosts, paginate } from "@/lib/blog";
import { pageMetadata } from "@/lib/metadata";
import { blogIndexGraph } from "@/lib/schema";

/**
 * /blog: every post, newest first, with category links (components/blog/BlogListPage.tsx). Posts are Markdown files
 * in content/blog (lib/blog.ts). While no post is published the page stays out of search (noindex) and out of the
 * sitemap and footer. Later pages: app/blog/page/[page].
 */
export function generateMetadata(): Metadata {
  return pageMetadata({
    path: "/blog",
    title: blogIndex.metaTitle,
    socialTitle: blogIndex.heading,
    description: blogIndex.description,
    noIndex: getPublishedPosts().length === 0,
    feed: true,
  });
}

export default function BlogIndex() {
  const posts = getPosts();
  return (
    <>
      <JsonLd data={blogIndexGraph({ posts: paginate(posts, 1).items })} />
      <BlogListPage
        eyebrow={blogIndex.eyebrow}
        heading={blogIndex.heading}
        intro={blogIndex.description}
        posts={posts}
        page={1}
        basePath="/blog"
        emptyText={blogIndex.empty}
      />
    </>
  );
}
