import { BadgeCheck, CalendarRange, CreditCard } from "lucide-react";

const points = [
  { icon: BadgeCheck, text: "Admin-approved listings from verified owners" },
  { icon: CalendarRange, text: "Daily, weekly and monthly rental rates" },
  { icon: CreditCard, text: "Secure checkout powered by Stripe" },
];

/** Split layout for login/register: brand panel + form card. */
export function AuthShell({
  eyebrow,
  title,
  description,
  children,
}: {
  eyebrow: string;
  title: string;
  description: string;
  children: React.ReactNode;
}) {
  return (
    <div className="container-page py-10 md:py-16">
      <div className="mx-auto grid max-w-5xl overflow-hidden rounded-2xl border bg-card shadow-card lg:grid-cols-[1fr_1.1fr]">
        <aside className="relative hidden flex-col justify-between gap-10 overflow-hidden bg-primary p-10 text-primary-foreground lg:flex">
          <div className="bg-blueprint absolute inset-0 opacity-10 [mask-image:none]" aria-hidden />
          <div className="relative space-y-4">
            <span className="eyebrow inline-flex items-center gap-2 text-signal">
              <span className="h-px w-6 bg-signal" aria-hidden />
              {eyebrow}
            </span>
            <p className="font-display text-3xl leading-tight font-semibold">
              Rent the right equipment, right when you need it.
            </p>
          </div>
          <ul className="relative space-y-4">
            {points.map(({ icon: Icon, text }) => (
              <li key={text} className="flex items-center gap-3 text-sm text-primary-foreground/85">
                <Icon className="size-5 shrink-0 text-signal" aria-hidden />
                {text}
              </li>
            ))}
          </ul>
        </aside>

        <section className="p-6 sm:p-10">
          <div className="mb-8 space-y-2">
            <h1 className="heading-section">{title}</h1>
            <p className="text-sm text-muted-foreground">{description}</p>
          </div>
          {children}
        </section>
      </div>
    </div>
  );
}
