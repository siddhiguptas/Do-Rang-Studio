import { getPublishedJournalPosts } from "@/features/journal/queries";
import { SectionHeader } from "@/components/ui/section-header";
import { BookOpen, Sparkles, ArrowRight, Palette, Scissors, Clock, Pencil, Camera, Flower2 } from "lucide-react";
import Link from "next/link";
import { JournalPostType } from "@/types";

export const revalidate = 60;

export const metadata = {
  title: "Creative Journal & Studio Diary | Do Rang Studio",
  description:
    "Behind-the-scenes sketches, work-in-progress crochet bouquets, charcoal studies, and the meditative making process of Do Rang Studio.",
};

const POST_TYPE_LABELS: Record<string, { label: string; badge: string; icon: React.ComponentType<{ className?: string }> }> = {
  sketch: { label: "Pencil & Charcoal Sketch", badge: "bg-stone-100 text-stone-800", icon: Pencil },
  work_in_progress: { label: "Work in Progress", badge: "bg-amber-50 text-amber-900 border border-amber-200/60", icon: Clock },
  finished_creation: { label: "Finished Work", badge: "bg-emerald-50 text-emerald-800", icon: Sparkles },
  studio_moments: { label: "Studio Moment", badge: "bg-rose-50 text-rose-800", icon: Flower2 },
  behind_the_scenes: { label: "Behind the Scenes", badge: "bg-blue-50 text-blue-800", icon: Camera },
  creative_experiments: { label: "Experiment", badge: "bg-purple-50 text-purple-800", icon: Sparkles },
};

