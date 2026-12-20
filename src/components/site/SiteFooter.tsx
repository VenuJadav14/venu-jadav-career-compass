import { footerNav, profile } from "@/lib/portfolio";
import { cn } from "@/lib/utils";

import { Reveal } from "./Reveal";
import { Logo, container } from "./ui";

const linkClass =
  "text-sm text-plum-foreground/80 underline-offset-4 transition-colors hover:text-plum-foreground hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-plum-foreground";

export function SiteFooter() {
  return (
    <footer className="bg-plum text-plum-foreground">
      <Reveal>
        <div className={cn(container, "py-16")}>
          <div className="flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
            <div>
              <a href="#home" aria-label="Back to top">
                <Logo className="text-5xl" />
              </a>
              <p className="mt-4 text-sm tracking-[0.18em] text-plum-foreground/80 uppercase">{profile.domain}</p>
            </div>
            <nav aria-label="Footer">
              <ul className="flex flex-wrap gap-x-7 gap-y-3">
                {footerNav.map((item) => (
                  <li key={item.href}>
                    <a href={item.href} className={linkClass}>
                      {item.label}
                    </a>
                  </li>
                ))}
                <li>
                  <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className={linkClass}>
                    LinkedIn
                  </a>
                </li>
                <li>
                  <a href={`mailto:${profile.email}`} className={linkClass}>
                    Email
                  </a>
                </li>
              </ul>
            </nav>
          </div>
          <p className="mt-12 border-t border-plum-foreground/20 pt-6 text-xs text-plum-foreground/70">
            Copyright © 2026 Venu Pipavath.
          </p>
        </div>
      </Reveal>
    </footer>
  );
}
