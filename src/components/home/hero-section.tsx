"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import { ArrowRight, BadgeCheck, CalendarRange, CreditCard, ShieldCheck, Sparkles, Wrench } from "lucide-react";

import { Button } from "@/components/ui/button";
import { heroImage, heroImageCredit } from "@/content/home";
import { cn } from "@/lib/utils";

const ease = [0.22, 1, 0.36, 1] as const;

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1, delayChildren: 0.05 } },
};
const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease } },
};

const trustPoints = [
  { icon: BadgeCheck, label: "Admin-approved listings" },
  { icon: CalendarRange, label: "Daily to monthly rates" },
  { icon: CreditCard, label: "Stripe-secured checkout" },
];

/** Normalised pointer position over the hero (-0.5…0.5), smoothed with springs. */
function usePointerParallax() {
  const reduce = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const spring = { stiffness: 80, damping: 20, mass: 0.6 };
  const sx = useSpring(x, spring);
  const sy = useSpring(y, spring);

  const onPointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (reduce || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - r.left) / r.width - 0.5);
    y.set((e.clientY - r.top) / r.height - 0.5);
  };
  const onPointerLeave = () => {
    x.set(0);
    y.set(0);
  };
  return { sx, sy, onPointerMove, onPointerLeave };
}

export function HeroSection() {
  const { sx, sy, onPointerMove, onPointerLeave } = usePointerParallax();

  return (
    <section
      className="relative isolate overflow-hidden border-b"
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
    >
      <HeroBackdrop sx={sx} sy={sy} />

      <div className="container-page grid items-center gap-14 py-14 md:py-20 lg:grid-cols-[1.05fr_1fr] lg:gap-16 lg:py-28">
        <motion.div variants={container} initial="hidden" animate="show" className="flex flex-col gap-6">
          <motion.span
            variants={item}
            className="eyebrow inline-flex w-fit items-center gap-2 rounded-full border border-primary/20 bg-card/70 px-3 py-1.5 shadow-card backdrop-blur"
          >
            <span className="flex size-5 items-center justify-center rounded-full bg-linear-to-br from-primary to-signal text-primary-foreground">
              <ShieldCheck className="size-3" aria-hidden />
            </span>
            The equipment rental marketplace
          </motion.span>

          <motion.h1 variants={item} className="heading-display">
            Heavy-duty gear,{" "}
            <span className="relative sm:inline-block">
              <span className="text-brand-gradient">rented on your terms</span>
              <Underline />
            </span>
          </motion.h1>

          <motion.p variants={item} className="text-lead max-w-xl">
            From excavators to cinema cameras, book equipment from verified local owners for exactly
            the days you need it. No ownership costs, no storage, no hassle.
          </motion.p>

          <motion.div variants={item} className="flex flex-col gap-3 xs:flex-row">
            <CtaMotion>
              <Button size="xl" variant="signal" asChild className="group relative w-full overflow-hidden shadow-lift">
                <Link href="/equipment">
                  <span
                    className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/3 -skew-x-12 bg-linear-to-r from-transparent via-primary-foreground/30 to-transparent transition-transform duration-700 group-hover:translate-x-[420%]"
                    aria-hidden
                  />
                  Browse Equipment
                  <ArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </Button>
            </CtaMotion>
            <CtaMotion>
              <Button size="xl" variant="outline" asChild className="w-full bg-card/70 backdrop-blur hover:border-primary/40">
                <Link href="/register">List Your Equipment</Link>
              </Button>
            </CtaMotion>
          </motion.div>

          <motion.ul variants={item} className="flex flex-wrap gap-x-6 gap-y-3 pt-2">
            {trustPoints.map(({ icon: Icon, label }) => (
              <li key={label} className="flex items-center gap-2 text-sm text-muted-foreground">
                <Icon className="size-4 text-primary" aria-hidden />
                {label}
              </li>
            ))}
          </motion.ul>
        </motion.div>

        <HeroVisual sx={sx} sy={sy} />
      </div>
    </section>
  );
}

/** Hover/tap feedback shared by both CTAs. */
function CtaMotion({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      whileHover={{ y: -3 }}
      whileTap={{ scale: 0.97 }}
      transition={{ type: "spring", stiffness: 400, damping: 22 }}
    >
      {children}
    </motion.div>
  );
}

/** Hand-drawn brand stroke under the highlighted phrase. */
function Underline() {
  return (
    <svg
      viewBox="0 0 300 14"
      preserveAspectRatio="none"
      className="absolute -bottom-2 left-0 hidden h-3 w-full sm:block"
      aria-hidden
    >
      <defs>
        <linearGradient id="hero-underline" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0%" style={{ stopColor: "var(--primary)" }} />
          <stop offset="100%" style={{ stopColor: "var(--signal)" }} />
        </linearGradient>
      </defs>
      <motion.path
        d="M3 10 C 70 3, 160 2, 297 8"
        fill="none"
        stroke="url(#hero-underline)"
        strokeWidth="4"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.9, ease, delay: 0.75 }}
      />
    </svg>
  );
}

