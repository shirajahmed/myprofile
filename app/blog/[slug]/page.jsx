import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { blogPosts } from "../../utils/blogData";
import ContentCard from "../../components/ContentCard";

// Function to generate static params for all blog posts
export async function generateStaticParams() {
  return blogPosts.map((post) => ({
    slug: post.slug,
  }));
}

// Function to generate dynamic metadata for each blog post
export async function generateMetadata({ params }) {
  const resolvedParams = await params;
  const { slug } = resolvedParams;
  const post = blogPosts.find((p) => p?.slug === slug);

  if (!post) {
    return {
      title: "Post Not Found",
      description: "The blog post you are looking for does not exist.",
    };
  }

  return {
    title: post.title,
    description: post.description,
    keywords: post.tags
      ? post.tags.join(", ")
      : "blog, web development, AI, tools",
    openGraph: {
      title: post.title,
      description: post.description,
      images: post.imageUrl ? [{ url: post.imageUrl }] : [],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.description,
      images: post.imageUrl ? [{ url: post.imageUrl }] : [],
    },
  };
}

export default async function BlogPostPage({ params }) {
  const resolvedParams = await params;
  const { slug } = resolvedParams;

  console.log("slug:", slug);
  const post = blogPosts.find((p) => p?.slug === slug);

  if (!post) {
    notFound();
  }

  return (
    <ContentCard>
      <div className="max-w-3xl mx-auto">
        <div className="mb-6">
          <Link
            href="/blog"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#7c3aed] dark:text-[#a78bfa] hover:underline"
          >
            ← Back to all Ideas
          </Link>
        </div>

        <article className="bg-white/60 dark:bg-gray-900/40 rounded-2xl border border-gray-200/80 dark:border-gray-700/80 overflow-hidden">
          {post.imageUrl && (
            <Image
              src={post.imageUrl}
              alt={post.title}
              width={900}
              height={400}
              className="w-full h-auto object-cover"
              priority
            />
          )}
          <div className="p-6 sm:p-8">
            <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4 tracking-tight">
              {post.title}
            </h1>
            <div className="text-gray-500 dark:text-gray-400 text-sm mb-6 flex flex-wrap items-center gap-3">
              <span>
                By <span className="font-semibold text-gray-800 dark:text-gray-200">{post.author}</span>
              </span>
              <span>•</span>
              <span>
                {new Date(post.date).toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </span>
              {post.category && (
                <>
                  <span>•</span>
                  <span className="bg-[#7c3aed]/15 text-[#7c3aed] dark:text-[#a78bfa] text-xs font-semibold px-2.5 py-0.5 rounded-full">
                    {post.category}
                  </span>
                </>
              )}
            </div>
            <div
              className="prose prose-lg dark:prose-invert max-w-none text-gray-800 dark:text-gray-200 leading-relaxed"
              dangerouslySetInnerHTML={{ __html: post.content }}
            />
            {post.tags && post.tags.length > 0 && (
              <div className="mt-8 pt-5 border-t border-gray-200 dark:border-gray-700/80 flex flex-wrap items-center gap-2">
                <span className="text-sm font-semibold text-gray-700 dark:text-gray-300 mr-1">Tags:</span>
                {post.tags.map((tag) => (
                  <span
                    key={tag}
                    className="inline-block bg-[#7c3aed]/10 text-[#7c3aed] dark:text-[#a78bfa] border border-[#7c3aed]/20 rounded-full px-3 py-1 text-xs font-medium"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            )}
          </div>
        </article>
      </div>
    </ContentCard>
  );
}