export default async function JournalPage({
  searchParams,
}: {
  searchParams: { type?: string };
}) {
  const selectedType = searchParams.type as JournalPostType | undefined;
  const allPosts = await getPublishedJournalPosts();
  const posts = selectedType
    ? allPosts.filter((p) => p.post_type === selectedType)
    : allPosts;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
      <SectionHeader
        eyebrow="Studio Diary & Notes"
        title="The Creative Journal"
        subtitle="Step inside our studio. Discover sketches in progress, yarn selection experiments, botanical studies, and the quiet joy behind every handmade creation."
      />

      {/* Filter Tabs */}
      <div className="flex items-center justify-center flex-wrap gap-2 mb-12">
        <Link
          href="/journal"
          className={`px-4 py-2 rounded-full text-xs font-semibold transition-all ${
            !selectedType
              ? "bg-brand-brown text-white shadow-xs"
              : "bg-white text-brand-muted hover:text-brand-brown border border-brand-sand"
          }`}
        >
          All Notes ({allPosts.length})
        </Link>
        <Link
          href="/journal?type=sketch"
          className={`px-4 py-2 rounded-full text-xs font-semibold transition-all inline-flex items-center gap-1.5 ${
            selectedType === "sketch"
              ? "bg-brand-brown text-white shadow-xs"
              : "bg-white text-brand-muted hover:text-brand-brown border border-brand-sand"
          }`}
        >
          <Pencil className="w-3.5 h-3.5" />
          <span>Sketches</span>
        </Link>
        <Link
          href="/journal?type=work_in_progress"
          className={`px-4 py-2 rounded-full text-xs font-semibold transition-all inline-flex items-center gap-1.5 ${
            selectedType === "work_in_progress"
              ? "bg-brand-brown text-white shadow-xs"
              : "bg-white text-brand-muted hover:text-brand-brown border border-brand-sand"
          }`}
        >
          <Clock className="w-3.5 h-3.5" />
          <span>In Progress</span>
        </Link>
        <Link
          href="/journal?type=finished_creation"
          className={`px-4 py-2 rounded-full text-xs font-semibold transition-all inline-flex items-center gap-1.5 ${
            selectedType === "finished_creation"
              ? "bg-brand-brown text-white shadow-xs"
              : "bg-white text-brand-muted hover:text-brand-brown border border-brand-sand"
          }`}
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>Finished Pieces</span>
        </Link>
        <Link
          href="/journal?type=behind_the_scenes"
          className={`px-4 py-2 rounded-full text-xs font-semibold transition-all inline-flex items-center gap-1.5 ${
            selectedType === "behind_the_scenes"
              ? "bg-brand-brown text-white shadow-xs"
              : "bg-white text-brand-muted hover:text-brand-brown border border-brand-sand"
          }`}
        >
          <Camera className="w-3.5 h-3.5" />
          <span>Studio Moments</span>
        </Link>
      </div>

      {/* Editorial Masonry Grid */}
      {posts.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-brand-border bg-brand-cream/50 p-14 text-center max-w-lg mx-auto">
          <BookOpen className="w-10 h-10 text-brand-muted mx-auto mb-3 opacity-40" />
          <h3 className="font-serif text-lg font-bold text-brand-brown">
            No journal entries in this category yet
          </h3>
          <p className="text-xs text-brand-muted mt-2">
            Explore all notes to see our latest sketches and studio works.
          </p>
          <div className="mt-4">
            <Link
              href="/journal"
              className="text-xs font-bold text-brand-terracotta hover:underline"
            >
              View All Journal Notes →
            </Link>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map((post) => {
            const coverImage = post.images?.[0]?.image_url;
            const meta = POST_TYPE_LABELS[post.post_type] || {
              label: "Studio Note",
              badge: "bg-gray-100 text-gray-800",
              icon: BookOpen,
            };

            return (
              <article
                key={post.id}
                className="group rounded-3xl bg-white border border-brand-sand overflow-hidden shadow-soft hover:shadow-hover hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  {coverImage && (
                    <Link
                      href={`/journal/${post.slug}`}
                      className="block relative aspect-[4/3] bg-brand-creamDark overflow-hidden"
                    >
                      <img
                        src={coverImage}
                        alt={post.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <span className="absolute top-3 left-3 bg-white/95 backdrop-blur-xs text-[10px] font-bold px-2.5 py-1 rounded-full text-brand-brown shadow-xs flex items-center gap-1.5">
                        <meta.icon className="w-3 h-3 text-brand-terracotta" />
                        <span>{meta.label}</span>
                      </span>

                      {post.images && post.images.length > 1 && (
                        <span className="absolute bottom-3 right-3 bg-black/60 backdrop-blur-xs text-white text-[10px] font-medium px-2 py-0.5 rounded-full">
                          +{post.images.length - 1} photos
                        </span>
                      )}
                    </Link>
                  )}

                  <div className="p-6">
                    <div className="flex items-center gap-2 text-[11px] text-brand-muted mb-2">
                      <Clock className="w-3.5 h-3.5" />
                      <time dateTime={post.published_at || post.created_at}>
                        {new Date(post.published_at || post.created_at).toLocaleDateString(
                          "en-IN",
                          { month: "short", day: "numeric", year: "numeric" }
                        )}
                      </time>
                      {post.product && (
                        <span className="text-brand-terracotta font-semibold">
                          • Linked to Creation
                        </span>
                      )}
                    </div>

                    <Link href={`/journal/${post.slug}`}>
                      <h3 className="font-serif text-xl font-bold text-brand-brown group-hover:text-brand-terracotta transition-colors leading-snug">
                        {post.title}
                      </h3>
                    </Link>

                    <p className="mt-2.5 text-xs text-brand-muted line-clamp-3 leading-relaxed">
                      {post.content}
                    </p>
                  </div>
                </div>

                {/* Footer Strip */}
                <div className="px-6 pb-6 pt-2 border-t border-brand-sand/60 flex items-center justify-between">
                  <Link
                    href={`/journal/${post.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-terracotta group-hover:translate-x-0.5 transition-transform"
                  >
                    <span>Read Studio Diary</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>

                  {post.product && (
                    <Link
                      href={`/shop/${post.product.slug}`}
                      className="text-[11px] font-semibold text-emerald-800 bg-emerald-50 px-2.5 py-1 rounded-full hover:bg-emerald-100 transition-colors"
                    >
                      View Finished Creation →
                    </Link>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
