import { CalendarCheck, CreditCard, Search } from "lucide-react";

import { Reveal } from "@/components/motion/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { steps } from "@/content/home";

const icons = [Search, CalendarCheck, CreditCard];

export function HowItWorks() {
  return (
    <section className="section-y">
      <div className="container-page space-y-12">
        <SectionHeading
          eyebrow="How it works"
          title="From search to site in three steps"
          align="center"
        />

        <ol className="relative grid gap-8 md:grid-cols-3">
          <span
            className="absolute top-7 right-[16%] left-[16%] hidden border-t-2 border-dashed md:block"
            aria-hidden
          />
          {steps.map((step, index) => {
            const Icon = icons[index] ?? Search;
            return (
              <Reveal key={step.title} delay={index * 0.12}>
                <li className="relative flex flex-col items-center gap-4 text-center">
                  <span className="relative flex size-14 items-center justify-center rounded-full border-4 border-background bg-primary text-primary-foreground shadow-card">
                    <Icon className="size-6" aria-hidden />
                    <span className="absolute -top-1 -right-1 flex size-6 items-center justify-center rounded-full bg-signal font-mono text-xs font-semibold text-signal-foreground">
                      {index + 1}
                    </span>
                  </span>
                  <h3 className="heading-card">{step.title}</h3>
                  <p className="max-w-xs text-sm text-muted-foreground">{step.description}</p>
                </li>
              </Reveal>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
