import type { Metadata } from "next";
import Link from "next/link";

import { blogPosts, blogCategories } from "@/lib/data/blog";
import { BlogCard } from "@/components/blog-card";
import { NewsletterForm } from "@/components/newsletter-form";
import { BreadcrumbSchema } from "@/components/schema-org";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Auto Repair Blog & Car Care Tips",
  description:
    "Read expert car maintenance tips, seasonal vehicle care guides, common repair issue breakdowns, and used car buying guides from the certified technicians at Sun Auto Repair.",
  alternates: {
    canonical: "/blog",
  },
};

export default async function BlogPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const { category: activeCategory } = await searchParams;
  const posts = activeCategory
    ? blogPosts.filter((post) => post.category === activeCategory)
    : blogPosts;

  return (
    <>
      <BreadcrumbSchema items={[{ name: "Home", url: "/" }, { name: "Blog", url: "/blog" }]} />

      <section className="bg-secondary-900 py-16 text-center md:py-24">
        <div className="container-tight">
          <p className="text-sm font-bold uppercase tracking-wider text-primary-400">Blog</p>
          <h1 className="mt-2 text-4xl text-white sm:text-5xl">Car Care Tips &amp; Guides</h1>
          <p className="mx-auto mt-4 max-w-2xl text-secondary-300">
            Maintenance advice, seasonal checklists, common repair explainers, and buying guides
            from our ASE-certified technicians.
          </p>
        </div>
      </section>

      <section className="section bg-white">
        <div className="container-tight">
          <nav aria-label="Blog categories" className="flex flex-wrap justify-center gap-2">
            <Link
              href="/blog"
              className={cn(
                "rounded-full px-4 py-2 text-sm font-semibold transition-colors",
                !activeCategory
                  ? "bg-primary text-secondary-900"
                  : "bg-secondary-100 text-secondary-700 hover:bg-secondary-200"
              )}
            >
              All Articles
            </Link>
            {blogCategories.map((category) => (
              <Link
                key={category}
                href={`/blog?category=${encodeURIComponent(category)}`}
                className={cn(
                  "rounded-full px-4 py-2 text-sm font-semibold transition-colors",
                  activeCategory === category
                    ? "bg-primary text-secondary-900"
                    : "bg-secondary-100 text-secondary-700 hover:bg-secondary-200"
                )}
              >
                {category}
              </Link>
            ))}
          </nav>

          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {posts.map((post, index) => (
              <BlogCard key={post.slug} post={post} priority={index === 0} />
            ))}
          </div>

          {posts.length === 0 && (
            <p className="mt-12 text-center text-secondary-600">
              No articles found in this category yet. Check back soon!
            </p>
          )}
        </div>
      </section>

      <section className="bg-secondary-900">
        <div className="container-tight flex flex-col items-center gap-6 py-14 text-center md:flex-row md:justify-between md:text-left">
          <div>
            <h2 className="text-2xl text-white sm:text-3xl">Get Car Care Tips in Your Inbox</h2>
            <p className="mt-2 max-w-xl text-secondary-300">
              Subscribe for seasonal maintenance reminders, money-saving tips, and exclusive
              offers from Sun Auto Repair.
            </p>
          </div>
          <div className="w-full max-w-md">
            <NewsletterForm />
          </div>
        </div>
      </section>
    </>
  );
}
