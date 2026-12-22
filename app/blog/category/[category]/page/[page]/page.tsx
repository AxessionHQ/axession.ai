import type { Metadata } from "next";
import { notFound } from "next/navigation";
import BlogListPage from "@/components/blog/BlogListPage";
import JsonLd from "@/components/seo/JsonLd";
import { blogIndex, getCategory } from "@/content/blog-page";
import { extraPageNumbers, getCategoriesWithPosts, getPostsInCategory, paginate } from "@/lib/blog";
import { pageMetadata } from "@/lib/metadata";
import { blogCategoryGraph } from "@/lib/schema";

/** /blog/category/<slug>/page/<n>: later pages of a category. Only exist past one page of posts. */
export const dynamicParams = false;

export function generateStaticParams() {
  return getCategoriesWithPosts().flatMap(({ category, count }) =>
    extraPageNumbers(count).map((page) => ({ category: category.slug, page })),
  );
}

export function generateMetadata({ params }: { params: { category: string; page: string } }): Metadata {
  const category = getCategory(params.category);
  if (!category) return {};
  return pageMetadata({
    path: `/blog/category/${category.slug}/page/${params.page}`,
    title: `${category.name}, page ${params.page}: Blog | Axession`,
    socialTitle: category.name,
    description: category.description,
    feed: true,
  });
}

export default function BlogCategoryListPage({ params }: { params: { category: string; page: string } }) {
  const category = getCategory(params.category);
  if (!category) notFound();
  const posts = getPostsInCategory(category.slug);
  const page = Number(params.page);
  if (!Number.isInteger(page) || page < 2 || page > paginate(posts, 1).totalPages) notFound();
  const basePath = `/blog/category/${category.slug}`;
  return (
    <>
      <JsonLd
        data={blogCategoryGraph({ path: `${basePath}/page/${page}`, category, posts: paginate(posts, page).items })}
      />
      <BlogListPage
        eyebrow={blogIndex.eyebrow}
        heading={category.name}
        intro={category.description}
        posts={posts}
        page={page}
        basePath={basePath}
        currentCategory={category.slug}
        emptyText={blogIndex.emptyCategory}
      />
    </>
  );
}