/** Layered colorful background: brand glows, dot texture and slow floating shapes. */
function HeroBackdrop({ sx, sy }: { sx: MotionValue<number>; sy: MotionValue<number> }) {
  const glowAX = useTransform(sx, [-0.5, 0.5], [-40, 40]);
  const glowAY = useTransform(sy, [-0.5, 0.5], [-30, 30]);
  const glowBX = useTransform(sx, [-0.5, 0.5], [30, -30]);
  const glowBY = useTransform(sy, [-0.5, 0.5], [24, -24]);
  const shapeX = useTransform(sx, [-0.5, 0.5], [-14, 14]);
  const shapeY = useTransform(sy, [-0.5, 0.5], [-14, 14]);

  return (
    <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden" aria-hidden>
      <div className="absolute inset-0 bg-linear-to-br from-secondary/70 via-background/40 to-background/80" />

      {/* Brand glows */}
      <motion.div style={{ x: glowAX, y: glowAY }} className="absolute -top-32 -right-24 size-[26rem] md:size-[34rem]">
        <motion.div
          className="size-full rounded-full bg-primary/25 blur-3xl"
          animate={{ scale: [1, 1.08, 1] }}
          transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
        />
      </motion.div>
      <motion.div style={{ x: glowBX, y: glowBY }} className="absolute -bottom-40 -left-32 size-[24rem] md:size-[30rem]">
        <motion.div
          className="size-full rounded-full bg-signal/20 blur-3xl"
          animate={{ scale: [1.06, 1, 1.06] }}
          transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
        />
      </motion.div>

      {/* Dot texture, faded toward the edges */}
      <div className="absolute inset-0 bg-[radial-gradient(var(--color-foreground)_1px,transparent_1px)] mask-[radial-gradient(ellipse_at_center,black_30%,transparent_75%)] bg-size-[22px_22px] opacity-[0.07]" />

      {/* Floating abstract shapes */}
      <motion.div style={{ x: shapeX, y: shapeY }} className="absolute inset-0">
        <motion.div
          className="absolute top-[12%] left-[46%] hidden size-40 rounded-full border border-primary/25 lg:block"
          animate={{ rotate: 360 }}
          transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
        >
          <span className="absolute -top-1.5 left-1/2 size-3 -translate-x-1/2 rounded-full bg-primary" />
        </motion.div>
        <FloatShape className="top-[18%] left-[6%] size-10 rotate-12 rounded-xl bg-linear-to-br from-primary to-signal opacity-80 shadow-lift" duration={7} />
        <FloatShape className="bottom-[14%] left-[40%] hidden size-6 rounded-full bg-signal/70 md:block" duration={6} delay={1} />
        <FloatShape className="right-[8%] bottom-[10%] size-16 rounded-full border-2 border-dashed border-signal/30" duration={9} delay={0.5} />
      </motion.div>

      <div className="absolute inset-x-0 bottom-0 h-24 bg-linear-to-t from-background/80 to-transparent" />
    </div>
  );
}

function FloatShape({ className, duration, delay = 0 }: { className: string; duration: number; delay?: number }) {
  return (
    <motion.span
      className={cn("absolute", className)}
      animate={{ y: [0, -14, 0] }}
      transition={{ duration, delay, repeat: Infinity, ease: "easeInOut" }}
    />
  );
}

