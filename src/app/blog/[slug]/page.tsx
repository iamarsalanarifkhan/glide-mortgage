import { blogs } from "@/data/blogs";
import { notFound } from "next/navigation";
import Image from "next/image";

type BlogDetailPageProps = {
  params: Promise<{ slug: string }>;
};

const BlogDetailPage = async ({ params }: BlogDetailPageProps) => {
  const { slug } = await params;
    const blog = blogs.find((blog) => blog.slug === slug);
    if(!blog){
        notFound();
    }
return (
  <main className="bg-ivory">
    {/* Article Header */}
    <section className="px-6 pt-40 pb-10 lg:pt-48">
      <div className="mx-auto max-w-4xl text-center">
        <p className="text-xs font-semibold tracking-[0.2em] text-gold-dark uppercase">
          Mortgage Insights • {blog.date}
        </p>

        <h1 className="mt-5 font-heading text-4xl leading-[1.1] font-semibold text-ink sm:text-5xl lg:text-6xl">
          {blog.title}
        </h1>

        <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-brand-700 sm:text-lg">
          {blog.description}
        </p>
      </div>
    </section>
    {/* Featured Image */}
    <section className="mx-auto max-w-5xl px-6 pb-12">
      <div className="relative aspect-video overflow-hidden rounded-xl">
        <Image
          src={blog.image}
          alt={blog.title}
          fill
          className="object-cover"
          sizes="(max-width: 1024px) 100vw, 1024px"
        />
      </div>
    </section>
  </main>
);
};

export default BlogDetailPage;
