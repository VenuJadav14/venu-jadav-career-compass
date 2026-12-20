import { cva, type VariantProps } from "class-variance-authority";
import { Download } from "lucide-react";
import type { AnchorHTMLAttributes, ReactNode } from "react";

import resumeAsset from "@/assets/resume.pdf.asset.json";
import { cn } from "@/lib/utils";

const buttonLink = cva(
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-7 text-sm font-semibold tracking-wide transition-all duration-300 ease-out focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring active:translate-y-0",
  {
    variants: {
      variant: {
        primary:
          "bg-primary-deep text-primary-foreground shadow-soft hover:-translate-y-0.5 hover:bg-accent-ink",
        outline:
          "border border-foreground/35 text-foreground hover:-translate-y-0.5 hover:border-foreground hover:bg-foreground hover:text-card",
        light: "bg-card text-foreground hover:-translate-y-0.5 hover:bg-accent",
        ghostLight:
          "border border-plum-foreground/40 text-plum-foreground hover:-translate-y-0.5 hover:bg-plum-foreground hover:text-plum",
      },
      size: { default: "", sm: "min-h-10 px-5 text-[0.8rem]" },
    },
    defaultVariants: { variant: "primary", size: "default" },
  },
);

type ButtonLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & VariantProps<typeof buttonLink>;

export function ButtonLink({ className, variant, size, ...props }: ButtonLinkProps) {
  return <a className={cn(buttonLink({ variant, size }), className)} {...props} />;
}

/** Download Resume button: downloads the real resume PDF. */
export function ResumeButton(props: Omit<ButtonLinkProps, "href" | "children">) {
  return (
    <ButtonLink href={resumeAsset.url} download="Venu-Pipavath-Resume.pdf" {...props}>
      <Download className="size-4" aria-hidden />
      Download Resume
    </ButtonLink>
  );
}

export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("font-display text-3xl font-semibold leading-none tracking-tight", className)}>
      VJ<span className="text-primary">.</span>
    </span>
  );
}

export function SectionHeading({
  label,
  title,
  intro,
  className,
}: {
  label: string;
  title: ReactNode;
  intro?: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("max-w-2xl", className)}>
      <p className="eyebrow flex items-center gap-3">
        <span className="h-px w-8 bg-primary" aria-hidden />
        {label}
      </p>
      <h2 className="mt-5 font-display text-4xl font-medium leading-[1.08] text-balance sm:text-5xl lg:text-[3.5rem]">
        {title}
      </h2>
      {intro ? <p className="mt-5 text-base leading-relaxed text-foreground/75 sm:text-lg">{intro}</p> : null}
    </div>
  );
}

export const container = "mx-auto w-full max-w-6xl px-6 sm:px-8 lg:px-10";
