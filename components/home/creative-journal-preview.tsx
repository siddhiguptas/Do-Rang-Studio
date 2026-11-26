import Link from "next/link";
import { JournalPostWithRelations } from "@/types";
import { SectionHeader } from "@/components/ui/section-header";
import { ArrowRight, BookOpen, Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export interface CreativeJournalPreviewProps {
  posts: JournalPostWithRelations[];
}

export function CreativeJournalPreview({ posts }: CreativeJournalPreviewProps) {
  const formatPostType = (type: string) => {
    switch (type) {
      case "sketch":
        return "Pencil Sketch";
      case "work_in_progress":
        return "Work in Progress";
      case "finished_creation":
        return "Finished Work";
      case "studio_moments":
        return "Studio Moment";
      case "behind_the_scenes":
        return "Behind the Scenes";
      case "creative_experiments":
        return "Experiment";
      default:
        return "Journal Note";
    }
  };

  return (
    <section className="py-16 sm:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <SectionHeader
        eyebrow="Behind the Stitches & Strokes"
        title="The Creative Journal"
        subtitle="Unfiltered notes, raw pencil studies, yarn dye experiments, and quiet moments from our mother-daughter studio."
        action={
          <Link href="/journal">
            <span className="text-xs font-semibold text-brand-terracotta hover:underline inline-flex items-center gap-1">
              Read all journal entries <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </Link>
        }
      />

      {posts.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-brand-border bg-brand-creamLight p-10 text-center max-w-md mx-auto">
          <BookOpen className="w-8 h-8 text-brand-muted mx-auto mb-2 opacity-50" />
          <h4 className="font-serif text-base font-bold text-brand-brown">
            Journal Being Written
          </h4>
          <p className="text-xs text-brand-muted mt-1">
            Sketches and behind-the-scenes thoughts will be shared here as we create.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map((post) => {
            const coverImage =
              post.images && post.images.length > 0 ? post.images[0].image_url : null;

            return (
              <article
                key={post.id}
                className="group rounded-3xl bg-brand-creamLight border border-brand-border overflow-hidden shadow-soft hover:shadow-hover transition-all duration-300 flex flex-col"
              >
                {coverImage && (
                  <div className="aspect-[16/10] bg-brand-creamDark overflow-hidden relative">
                    <img
                      src={coverImage}
                      alt={post.title}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute top-3 left-3">
                      <Badge variant="terracotta">{formatPostType(post.post_type)}</Badge>
                    </div>
                  </div>
                )}

                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    {!coverImage && (
                      <div className="mb-2">
                        <Badge variant="terracotta">{formatPostType(post.post_type)}</Badge>
                      </div>
                    )}
                    <h3 className="font-serif text-xl font-bold text-brand-brown group-hover:text-brand-terracotta transition-colors leading-snug">
                      {post.title}
                    </h3>
                    <p className="text-xs text-brand-muted mt-2.5 line-clamp-3 leading-relaxed">
                      {post.content}
                    </p>
                  </div>

                  <div className="mt-5 pt-3 border-t border-brand-borderLight flex items-center justify-between text-xs text-brand-muted">
                    <span>
                      {new Date(post.published_at).toLocaleDateString("en-IN", {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                      })}
                    </span>
                    <Link
                      href={`/journal/${post.slug}`}
                      className="font-semibold text-brand-brown group-hover:text-brand-terracotta inline-flex items-center gap-1"
                    >
                      Read Note →
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
