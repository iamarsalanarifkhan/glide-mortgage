import { blogs } from "@/data/blogs";
import BlogCard from "@/components/shared/BlogCard";
import Image from "next/image";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Mortgage Insights & Articles | Glide Mortgage",
  description:
    "Explore expert mortgage insights, home financing tips and property buying guides for Dubai and the UAE.",
};

const BlogPage = () => {
  return (
    <main className="bg-ivory">
      {/* Banner */}
      <section className="relative h-100 overflow-hidden bg-brand-950 lg:h-138">
        <Image
          src="/images/calculator.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />

        <div className="absolute inset-0 bg-brand-950/80" />

        <div className="relative mx-auto flex h-full max-w-7xl flex-col justify-center px-6 pt-20">
          <p className="mb-4 text-xs font-semibold tracking-[0.2em] text-gold uppercase">
            Our Blog
          </p>

          <h1 className="max-w-2xl font-heading text-5xl leading-[1.05] font-semibold text-white sm:text-6xl lg:text-7xl">
            Mortgage Insights & Articles
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-ivory-2 sm:text-lg">
            Expert guidance for your mortgage journey.
          </p>
        </div>
      </section>

      {/* Blog Listing */}
      <section className="bg-ivory-2 py-16 lg:py-26">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="font-heading text-4xl font-semibold text-ink">
            Latest Insights & Articles
          </h2>
          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {blogs.map((blog) => (
              <BlogCard
                key={blog.id}
                title={blog.title}
                description={blog.description}
                image={blog.image}
                date={blog.date}
                slug={blog.slug}
              />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};

export default BlogPage;
