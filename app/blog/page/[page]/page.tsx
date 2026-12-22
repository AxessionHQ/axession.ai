import type { Metadata } from "next";
import { notFound } from "next/navigation";
import BlogListPage from "@/components/blog/BlogListPage";
import JsonLd from "@/components/seo/JsonLd";
import { blogIndex } from "@/content/blog-page";
import { extraPageNumbers, getPosts, paginate } from "@/lib/blog";
import { pageMetadata } from "@/lib/metadata";
import { blogIndexGraph } from "@/lib/schema";

/** /blog/page/<n>: later pages of /blog. Only exist once there are more posts than one page holds (POSTS_PER_PAGE). */
export const dynamicParams = false;

export function generateStaticParams() {
  return extraPageNumbers(getPosts().length).map((page) => ({ page }));
}

export function generateMetadata({ params }: { params: { page: string } }): Metadata {
  return pageMetadata({
    path: `/blog/page/${params.page}`,
    title: `${blogIndex.heading}, page ${params.page} | Axession`,
    socialTitle: blogIndex.heading,
    description: blogIndex.description,
    feed: true,
  });
}

export default function BlogIndexPage({ params }: { params: { page: string } }) {
  const page = Number(params.page);
  const posts = getPosts();
  if (!Number.isInteger(page) || page < 2 || page > paginate(posts, 1).totalPages) notFound();
  const path = `/blog/page/${page}`;
  return (
    <>
      <JsonLd data={blogIndexGraph({ path, posts: paginate(posts, page).items })} />
      <BlogListPage
        eyebrow={blogIndex.eyebrow}
        heading={blogIndex.heading}
        intro={blogIndex.description}
        posts={posts}
        page={page}
        basePath="/blog"
        emptyText={blogIndex.empty}
      />
    </>
  );
}
