"use client";

import Image from "next/image";
import type { CSSProperties } from "react";
import { MotionConfig } from "framer-motion";
import { CopyEmail } from "@/components/copy-email";
import { LocalTime } from "@/components/local-time";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { SiteHeader } from "@/components/site-header";
import {
  contact,
  experience,
  focusAreas,
  heroStats,
  intro,
  learning,
  openSourceProjects,
  principles,
  selectedWork,
  writingTopics,
} from "@/lib/site-data";

const navItems = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Open source", href: "#open-source" },
  { label: "Work", href: "#work" },
  { label: "Writing", href: "#writing" },
  { label: "Contact", href: "#contact" },
];

/** Hero choreography: per-element delays in ms, non-uniform on purpose. */
const at = (ms: number) => ({ "--delay": `${ms}ms` }) as CSSProperties;

const pad = (n: number) => String(n + 1).padStart(2, "0");

export function PortfolioPage() {
  return (
    <MotionConfig reducedMotion="user">
      <main className="grain relative">
        <SiteHeader items={navItems} cv={contact.cv} />

        <Hero />
        <StackTicker />
        <About />
        <Experience />
        <OpenSource />
        <Work />
        <Writing />
        <Credentials />
        <Contact />
        <Footer />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: intro.name,
              jobTitle: intro.title,
              url: "https://lucas.piressimao.com.br",
              sameAs: [contact.github, contact.linkedin],
              address: { "@type": "PostalAddress", addressCountry: "BR" },
              knowsAbout: focusAreas,
            }),
          }}
        />
      </main>
    </MotionConfig>
  );
}

/* ------------------------------------------------------------------ */

