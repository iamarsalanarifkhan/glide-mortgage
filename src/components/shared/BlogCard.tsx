import Image from "next/image";
import Link from "next/link";

type BlogCardProps = {
  title: string;
  description: string;
  image: string;
  date: string;
  slug: string;
};

const BlogCard = ({title, description, image, date, slug} : BlogCardProps) => {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-brand-700/15 bg-ivory transition-shadow duration-300 hover:shadow-lg">
      <div className="relative h-56 overflow-hidden">
        <Image
          src={image}
          alt={title}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover"
        />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <p className="text-xs font-medium text-gold-dark">{date}</p>

        <h2 className="mt-3 font-heading text-2xl font-semibold text-ink">
          {title}
        </h2>

        <p className="mt-3 text-sm leading-relaxed text-brand-700">
          {description}
        </p>

        <div className="mt-auto pt-6">
          <Link
            href={`/blog/${slug}`}
            className="flex items-center justify-between border-t border-brand-700/15 pt-4 text-sm font-semibold text-brand-950 transition-colors hover:text-gold-dark"
          >
            Read More
            <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </div>
    </article>
  );
}

export default BlogCard
