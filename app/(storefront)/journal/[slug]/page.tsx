import { notFound } from "next/navigation";
import { getJournalPostBySlug } from "@/features/journal/queries";
import { Badge } from "@/components/ui/badge";
import { formatCurrency } from "@/lib/utils";
import {
  ArrowLeft,
  Calendar,
  Sparkles,
  ShoppingBag,
  ExternalLink,
  Share2,
  Heart,
  Palette,
  Flower2,
} from "lucide-react";
import Link from "next/link";
import { Metadata } from "next";

export const revalidate = 60;

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const post = await getJournalPostBySlug(params.slug);
  if (!post) {
    return { title: "Journal Entry Not Found | Do Rang Studio" };
  }
  return {
    title: `${post.title} — Creative Journal | Do Rang Studio`,
    description: post.content.substring(0, 160),
    openGraph: {
      title: post.title,
      description: post.content.substring(0, 160),
      images: post.images?.[0]?.image_url ? [post.images[0].image_url] : [],
    },
  };
}

export default async function JournalPostPage({
  params,
}: {
  params: { slug: string };
}) {
  const post = await getJournalPostBySlug(params.slug);

  if (!post) {
    notFound();
  }

  const postImages = post.images || [];

  return (
    <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
      {/* Back link */}
      <div className="mb-8">
        <Link
          href="/journal"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-muted hover:text-brand-brown transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Creative Journal</span>
        </Link>
      </div>

      {/* Header */}
      <header className="space-y-4 mb-10 text-center sm:text-left">
        <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 text-xs">
          <span className="font-bold text-[10px] uppercase tracking-wider px-3 py-1 rounded-full bg-brand-creamDark text-brand-brown border border-brand-sand">
            {post.post_type.replace(/_/g, " ")}
          </span>
          <span className="text-brand-muted flex items-center gap-1">
            <Calendar className="w-3.5 h-3.5" />
            {new Date(post.published_at || post.created_at).toLocaleDateString("en-IN", {
              day: "numeric",
              month: "long",
              year: "numeric",
            })}
          </span>
        </div>

        <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-brand-brown leading-tight">
          {post.title}
        </h1>
      </header>

      {/* Hero Image / Primary Photo */}
      {postImages.length > 0 && (
        <div className="rounded-3xl overflow-hidden border border-brand-sand bg-brand-creamDark shadow-soft mb-10">
          <img
            src={postImages[0].image_url}
            alt={post.title}
            className="w-full max-h-[540px] object-cover"
          />
          {postImages[0].caption && (
            <div className="p-3 bg-brand-cream/70 text-center text-xs text-brand-muted italic">
              {postImages[0].caption}
            </div>
          )}
        </div>
      )}

      {/* Post Prose Content */}
      <div className="prose prose-stone max-w-none text-brand-brown/90 leading-relaxed text-sm sm:text-base space-y-5 mb-12">
        {post.content.split("\n\n").map((para, i) => (
          <p key={i}>{para}</p>
        ))}
      </div>

      {/* Additional Photos Gallery */}
      {postImages.length > 1 && (
        <div className="space-y-4 mb-12">
          <h3 className="font-serif text-lg font-bold text-brand-brown">
            Studio Captures & Sketches
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {postImages.slice(1).map((img, idx) => (
              <div
                key={img.id || idx}
                className="rounded-2xl overflow-hidden border border-brand-sand bg-brand-creamDark shadow-soft"
              >
                <img
                  src={img.image_url}
                  alt={img.caption || `Studio photo ${idx + 2}`}
                  className="w-full aspect-[4/3] object-cover"
                />
                {img.caption && (
                  <p className="p-2.5 bg-brand-cream/60 text-xs text-brand-muted italic">
                    {img.caption}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Special Feature: From Idea to Creation */}
      {post.product && (
        <div className="rounded-3xl bg-white border-2 border-brand-terracotta/40 p-6 sm:p-8 shadow-soft mb-12">
          <div className="flex items-center gap-2 text-xs font-bold text-brand-terracotta uppercase tracking-wider mb-2">
            <Sparkles className="w-4 h-4" />
            <span>From Idea to Creation</span>
          </div>

          <h3 className="font-serif text-2xl font-bold text-brand-brown mb-2">
            See the Finished Creation
          </h3>
          <p className="text-xs sm:text-sm text-brand-muted mb-6 leading-relaxed">
            This journal note records the handmade journey behind &ldquo;{post.product.name}&rdquo;.
            You can explore the finished piece, view specifications, and request it through our studio.
          </p>

          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-4 rounded-2xl bg-brand-cream/50 border border-brand-sand">
            <div>
              <span className="text-[10px] uppercase tracking-wider font-semibold text-brand-muted inline-flex items-center gap-1 mb-0.5">
                {post.product.department === "crochet" ? (
                  <>
                    <Flower2 className="w-3 h-3 text-crochet-primary" />
                    <span>Crochet Corner</span>
                  </>
                ) : (
                  <>
                    <Palette className="w-3 h-3 text-art-primary" />
                    <span>Art Studio</span>
                  </>
                )}
              </span>
              <span className="font-serif text-lg font-bold text-brand-brown">
                {post.product.name}
              </span>
              <span className="block text-xs font-bold text-brand-terracotta mt-0.5">
                {formatCurrency(post.product.price)}
              </span>
            </div>

            <Link
              href={`/shop/${post.product.slug}`}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-brand-terracotta text-white text-xs font-bold hover:bg-brand-terracottaDark transition-all shadow-sm"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>View Finished Piece</span>
            </Link>
          </div>
        </div>
      )}

      {/* Footer Navigation */}
      <div className="pt-8 border-t border-brand-sand flex items-center justify-between">
        <Link
          href="/journal"
          className="text-xs font-semibold text-brand-muted hover:text-brand-brown flex items-center gap-1"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>More Journal Stories</span>
        </Link>

        <Link
          href="/custom-orders"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-terracotta hover:underline"
        >
          <span>Request Custom Work</span>
          <Sparkles className="w-3.5 h-3.5" />
        </Link>
      </div>
    </article>
  );
}
