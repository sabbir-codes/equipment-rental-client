import { Quote, Star } from "lucide-react";

import { Reveal } from "@/components/motion/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { reviews } from "@/content/home";
import { cn } from "@/lib/utils";

function Rating({ value }: { value: number }) {
  return (
    <div className="flex gap-0.5" role="img" aria-label={`${value} out of 5 stars`}>
      {Array.from({ length: 5 }, (_, i) => (
        <Star
          key={i}
          className={cn("size-4", i < value ? "fill-signal text-signal" : "text-border")}
          aria-hidden
        />
      ))}
    </div>
  );
}

export function ReviewsSection() {
  return (
    <section className="section-y">
      <div className="container-page space-y-10">
        <SectionHeading
          eyebrow="Customer reviews"
          title="Trusted by crews, creators and farmers"
          align="center"
        />

        <div className="grid gap-6 md:grid-cols-2">
          {reviews.map((review, index) => (
            <Reveal key={review.name} delay={(index % 2) * 0.1} className="h-full">
              <figure className="flex h-full flex-col gap-5 rounded-xl border bg-card p-6 shadow-card">
                <div className="flex items-center justify-between">
                  <Rating value={review.rating} />
                  <Quote className="size-6 text-secondary-foreground/20" aria-hidden />
                </div>
                <blockquote className="flex-1 leading-relaxed">&ldquo;{review.comment}&rdquo;</blockquote>
                <figcaption className="flex items-center gap-3 border-t border-dashed pt-4">
                  <span className="flex size-10 items-center justify-center rounded-full bg-secondary font-display font-semibold text-primary">
                    {review.name[0]}
                  </span>
                  <span>
                    <span className="block font-semibold">{review.name}</span>
                    <span className="block text-sm text-muted-foreground">{review.role}</span>
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
