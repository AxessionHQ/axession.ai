import type { Metadata } from "next";
import { notFound } from "next/navigation";
import BlogListPage from "@/components/blog/BlogListPage";
import JsonLd from "@/components/seo/JsonLd";
import { blogIndex, getCategory } from "@/content/blog-page";
import { getCategoriesWithPosts, getPostsInCategory, paginate } from "@/lib/blog";
import { pageMetadata } from "@/lib/metadata";
import { blogCategoryGraph } from "@/lib/schema";

/**
 * /blog/category/<slug>: one category's posts, same layout as /blog. Only categories with posts get a page (no empty
 * pages for search engines); any other slug is a 404. Categories: content/blog-page.ts.
 */
export const dynamicParams = false;

export function generateStaticParams() {
  return getCategoriesWithPosts().map(({ category }) => ({ category: category.slug }));
}

export function generateMetadata({ params }: { params: { category: string } }): Metadata {
  const category = getCategory(params.category);
  if (!category) return {};
  return pageMetadata({
    path: `/blog/category/${category.slug}`,
    title: `${category.name}: Blog | Axession`,
    socialTitle: category.name,
    description: category.description,
    feed: true,
  });
}

export default function BlogCategoryPage({ params }: { params: { category: string } }) {
  const category = getCategory(params.category);
  if (!category) notFound();
  const posts = getPostsInCategory(category.slug);
  const path = `/blog/category/${category.slug}`;
  return (
    <>
      <JsonLd data={blogCategoryGraph({ path, category, posts: paginate(posts, 1).items })} />
      <BlogListPage
        eyebrow={blogIndex.eyebrow}
        heading={category.name}
        intro={category.description}
        posts={posts}
        page={1}
        basePath={path}
        currentCategory={category.slug}
        emptyText={blogIndex.emptyCategory}
      />
    </>
  );
}
