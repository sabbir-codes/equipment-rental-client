import { BadgeCheck, CalendarRange, Lock, Tag } from "lucide-react";

import { Reveal } from "@/components/motion/reveal";
import { benefits } from "@/content/home";

const icons = [Tag, BadgeCheck, CalendarRange, Lock];

export function WhyChooseUs() {
  return (
    <section className="section-y bg-primary text-primary-foreground">
      <div className="container-page grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
        <Reveal className="flex flex-col gap-4">
          <span className="eyebrow inline-flex items-center gap-2 text-signal">
            <span className="h-px w-6 bg-signal" aria-hidden />
            Why choose us
          </span>
          <h2 className="heading-section">Built for renters who can&apos;t afford downtime</h2>
          <p className="text-base leading-relaxed text-primary-foreground/80 sm:text-lg">
            We handle the trust layer, verification, pricing and payments, so you can focus on the
            job at hand.
          </p>
        </Reveal>

        <div className="grid gap-px overflow-hidden rounded-xl bg-primary-foreground/15 sm:grid-cols-2">
          {benefits.map((benefit, index) => {
            const Icon = icons[index] ?? Tag;
            return (
              <Reveal key={benefit.title} delay={index * 0.08} className="bg-primary p-6">
                <div className="flex items-center justify-between">
                  <Icon className="size-6 text-signal" aria-hidden />
                  <span className="font-mono text-xs text-primary-foreground/60">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
                <h3 className="heading-card mt-5">{benefit.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-primary-foreground/75">
                  {benefit.description}
                </p>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
