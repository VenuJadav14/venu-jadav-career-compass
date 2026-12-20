import { ArrowUpRight, Award, GraduationCap, Linkedin, Mail, MapPin } from "lucide-react";

import aboutAsset from "@/assets/about-dunes.webp.asset.json";
import shoreAsset from "@/assets/twilight-shore.webp.asset.json";
import {
  aboutTags,
  achievements,
  certifications,
  education,
  experience,
  profile,
  projects,
  skillGroups,
} from "@/lib/portfolio";
import { cn } from "@/lib/utils";

import { Reveal } from "./Reveal";
import { ButtonLink, ResumeButton, SectionHeading, container } from "./ui";

const sectionPad = "py-24 sm:py-28 lg:py-36";
const cardBase =
  "rounded-2xl border border-border bg-card transition-all duration-500 ease-out hover:-translate-y-1 hover:shadow-soft";

export function About() {
  return (
    <section id="about" className={cn("bg-sand-soft", sectionPad)}>
      <div className={cn(container, "grid items-center gap-14 md:grid-cols-12 md:gap-10 lg:gap-16")}>
        <Reveal className="md:col-span-7">
          <SectionHeading label="About Me" title="A Compliance Professional in Financial Crime" />
          <div className="mt-8 max-w-xl space-y-5 text-base leading-relaxed text-foreground/80 sm:text-lg">
            <p>
              I am a Financial Crime and Compliance professional with experience across global
              fintech and banking environments. My work focuses on customer due diligence, enhanced
              due diligence, sanctions screening, transaction monitoring, fraud detection and risk
              assessment.
            </p>
            <p>
              I enjoy analysing complex customer profiles, identifying potential financial crime
              risks, applying regulatory knowledge and maintaining accurate investigation
              documentation.
            </p>
          </div>
          <ul className="mt-9 flex flex-wrap gap-2.5">
            {aboutTags.map((tag, index) => (
              <li
                key={tag}
                className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-sm font-medium"
              >
                {index === 0 ? <MapPin className="size-3.5 text-primary" aria-hidden /> : null}
                {tag}
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={150} className="md:col-span-5">
          <div className="relative mx-auto max-w-sm md:mr-5 md:max-w-none lg:mr-0">
            <div
              aria-hidden
              className="absolute -top-5 -right-5 h-full w-full rounded-t-full border border-primary/50"
            />
            <img
              src={aboutAsset.url}
              alt="Sand dunes and dune grass in warm sunset light beside a calm sea"
              width={1000}
              height={1250}
              loading="lazy"
              decoding="async"
              className="relative aspect-[4/5] w-full rounded-t-full object-cover"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function Expertise() {
  return (
    <section id="expertise" className={sectionPad}>
      <div className={container}>
        <Reveal>
          <SectionHeading
            label="Skills & Expertise"
            title="The disciplines behind sound compliance work"
          />
        </Reveal>
        <div className="mt-14 grid gap-5 md:grid-cols-2">
          {skillGroups.map((group, index) => (
            <Reveal key={group.title} delay={index * 80}>
              <article className={cn(cardBase, "h-full p-7 sm:p-9")}>
                <p className="font-display text-lg text-primary-deep italic">0{index + 1}</p>
                <h3 className="mt-2 font-display text-3xl font-medium">{group.title}</h3>
                <ul className="mt-6 flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <li
                      key={skill}
                      className="rounded-full bg-accent px-4 py-1.5 text-sm font-medium text-accent-foreground"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Experience() {
  return (
    <section id="experience" className={cn("bg-sand-soft", sectionPad)}>
      <div className={container}>
        <Reveal>
          <SectionHeading label="Professional Experience" title="A career in fintech and banking" />
        </Reveal>
        <ol className="relative mt-16 space-y-10 before:absolute before:top-2 before:bottom-2 before:left-[5px] before:w-px before:bg-foreground/20 lg:before:left-[calc(17rem+5px)]">
          {experience.map((job) => (
            <li key={job.company} className="relative pl-9 lg:grid lg:grid-cols-[17rem_minmax(0,1fr)] lg:pl-0">
              <span
                aria-hidden
                className="absolute top-2 left-0 size-[11px] rounded-full bg-primary ring-4 ring-sand-soft lg:left-68"
              />
              <Reveal className="lg:pr-10 lg:text-right">
                <p className="eyebrow pt-1 leading-relaxed">{job.period}</p>
              </Reveal>
              <Reveal delay={100} className="mt-4 lg:mt-0 lg:pl-12">
                <article className={cn(cardBase, "p-7 sm:p-9")}>
                  <h3 className="font-display text-4xl font-medium leading-none">{job.company}</h3>
                  <p className="mt-2.5 text-sm font-semibold tracking-wide text-primary-deep">{job.role}</p>
                  <ul className="mt-6 space-y-3">
                    {job.points.map((point) => (
                      <li key={point} className="flex gap-3 text-[0.95rem] leading-relaxed text-foreground/80">
                        <span aria-hidden className="mt-[0.7em] h-px w-4 shrink-0 bg-primary" />
                        {point}
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function Projects() {
  return (
    <section id="projects" className={sectionPad}>
      <div className={container}>
        <Reveal>
          <SectionHeading
            label="Projects & Case Studies"
            title="How the work is approached"
            intro="Three educational, illustrative case studies. They explain method only and do not describe real customers, investigations or employer work."
          />
        </Reveal>
        <div className="mt-14 grid gap-5 lg:grid-cols-3">
          {projects.map((project, index) => (
            <Reveal key={project.title} delay={index * 100}>
              <article className={cn(cardBase, "flex h-full flex-col p-7 sm:p-8")}>
                <div className="flex items-start justify-between gap-4">
                  <span className="font-display text-5xl leading-none text-primary italic">{project.number}</span>
                  <span className="rounded-full bg-accent px-3 py-1 text-[0.68rem] font-semibold tracking-[0.14em] text-accent-foreground uppercase">
                    Illustrative case study
                  </span>
                </div>
                <h3 className="mt-7 font-display text-3xl font-medium leading-tight">{project.title}</h3>
                <p className="mt-3 text-[0.95rem] leading-relaxed text-muted-foreground">{project.summary}</p>
                <dl className="mt-7 grid gap-5 border-t border-border pt-7 sm:grid-cols-2 sm:gap-x-8 sm:gap-y-6 lg:grid-cols-1 lg:gap-5">
                  {project.sections.map((section) => (
                    <div key={section.label}>
                      <dt className="eyebrow">{section.label}</dt>
                      <dd className="mt-1.5 text-[0.95rem] leading-relaxed text-foreground/80">{section.text}</dd>
                    </div>
                  ))}
                </dl>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Achievements() {
  return (
    <section id="achievements" className={cn("bg-accent", sectionPad)}>
      <div className={container}>
        <Reveal>
          <SectionHeading label="Achievements" title="Highlights from the journey so far" />
        </Reveal>
        <ul className="mt-14 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {achievements.map((item, index) => (
            <li key={item.title} className="border-t border-foreground/25 pt-6">
              <Reveal delay={index * 90}>
                <p className="font-display text-6xl leading-none font-medium text-primary-deep">{item.figure}</p>
                <h3 className="mt-4 text-sm font-semibold tracking-wide uppercase">{item.title}</h3>
                <p className="mt-2 text-[0.95rem] leading-relaxed text-foreground/75">{item.text}</p>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Credentials() {
  return (
    <section id="certifications" className={sectionPad}>
      <div className={cn(container, "grid gap-20 lg:grid-cols-2 lg:gap-16")}>
        <div>
          <Reveal>
            <SectionHeading label="Certifications" title="Professional learning" />
          </Reveal>
          <ul className="mt-12 space-y-4">
            {certifications.map((cert, index) => (
              <li key={cert.name}>
                <Reveal delay={index * 80}>
                  <article className={cn(cardBase, "grid grid-cols-[auto_minmax(0,1fr)] items-start gap-5 p-6")}>
                    <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-accent">
                      <Award className="size-5 text-primary-deep" strokeWidth={1.5} aria-hidden />
                    </span>
                    <div className="min-w-0">
                      <h3 className="font-display text-2xl leading-tight font-medium">{cert.name}</h3>
                      <p className="mt-1.5 text-sm text-muted-foreground">
                        {cert.issuer}
                        {cert.date ? ` · ${cert.date}` : ""}
                      </p>
                    </div>
                  </article>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>

        <div id="education">
          <Reveal>
            <SectionHeading label="Education" title="Academic background" />
          </Reveal>
          <ul className="mt-12 space-y-4">
            {education.map((item, index) => (
              <li key={item.degree}>
                <Reveal delay={index * 80}>
                  <article className={cn(cardBase, "grid grid-cols-[auto_minmax(0,1fr)] items-start gap-5 p-6")}>
                    <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-accent">
                      <GraduationCap className="size-5 text-primary-deep" strokeWidth={1.5} aria-hidden />
                    </span>
                    <div className="min-w-0">
                      <h3 className="font-display text-2xl leading-tight font-medium">{item.degree}</h3>
                      <p className="mt-1.5 text-sm text-foreground/80">{item.school}</p>
                      <p className="mt-1 text-sm text-muted-foreground">{item.detail}</p>
                    </div>
                  </article>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export function ResumeCta() {
  return (
    <section id="resume" className="relative isolate overflow-hidden bg-plum text-plum-foreground">
      <img
        src={shoreAsset.url}
        alt=""
        width={1600}
        height={900}
        loading="lazy"
        decoding="async"
        className="absolute inset-0 -z-10 size-full object-cover opacity-70"
      />
      <div className={cn(container, "py-28 text-center sm:py-36")}>
        <Reveal>
          <p className="text-[0.72rem] font-semibold tracking-[0.24em] text-plum-foreground/80 uppercase">Resume</p>
          <h2 className="mx-auto mt-5 max-w-3xl font-display text-5xl leading-[1.05] font-medium text-balance sm:text-6xl">
            Explore My Professional Journey
          </h2>
          <p className="mx-auto mt-6 max-w-md text-base leading-relaxed text-plum-foreground/85 sm:text-lg">
            View my professional experience, expertise, education and qualifications.
          </p>
          <ResumeButton variant="light" className="mt-10" />
        </Reveal>
      </div>
    </section>
  );
}

export function Contact() {
  return (
    <section id="contact" className={cn("bg-sand-soft", sectionPad)}>
      <div className={cn(container, "grid items-end gap-12 lg:grid-cols-12")}>
        <Reveal className="lg:col-span-7">
          <p className="eyebrow flex items-center gap-3">
            <span className="h-px w-8 bg-primary" aria-hidden />
            Contact
          </p>
          <h2 className="mt-5 font-display text-6xl leading-none font-medium sm:text-8xl">
            Let&rsquo;s <em className="text-primary-deep">Connect</em>
          </h2>
          <p className="mt-7 max-w-lg text-base leading-relaxed text-foreground/80 sm:text-lg">
            Open to professional opportunities and conversations in AML/KYC, Financial Crime, Risk
            &amp; Compliance and Fraud Analytics.
          </p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href={`mailto:${profile.email}`}>
              <Mail className="size-4" aria-hidden />
              Email Me
            </ButtonLink>
            <ButtonLink href={profile.linkedin} target="_blank" rel="noopener noreferrer" variant="outline">
              <Linkedin className="size-4" aria-hidden />
              Connect on LinkedIn
            </ButtonLink>
          </div>
        </Reveal>

        <Reveal delay={150} className="lg:col-span-5">
          <dl className="divide-y divide-foreground/15 border-y border-foreground/15">
            <div className="py-6">
              <dt className="eyebrow">Email</dt>
              <dd className="mt-2">
                <a
                  href={`mailto:${profile.email}`}
                  className="font-display text-2xl break-all underline-offset-4 hover:underline sm:text-3xl"
                >
                  {profile.email}
                </a>
              </dd>
            </div>
            <div className="py-6">
              <dt className="eyebrow">LinkedIn</dt>
              <dd className="mt-2">
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 font-display text-2xl underline-offset-4 hover:underline sm:text-3xl"
                >
                  linkedin.com/in/venujadav
                  <ArrowUpRight className="size-5 text-primary-deep" aria-hidden />
                </a>
              </dd>
            </div>
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
