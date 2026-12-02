import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
}

/** The single heading pattern for every page section — keeps style consistent. */
export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "flex max-w-2xl flex-col gap-3",
        align === "center" && "mx-auto items-center text-center",
        className,
      )}
    >
      {eyebrow && (
        <span className="eyebrow inline-flex items-center gap-2">
          <span className="h-px w-6 bg-signal" aria-hidden />
          {eyebrow}
        </span>
      )}
      <h2 className="heading-section">{title}</h2>
      {description && <p className="text-lead">{description}</p>}
    </div>
  );
}