/** Rental "ticket" composition — doubles as a preview of the booking experience. */
function HeroVisual({ sx, sy }: { sx: MotionValue<number>; sy: MotionValue<number> }) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  // Photo drifts slower than the page while the hero scrolls away; the card tilts toward the pointer.
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const photoY = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "12%"]);
  const rotateY = useTransform(sx, [-0.5, 0.5], [-6, 6]);
  const rotateX = useTransform(sy, [-0.5, 0.5], [5, -5]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.9, ease, delay: 0.25 }}
      className="relative mx-auto w-full max-w-md perspective-[1200px] lg:max-w-none"
    >
      {/* Colored glow behind the card */}
      <div className="absolute -inset-6 -z-10 rounded-[2rem] bg-linear-to-br from-primary/30 via-signal/20 to-transparent blur-2xl" aria-hidden />

      <motion.div style={{ rotateX, rotateY }} className="transform-3d">
        <div className="overflow-hidden rounded-2xl border bg-card/95 shadow-lift backdrop-blur">
          <div className="relative aspect-[16/10] overflow-hidden bg-secondary">
            {heroImage ? (
              <>
                <motion.div
                  className="absolute inset-x-0 top-[-6%] bottom-[-6%]"
                  style={{ y: photoY }}
                  initial={{ scale: 1.15 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 1.8, ease }}
                >
                  <Image
                    src={heroImage}
                    alt="Yellow hydraulic excavator digging into a mound of earth under a clear blue sky"
                    fill
                    priority
                    sizes="(min-width: 1024px) 45vw, (min-width: 448px) 448px, 100vw"
                    className="object-cover object-[60%_center]"
                  />
                </motion.div>
                <a
                  href={heroImageCredit.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="absolute right-2 bottom-2 rounded bg-background/75 px-1.5 py-0.5 text-[0.625rem] text-muted-foreground backdrop-blur underline-offset-2 hover:text-foreground hover:underline"
                >
                  {heroImageCredit.label}
                </a>
              </>
            ) : (
              <div className="bg-blueprint absolute inset-0 flex items-center justify-center [mask-image:none]">
                <span className="flex size-20 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-lift">
                  <Wrench className="size-9" aria-hidden />
                </span>
              </div>
            )}
            <motion.span
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, ease, delay: 0.9 }}
              className="absolute top-4 left-4 rounded-md bg-background/90 px-2 py-1 font-mono text-[0.7rem] tracking-wider uppercase backdrop-blur"
            >
              Construction
            </motion.span>
            <motion.span
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease, delay: 1.05 }}
              className="absolute bottom-3 left-3 flex items-center gap-1.5 rounded-full bg-background/90 px-2.5 py-1 text-xs font-medium backdrop-blur"
            >
              <span className="relative flex size-2">
                <motion.span
                  className="absolute inset-0 rounded-full bg-success"
                  animate={{ scale: [1, 2.2], opacity: [0.6, 0] }}
                  transition={{ duration: 1.6, repeat: Infinity, ease: "easeOut" }}
                  aria-hidden
                />
                <span className="relative size-2 rounded-full bg-success" />
              </span>
              Available now
            </motion.span>
          </div>

          <div className="space-y-5 p-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="spec-label">Booking ref · ER-2048</p>
                <p className="heading-card mt-1">CAT 330 Hydraulic Excavator</p>
              </div>
              <span className="rounded-full border border-success/25 bg-success/10 px-2.5 py-1 text-xs font-medium text-success">
                Confirmed
              </span>
            </div>

            <dl className="grid grid-cols-3 gap-4 border-y border-dashed py-4">
              {[
                ["Rate", "$180/day"],
                ["Period", "4 days"],
                ["Qty", "1 unit"],
              ].map(([label, value]) => (
                <div key={label}>
                  <dt className="spec-label">{label}</dt>
                  <dd className="mt-1 font-mono text-sm font-semibold">{value}</dd>
                </div>
              ))}
            </dl>

            <div className="flex items-end justify-between">
              <span className="spec-label">Total paid</span>
              <span className="text-brand-gradient font-mono text-2xl font-semibold">$720</span>
            </div>
          </div>
        </div>
      </motion.div>

      <FloatingChip
        className="-bottom-5 -left-3 lg:-left-8"
        delay={0.7}
        icon={<CreditCard className="size-4" aria-hidden />}
        iconClass="bg-signal text-signal-foreground"
        title="Payment secured"
        subtitle="Processed by Stripe"
      />
      <FloatingChip
        className="-top-5 -right-3 lg:-right-6"
        delay={0.95}
        floatDelay={2}
        icon={<Sparkles className="size-4" aria-hidden />}
        iconClass="bg-primary text-primary-foreground"
        title="Verified owner"
        subtitle="Listing approved by admin"
      />
    </motion.div>
  );
}

function FloatingChip({
  className,
  delay,
  floatDelay = 1.4,
  icon,
  iconClass,
  title,
  subtitle,
}: {
  className: string;
  delay: number;
  floatDelay?: number;
  icon: React.ReactNode;
  iconClass: string;
  title: string;
  subtitle: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1, y: [0, -7, 0] }}
      transition={{
        opacity: { duration: 0.6, ease, delay },
        scale: { duration: 0.6, ease, delay },
        y: { duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: floatDelay },
      }}
      className={cn(
        "absolute hidden items-center gap-2 rounded-xl border bg-card/90 px-4 py-3 shadow-lift backdrop-blur sm:flex",
        className,
      )}
    >
      <span className={cn("flex size-8 items-center justify-center rounded-lg", iconClass)}>{icon}</span>
      <div className="text-sm">
        <p className="font-medium">{title}</p>
        <p className="text-xs text-muted-foreground">{subtitle}</p>
      </div>
    </motion.div>
  );
}