function Hero() {
  return (
    <section id="top" className="shell pb-20 pt-28 md:pb-28 md:pt-36">
      {/* Decoration: fades only. */}
      <div className="fade-in flex flex-wrap items-center justify-between gap-3 eyebrow" style={at(0)}>
        <span>{intro.title}</span>
        <span className="flex items-center gap-2">
          <span className="h-1.5 w-1.5 rounded-full bg-signal" aria-hidden />
          {intro.location} · <LocalTime />
        </span>
      </div>

      {/* Lead: the name rises out of its own line mask. */}
      <h1 className="mt-10 text-[clamp(3.6rem,12.6vw,12.5rem)] font-medium leading-[0.86] tracking-[-0.06em] md:mt-14">
        <span className="line-mask">
          <span className="rise" style={at(80)}>
            Lucas Pires
          </span>
        </span>
        <span className="line-mask">
          <span className="rise" style={at(190)}>
            Simão<span className="font-serif font-normal italic tracking-[-0.02em] text-muted">.</span>
          </span>
        </span>
      </h1>

      <div className="mt-14 grid gap-10 md:mt-20 md:grid-cols-12 md:gap-x-6">
        {/* Overlaps with the name: the image unmasks while the type settles. */}
        <figure className="portrait clip-reveal relative aspect-[4/5] w-full max-w-[220px] overflow-hidden md:max-w-[340px] rounded-[6px] bg-surface md:col-span-4 lg:col-span-3" style={at(260)}>
          <Image
            src="/images/profile-portrait.jpg"
            alt="Portrait of Lucas Pires Simão"
            fill
            sizes="(min-width: 768px) 340px, 100vw"
            className="object-cover [filter:grayscale(1)_contrast(1.05)] [transition:filter_700ms_var(--ease-out)]"
            priority
          />
        </figure>

        {/* Support: summary and actions arrive together as one beat. */}
        <div className="nudge-in flex flex-col justify-end md:col-span-8 md:col-start-5 lg:col-span-7 lg:col-start-6" style={at(440)}>
          <p className="max-w-[26ch] text-balance text-[clamp(1.6rem,2.8vw,2.5rem)] leading-[1.12] tracking-[-0.03em]">
            I build and operate <em className="font-serif font-normal italic">AWS and Azure</em> platforms where delivery is
            predictable and production is <em className="font-serif font-normal italic">visible</em>.
          </p>
          <p className="mt-8 max-w-[52ch] text-base leading-7 text-muted">{intro.detail}</p>

          <div className="mt-10 flex flex-wrap gap-3">
            <a href="#contact" className="btn-solid">
              Get in touch
            </a>
            <a href={contact.github} target="_blank" rel="noreferrer" className="btn-ghost">
              GitHub <span aria-hidden>↗</span>
            </a>
          </div>
        </div>
      </div>

      {/* Decoration: stats fade in place last. */}
      <dl className="fade-in mt-20 grid grid-cols-2 gap-x-6 md:mt-28 md:grid-cols-4" style={at(640)}>
        {heroStats.map((stat) => (
          <div key={stat.label} className="rule pb-8 pt-5">
            <dt className="sr-only">{stat.label}</dt>
            <dd className="text-[clamp(2.25rem,4.5vw,3.75rem)] font-medium leading-none tracking-[-0.05em]">{stat.value}</dd>
            <dd className="mt-4 max-w-[24ch] text-sm leading-6 text-muted">{stat.label}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

function StackTicker() {
  const items = [...focusAreas, ...focusAreas];

  return (
    <div className="marquee rule overflow-hidden border-b border-line py-5" aria-label="Technologies I work with">
      <ul className="marquee-track flex w-max gap-10 whitespace-nowrap font-mono text-xs uppercase tracking-[0.18em] text-muted">
        {items.map((item, index) => (
          <li key={`${item}-${index}`} className="flex items-center gap-10" aria-hidden={index >= focusAreas.length}>
            {item}
            <span className="text-faint" aria-hidden>
              ✳
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function About() {
  return (
    <section id="about" className="shell scroll-mt-16 py-28 md:py-40">
      <SectionHeading
        index="01"
        eyebrow="About"
        title={
          <>
            I build systems that stay <em className="font-serif font-normal italic">operable</em> under pressure.
          </>
        }
        description="That usually means making delivery more predictable, infrastructure easier to reason about, incidents faster to understand and teams less dependent on tribal knowledge."
      />

      <Reveal className="mt-20 grid gap-x-6 md:grid-cols-12" distance={16}>
        <ol className="grid gap-x-12 md:col-span-9 md:col-start-4 md:grid-cols-2">
          {principles.map((item, index) => (
            <li key={item.title} className="rule pb-12 pt-5">
              <span className="eyebrow text-faint">{pad(index)}</span>
              <h3 className="mt-6 text-2xl font-medium leading-tight tracking-[-0.03em]">{item.title}</h3>
              <p className="mt-4 text-base leading-7 text-muted">{item.text}</p>
            </li>
          ))}
        </ol>
      </Reveal>
    </section>
  );
}

function Experience() {
  return (
    <section id="experience" className="shell scroll-mt-16 py-28 md:py-40">
      <SectionHeading
        index="02"
        eyebrow="Experience"
        title={
          <>
            Platforms for hospitality, <em className="font-serif font-normal italic">payments</em> and digital services.
          </>
        }
      />

      <div className="mt-20">
        {experience.map((item) => (
          <Reveal as="article" key={item.company} distance={16} className="rule grid gap-y-8 py-12 md:grid-cols-12 md:gap-x-6 md:py-16">
            <p className="eyebrow md:col-span-3">{item.period}</p>

            <div className="md:col-span-4">
              <h3 className="text-[clamp(2rem,3.6vw,3.25rem)] font-medium leading-none tracking-[-0.045em]">{item.company}</h3>
              <p className="mt-3 text-muted">{item.role}</p>
            </div>

            <div className="md:col-span-5">
              <p className="text-lg leading-7">{item.overview}</p>
              <ul className="mt-6 space-y-3">
                {item.points.map((point) => (
                  <li key={point} className="grid grid-cols-[1.25rem_1fr] text-[15px] leading-7 text-muted">
                    <span className="text-faint" aria-hidden>
                      —
                    </span>
                    {point}
                  </li>
                ))}
              </ul>

              <div className="mt-8 border-l border-signal/60 pl-4">
                <p className="eyebrow text-signal/80">Key contribution</p>
                <p className="mt-2 leading-7">{item.achievement}</p>
              </div>

              <p className="mt-8 font-mono text-[11px] uppercase leading-6 tracking-[0.14em] text-faint" aria-label="Technologies">
                {item.stack.join("  /  ")}
              </p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function OpenSource() {
  return (
    <section id="open-source" className="shell scroll-mt-16 py-28 md:py-40">
      <SectionHeading
        index="03"
        eyebrow="Open source"
        title={
          <>
            Built in the open. Free to <em className="font-serif font-normal italic">inspect</em> and improve.
          </>
        }
      />

      <Reveal className="mt-20 grid gap-4 md:grid-cols-2" distance={16}>
        {openSourceProjects.map((project) => (
          <a
            key={project.name}
            href={project.url}
            target="_blank"
            rel="noreferrer"
            className="row-hover group flex min-h-[420px] flex-col justify-between rounded-[6px] border border-line bg-surface p-7 transition-[border-color,transform] duration-300 ease-out hover:border-bone/25 active:scale-[0.99] md:p-10"
          >
            <div className="flex items-start justify-between">
              <Image src={project.icon} alt="" width={64} height={64} className="h-14 w-14 rounded-[14px] object-cover" />
              <span className="row-arrow text-2xl text-muted" aria-hidden>
                ↗
              </span>
            </div>

            <div>
              <p className="eyebrow">{project.fullName}</p>
              <h3 className="row-title mt-4 text-[clamp(2.25rem,4vw,3.5rem)] font-medium leading-none tracking-[-0.045em]">
                {project.name}
              </h3>
              <p className="mt-5 max-w-[46ch] leading-7 text-muted">{project.description}</p>
              <p className="mt-8 font-mono text-[11px] uppercase tracking-[0.14em] text-faint">{project.tags.join("  /  ")}</p>
            </div>
          </a>
        ))}
      </Reveal>
    </section>
  );
}

function Work() {
  return (
    <section id="work" className="shell scroll-mt-16 py-28 md:py-40">
      <SectionHeading
        index="04"
        eyebrow="Selected work"
        title={
          <>
            Tools where infrastructure thinking <em className="font-serif font-normal italic">actually</em> matters.
          </>
        }
        description="Outside of company roles, I gravitate toward tooling, automation, documentation systems, AI for operations and small products."
      />

      <Reveal as="div" className="mt-20 border-b border-line" distance={16}>
        {selectedWork.map((item, index) => (
          <a
            key={item.title}
            href={item.link}
            target="_blank"
            rel="noreferrer"
            className="row-hover rule grid gap-y-4 py-10 md:grid-cols-12 md:gap-x-6"
          >
            <span className="eyebrow text-faint md:col-span-1">{pad(index)}</span>
            <div className="md:col-span-6">
              <h3 className="row-title text-[clamp(1.6rem,2.6vw,2.25rem)] font-medium leading-tight tracking-[-0.035em]">{item.title}</h3>
              <p className="mt-4 max-w-[56ch] leading-7 text-muted">{item.text}</p>
            </div>
            <p className="eyebrow md:col-span-2 md:col-start-8">{item.kind}</p>
            <div className="flex items-start justify-between gap-6 md:col-span-3">
              <p className="font-mono text-[11px] uppercase leading-6 tracking-[0.14em] text-faint">{item.stack.join(" / ")}</p>
              <span className="row-arrow text-xl text-muted" aria-hidden>
                ↗
              </span>
            </div>
          </a>
        ))}
      </Reveal>
    </section>
  );
}

function Writing() {
  return (
    <section id="writing" className="shell scroll-mt-16 py-28 md:py-40">
      <SectionHeading
        index="05"
        eyebrow="Writing"
        title={
          <>
            Notes from <em className="font-serif font-normal italic">production</em>, in progress.
          </>
        }
        description="Deep dives, postmortems and practical pieces about infrastructure, cloud architecture, observability and AI-assisted operations."
      />

      <Reveal className="mt-20 grid md:grid-cols-12 md:gap-x-6" distance={16}>
        <ol className="border-b border-line md:col-span-9 md:col-start-4">
          {writingTopics.map((topic, index) => (
            <li key={topic} className="rule grid grid-cols-[3rem_1fr] gap-x-4 py-6 md:grid-cols-[3rem_1fr_auto]">
              <span className="eyebrow pt-1 text-faint">{pad(index)}</span>
              <p className="text-lg leading-7 tracking-[-0.01em] md:text-xl">{topic}</p>
              <span className="eyebrow col-start-2 mt-3 md:col-start-3 md:mt-1">Forthcoming</span>
            </li>
          ))}
        </ol>
      </Reveal>
    </section>
  );
}

function CredentialList({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <h3 className="eyebrow">{title}</h3>
      <ul className="mt-6 border-b border-line">
        {items.map((item) => {
          const [name, ...meta] = item.split(" · ");
          return (
            <li key={item} className="rule flex items-baseline justify-between gap-6 py-4">
              <span className="leading-6">{name}</span>
              {meta.length ? (
                <span className="shrink-0 font-mono text-[11px] uppercase tracking-[0.14em] text-faint">{meta.join(" · ")}</span>
              ) : null}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function Credentials() {
  return (
    <section className="shell py-28 md:py-40">
      <SectionHeading index="06" eyebrow="Learning" title="Certifications and education." />

      <Reveal className="mt-20 grid gap-16 md:grid-cols-12 md:gap-x-6" distance={16}>
        <div className="md:col-span-5 md:col-start-4">
          <CredentialList title="Certifications" items={learning.certifications} />
        </div>
        <div className="md:col-span-4">
          <CredentialList title="Education" items={learning.education} />
        </div>
      </Reveal>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="shell scroll-mt-16 pb-24 pt-28 md:pb-32 md:pt-40">
      <div className="rule grid gap-y-6 pt-5 md:grid-cols-12 md:gap-x-6">
        <p className="eyebrow md:col-span-3">
          <span className="text-faint">(07)</span> Contact
        </p>
        <Reveal className="md:col-span-9" distance={32}>
          <h2 className="text-[clamp(3rem,9vw,8.5rem)] font-medium leading-[0.9] tracking-[-0.06em]">
            Let&rsquo;s build
            <br />
            something <em className="font-serif font-normal italic tracking-[-0.03em]">reliable.</em>
          </h2>
          <p className="mt-10 max-w-[52ch] leading-7 text-muted md:text-lg md:leading-8">
            Infrastructure, cloud architecture, automation, observability or a technical project worth discussing: my inbox is
            open.
          </p>

          <a
            href={`mailto:${contact.email}`}
            className="link-draw mt-14 inline-block text-[clamp(1.4rem,3.6vw,3rem)] leading-tight tracking-[-0.03em] hover:text-signal"
          >
            {contact.email}
          </a>

          <div className="mt-10 flex flex-wrap gap-3">
            <CopyEmail email={contact.email} />
            <a href={contact.linkedin} target="_blank" rel="noreferrer" className="btn-ghost">
              LinkedIn <span aria-hidden>↗</span>
            </a>
            <a href={contact.github} target="_blank" rel="noreferrer" className="btn-ghost">
              GitHub <span aria-hidden>↗</span>
            </a>
            <a href={contact.cv} className="btn-ghost">
              CV <span aria-hidden>↗</span>
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="shell rule flex flex-col gap-4 py-8 eyebrow md:flex-row md:items-center md:justify-between">
      <span>© {new Date().getFullYear()} {intro.name}</span>
      <span>
        Brazil · <LocalTime />
      </span>
      <a href="#top" className="link-draw self-start hover:text-bone md:self-auto">
        Back to top ↑
      </a>
    </footer>
  );
}
