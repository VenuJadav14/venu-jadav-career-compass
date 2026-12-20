import { ArrowDown, Activity, Fingerprint, Scale, ShieldCheck } from "lucide-react";

import heroAsset from "@/assets/hero-coast.webp.asset.json";
import { highlights, profile } from "@/lib/portfolio";
import { cn } from "@/lib/utils";

import { Reveal } from "./Reveal";
import { ButtonLink, ResumeButton, container } from "./ui";

const icons = { aml: ShieldCheck, sanctions: Scale, monitoring: Activity, fraud: Fingerprint };

export function Hero() {
  return (
    <section id="home" className="relative isolate overflow-hidden">
      {/* Coastal sunset, blended into the sand on the right */}
      <div
        aria-hidden
        className="absolute inset-y-0 right-0 -z-10 w-full opacity-45 [mask-image:linear-gradient(to_bottom,black_10%,transparent_78%)] md:w-[52%] md:opacity-90 md:[mask-image:linear-gradient(to_right,transparent,black_70%)] lg:w-[56%] lg:opacity-100 lg:[mask-image:linear-gradient(to_right,transparent,black_62%)]"
      >
        <img
          src={heroAsset.url}
          alt=""
          width={1100}
          height={1375}
          fetchPriority="high"
          decoding="async"
          className="coast-drift size-full object-cover"
        />
        <div className="absolute inset-0 bg-background/20" />
      </div>

      <div className={cn(container, "flex min-h-svh flex-col justify-center pt-32 pb-20")}>
        <div className="max-w-3xl md:max-w-[36rem] lg:max-w-3xl">
          <p className="eyebrow hero-enter flex items-center gap-3">
            <span className="h-px w-10 bg-primary" aria-hidden />
            Venu Pipavath (VJ)
          </p>
          <h1
            className="hero-enter mt-7 font-display text-[2.9rem] font-medium leading-[1.02] text-balance sm:text-6xl md:text-7xl lg:text-[5.5rem]"
            style={{ animationDelay: "120ms" }}
          >
            AML / KYC &amp; <em className="text-primary-deep">Financial Crime</em> Professional
          </h1>
          <p
            className="hero-enter mt-8 max-w-xl text-base leading-relaxed text-foreground/80 sm:text-lg"
            style={{ animationDelay: "260ms" }}
          >
            Experienced in AML/KYC, customer due diligence, enhanced due diligence, sanctions
            screening and transaction monitoring, with a focus on financial crime risk and
            regulatory compliance.
          </p>
          <div
            className="hero-enter mt-10 flex flex-col gap-3 sm:flex-row sm:items-center"
            style={{ animationDelay: "400ms" }}
          >
            <ButtonLink href="#projects">
              Explore My Work
              <ArrowDown className="size-4" aria-hidden />
            </ButtonLink>
            <ResumeButton variant="outline" />
          </div>
        </div>

        <p
          className="hero-enter mt-16 hidden items-center gap-3 text-xs font-medium tracking-[0.2em] text-foreground/70 uppercase sm:flex"
          style={{ animationDelay: "560ms" }}
        >
          {profile.location}
          <span className="h-px w-8 bg-foreground/40" aria-hidden />
          {profile.title}
        </p>
      </div>
    </section>
  );
}

export function Highlights() {
  return (
    <section aria-label="Expertise highlights" className="border-y border-border bg-card">
      <ul className={cn(container, "grid sm:grid-cols-2 lg:grid-cols-4")}>
        {highlights.map((item, index) => {
          const Icon = icons[item.key];
          return (
            <li
              key={item.key}
              className="border-border py-9 not-last:border-b sm:px-6 sm:odd:pl-0 sm:nth-[n+3]:border-b-0 lg:border-b-0 lg:px-8 lg:not-last:border-r lg:first:pl-0"
            >
              <Reveal delay={index * 90}>
                <Icon className="size-7 text-primary" strokeWidth={1.25} aria-hidden />
                <h2 className="mt-5 font-display text-2xl font-semibold leading-tight">{item.title}</h2>
                <p className="mt-1.5 text-sm text-muted-foreground">{item.text}</p>
              </Reveal>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
