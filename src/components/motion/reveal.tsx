"use client";

import { Children, isValidElement } from "react";
import { motion } from "motion/react";

const ease = [0.22, 1, 0.36, 1] as const;

/** Fades + lifts its children into view once. */
export function Reveal({
  children,
  className,
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, ease, delay }}
    >
      {children}
    </motion.div>
  );
}

/** Grid/list wrapper that staggers its <StaggerItem> children into view. */
export function Stagger({
  children,
  className,
  stagger = 0.08,
}: {
  children: React.ReactNode;
  className?: string;
  stagger?: number;
}) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-80px" }}
      variants={{ hidden: {}, show: { transition: { staggerChildren: stagger } } }}
    >
      {children}
    </motion.div>
  );
}

/** Stagger + StaggerItem in one: wraps every direct child, so server-rendered grids need no per-item edits. */
export function StaggerGrid({
  children,
  className,
  stagger = 0.06,
}: {
  children: React.ReactNode;
  className?: string;
  stagger?: number;
}) {
  return (
    <Stagger className={className} stagger={stagger}>
      {Children.toArray(children).map((child, i) => (
        <StaggerItem key={isValidElement(child) && child.key != null ? child.key : i} className="h-full">
          {child}
        </StaggerItem>
      ))}
    </Stagger>
  );
}

export function StaggerItem({
  children,
  className,
  lift = false,
}: {
  children: React.ReactNode;
  className?: string;
  /** Raise the item slightly on hover (cards). */
  lift?: boolean;
}) {
  return (
    <motion.div
      className={className}
      variants={{
        hidden: { opacity: 0, y: 24 },
        show: { opacity: 1, y: 0, transition: { duration: 0.55, ease } },
      }}
      whileHover={lift ? { y: -6, transition: { type: "spring", stiffness: 400, damping: 25 } } : undefined}
    >
      {children}
    </motion.div>
  );
}
