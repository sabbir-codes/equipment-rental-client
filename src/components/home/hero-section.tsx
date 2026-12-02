"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, BadgeCheck, CalendarRange, CreditCard, ShieldCheck, Wrench } from "lucide-react";

import { Button } from "@/components/ui/button";
import { heroImage } from "@/content/home";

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

export function HeroSection() {
  return (
    <section className="relative overflow-hidden border-b">
      <div className="bg-blueprint absolute inset-0 -z-10" aria-hidden />
      <div className="container-page grid items-center gap-12 py-14 md:py-20 lg:grid-cols-[1.1fr_1fr] lg:gap-16 lg:py-24">
        <motion.div variants={container} initial="hidden" animate="show" className="flex flex-col gap-6">
          <motion.span
            variants={item}
            className="eyebrow inline-flex w-fit items-center gap-2 rounded-full border bg-card px-3 py-1.5"
          >
            <ShieldCheck className="size-3.5" aria-hidden />
            The equipment rental marketplace
          </motion.span>

          <motion.h1 variants={item} className="heading-display">
            Heavy-duty gear, <span className="text-primary">rented on your terms</span>
          </motion.h1>

          <motion.p variants={item} className="text-lead max-w-xl">
            From excavators to cinema cameras, book equipment from verified local owners for exactly
            the days you need it. No ownership costs, no storage, no hassle.
          </motion.p>

          <motion.div variants={item} className="flex flex-col gap-3 xs:flex-row">
            <Button size="xl" variant="signal" asChild>
              <Link href="/equipment">
                Browse Equipment
                <ArrowRight />
              </Link>
            </Button>
            <Button size="xl" variant="outline" asChild>
              <Link href="/register">List Your Equipment</Link>
            </Button>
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

        <HeroVisual />
      </div>
    </section>
  );
}

/** Rental "ticket" composition — doubles as a preview of the booking experience. */
function HeroVisual() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 32, rotate: -1 }}
      animate={{ opacity: 1, y: 0, rotate: 0 }}
      transition={{ duration: 0.8, ease, delay: 0.25 }}
      className="relative mx-auto w-full max-w-md lg:max-w-none"
    >
      <div className="overflow-hidden rounded-2xl border bg-card shadow-lift">
        <div className="relative aspect-[16/10] bg-secondary">
          {heroImage ? (
            <Image
              src={heroImage}
              alt="Construction equipment ready for rent"
              fill
              priority
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="object-cover"
            />
          ) : (
            <div className="bg-blueprint absolute inset-0 flex items-center justify-center [mask-image:none]">
              <span className="flex size-20 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-lift">
                <Wrench className="size-9" aria-hidden />
              </span>
            </div>
          )}
          <span className="absolute top-4 left-4 rounded-md bg-background/90 px-2 py-1 font-mono text-[0.7rem] tracking-wider uppercase backdrop-blur">
            Construction
          </span>
        </div>

        <div className="space-y-5 p-6">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="spec-label">Booking ref · ER-2048</p>
              <p className="heading-card mt-1">Mid-Size Hydraulic Excavator</p>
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
            <span className="font-mono text-2xl font-semibold">$720</span>
          </div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, x: -16 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6, ease, delay: 0.7 }}
        className="absolute -bottom-5 -left-3 hidden items-center gap-2 rounded-xl border bg-card px-4 py-3 shadow-lift sm:flex lg:-left-8"
      >
        <span className="flex size-8 items-center justify-center rounded-lg bg-signal text-signal-foreground">
          <CreditCard className="size-4" aria-hidden />
        </span>
        <div className="text-sm">
          <p className="font-medium">Payment secured</p>
          <p className="text-xs text-muted-foreground">Processed by Stripe</p>
        </div>
      </motion.div>
    </motion.div>
  );
}
