import Link from "next/link";
import { site } from "@/data/site";
import { groupItems, work } from "@/data/work";
import { skillGroups, tools } from "@/data/skills";
import JsonLd from "@/components/JsonLd";
import WorkCard from "@/components/WorkCard";
import CopyEmail from "@/components/CopyEmail";
import LaneTabs from "@/components/LaneTabs";

/**
 * Home is three lanes, each a grid of full cards.
 *
 * The lane's first piece is the lead and takes the full width with the lane's
 * finding. Every other piece is a full card with its image, question, answer
 * and number. An earlier version showed the rest as 56px table rows, which
 * made four fifths of the work look like footnotes. Older work lives at the
 * end of /work.
 */
const all = groupItems(work);
const lanes = all.filter((g) => !g.compact);
const earlier = all.find((g) => g.compact);

/**
 * Column spans for a lane panel: the lead takes the full row, the rest run two
 * a row, and an odd last card stretches so a panel never ends on an empty cell.
 * A stretched card turns image-left through its own container query.
 */
function span(i: number, n: number) {
  if (i === 0) return "md:col-span-2";
  return i === n - 1 && (n - 1) % 2 === 1 ? "md:col-span-2" : "";
}

/** lane numeral: 01, 02, 03 */
const num = (i: number) => String(i + 1).padStart(2, "0");

/** short name for the lane's piece list: the part of the title before a colon */
const short = (title: string) => title.split(":")[0];

/**
 * About is evidence, not adjectives. Every skill names the piece that shows
 * it, and a slug that does not exist fails the build here, so a renamed or
 * removed piece cannot leave a dead claim behind.
 */
const bySlug = new Map(work.map((w) => [w.slug, w]));
function ref(slug: string, label: string) {
  const item = bySlug.get(slug);
  if (!item) throw new Error(`About links to unknown work: ${slug}`);
  return { href: item.href, label };
}

const skillCards = skillGroups.map((g) => ({
  ...g,
  skills: g.skills.map((k) => ({
    ...k,
    refs: k.proof.map((pr) => ref(pr.slug, pr.label)),
  })),
}));

const quickFacts: { k: string; v: string; href?: string }[] = [
  { k: "Role", v: "Strategy and investment research" },
  { k: "Education", v: site.education },
  { k: "Looking for", v: "Roles in strategy, consulting and investment research" },
  { k: "Published", v: "Two working papers on SSRN", href: site.ssrn },
  { k: "Email", v: site.email, href: `mailto:${site.email}` },
  { k: "LinkedIn", v: "Anklesh Rawat", href: site.linkedin },
];

type Ref = { href: string; label: string };
function Refs({ refs }: { refs: Ref[] }) {
  return (
    <>
      {refs.map((r, i) => (
        <span key={r.href}>
          {i > 0 && ", "}
          <Link href={r.href} className="lk text-accent">
            {r.label}
          </Link>
        </span>
      ))}
    </>
  );
}

const button =
  "rounded-sm border border-line-strong bg-card px-5 py-2.5 text-sm font-medium transition-colors hover:border-accent hover:text-accent";

export default function Home() {
  return (
    <div className="mx-auto max-w-6xl px-5">
      {/* The home page is the profile; the Person itself is in the root
          layout, so this points at it rather than repeating it. */}
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ProfilePage",
          url: site.url,
          mainEntity: { "@id": `${site.url}/#person` },
        }}
      />
      {/* Hero.
          Name, then what the work is and what role it is for, then the two
          things a reader does next: look at the work or get in touch.

          The entry animation is CSS. Nothing here sets opacity to 0 outside a
          keyframe, so a failed or slow bundle cannot leave the page blank. */}
      <section className="pb-12 pt-8 sm:pb-16 sm:pt-12">
        {/* Masthead line: what the site covers and the degree, set like the
            dateline of a journal issue across the full width. */}
        <div
          className="enter sc flex flex-wrap justify-between gap-x-6 gap-y-1 border-t-4 border-foreground pt-3 text-muted"
          style={{ "--i": 0 } as React.CSSProperties}
        >
          <span>{site.role}</span>
          <span>{site.education}</span>
        </div>
        <div className="mt-10 grid gap-12 sm:mt-14 lg:grid-cols-[1.2fr_1fr] lg:gap-14">
        <div>
        <h1
          className="enter font-serif text-masthead"
          style={{ "--i": 1 } as React.CSSProperties}
        >
          {site.name}
        </h1>
        <p
          className="enter mt-6 max-w-xl font-serif text-xl italic leading-snug sm:text-2xl"
          style={{ "--i": 2 } as React.CSSProperties}
        >
          <span className="text-accent">
            Strategy cases, equity initiations and working papers,
          </span>{" "}
          each built from public data and each ending in a recommendation with
          the numbers behind it.
        </p>
        <p
          className="enter mt-4 max-w-xl leading-relaxed text-muted"
          style={{ "--i": 2 } as React.CSSProperties}
        >
          Open to roles in strategy, consulting and investment research.
        </p>
        <div
          className="enter mt-8 flex flex-wrap items-center gap-3"
          style={{ "--i": 3 } as React.CSSProperties}
        >
          <a
            href="#work"
            className="rounded-sm bg-accent px-5 py-2.5 text-sm font-medium text-on-accent transition-opacity hover:opacity-90"
          >
            See the work <span aria-hidden="true">↓</span>
          </a>
          <CopyEmail email={site.email} className={button} />
          <a
            href={site.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className={button}
          >
            LinkedIn <span aria-hidden="true">↗</span>
          </a>
        </div>
        </div>

        {/* Index box: a doorway into the three Proof of work tabs, set in
            the navigation style (sans, small numerals) so it does not read as
            a second hero. Each row opens its tab through the hash handler in
            LaneTabs. */}
        <nav
          aria-label="Proof of work index"
          className="enter self-start overflow-hidden rounded-sm border border-line-strong bg-card"
          style={{ "--i": 5 } as React.CSSProperties}
        >
          <a
            href="#work"
            className="sc flex items-center justify-between gap-4 bg-foreground px-5 py-3 text-background"
          >
            <span>Proof of work · {lanes.length} lanes</span>
            <span className="opacity-70">
              <span className="hidden sm:inline">Jump to a lane </span>
              <span aria-hidden="true">↓</span>
            </span>
          </a>
          <ol className="divide-y divide-line">
            {lanes.map((g, i) => (
              <li key={g.key}>
                <a
                  href={`#${g.key}`}
                  className="group grid grid-cols-[2rem_1fr] gap-x-2 px-5 py-4 transition-colors hover:bg-sunken"
                >
                  <span className="sc tnum pt-0.5 text-accent">{num(i)}</span>
                  <span>
                    <span className="flex items-baseline justify-between gap-3">
                      <span className="font-semibold tracking-tight transition-colors group-hover:text-accent">
                        {g.title}
                      </span>
                      <span className="sc tnum shrink-0 text-muted-2">
                        {g.items.length} pieces <span aria-hidden="true">→</span>
                      </span>
                    </span>
                    <span className="mt-1 line-clamp-2 block text-sm leading-relaxed text-muted">
                      {g.items.map((item) => short(item.title)).join(", ")}
                    </span>
                  </span>
                </a>
              </li>
            ))}
          </ol>
        </nav>
        </div>
      </section>

      {/* The lanes as tabs, one on screen at a time. #work and #projects stay
          on this section so older links and bookmarks still land on the work. */}
      <section
        id="work"
        className="scroll-mt-24 border-t-2 border-foreground pb-12 pt-8 sm:pb-16 sm:pt-10"
      >
        <span id="projects" className="vh scroll-mt-24" />
        <LaneTabs
          lanes={lanes.map((g) => ({ key: g.key, title: g.title, count: g.items.length }))}
          laneOf={Object.fromEntries(
            lanes.flatMap((g) => g.items.map((item) => [item.slug, g.key]))
          )}
          panels={lanes.map((g, i) => (
            <div key={g.key} className="grid gap-5 md:grid-cols-2">
              {g.items.map((item, j) => (
                <div
                  key={item.slug}
                  id={item.slug}
                  data-type={item.type}
                  className={`scroll-mt-28 ${span(j, g.items.length)}`}
                >
                  <WorkCard
                    item={item}
                    lead={j === 0}
                    finding={j === 0 ? g.finding : undefined}
                    eager={i === 0 && j === 0}
                  />
                </div>
              ))}
            </div>
          ))}
        />
      </section>

      {earlier && (
        <p
          id="index"
          className="scroll-mt-24 border-t border-line py-8 text-sm text-muted"
        >
          {earlier.items.length} earlier pieces are listed at the end of{" "}
          <Link href="/work#earlier" className="lk text-accent">
            the full index
          </Link>
          , which can also be filtered by subject and searched.
        </p>
      )}

      {/* About.
          Who this is in three sentences, the facts a reader looks for first,
          what the work consists of, and the skills with the pieces that show
          them. No dates and nothing that is not stated elsewhere on the site. */}
      <section
        id="about"
        className="scroll-mt-24 border-t-2 border-foreground pb-12 pt-8 sm:pb-16 sm:pt-10"
      >
        <div className="grid gap-x-14 gap-y-10 lg:grid-cols-[1.5fr_1fr]">
          <div>
            <h2 className="font-serif text-chapter">About</h2>
            <p className="mt-6 max-w-2xl font-serif text-xl leading-relaxed sm:text-2xl sm:leading-relaxed">
              I&rsquo;m a strategy and investment research analyst with an MBA
              from IIM Bodh Gaya. I take a business decision, such as where an
              airline should fly its new wide-bodies or how a drug maker should
              reset its US plants before a tariff, build the model from public
              filings and data, and end with a recommendation and the numbers
              behind it. I also write equity initiations and working papers, two
              of which are on SSRN.
            </p>
          </div>
          <dl className="content-start self-end text-sm lg:pb-1">
            {quickFacts.map((f) => (
              <div
                key={f.k}
                className="grid grid-cols-[7.5rem_1fr] gap-x-4 border-t border-line py-3"
              >
                <dt className="sc pt-0.5 text-muted-2">{f.k}</dt>
                <dd className="leading-relaxed">
                  {f.href ? (
                    <a
                      href={f.href}
                      {...(f.href.startsWith("http")
                        ? { target: "_blank", rel: "noopener noreferrer" }
                        : {})}
                      className="lk text-accent"
                    >
                      {f.v}
                    </a>
                  ) : (
                    f.v
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <h3 className="mt-16 font-serif text-2xl tracking-tight">Skills</h3>
        <div className="mt-4 grid gap-x-10 gap-y-8 border-t border-line-strong pt-6 md:grid-cols-3">
          {skillCards.map((g) => (
            <div key={g.title}>
              <h4 className="sc text-muted-2">{g.title}</h4>
              <ul className="mt-4 space-y-3">
                {g.skills.map((k) => (
                  <li key={k.name}>
                    <p className="font-medium leading-snug">{k.name}</p>
                    <p className="mt-0.5 text-xs leading-relaxed text-muted">
                      <Refs refs={k.refs} />
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="mt-8 border-t border-line pt-4 leading-relaxed">
          <span className="sc mr-3 text-muted-2">Tools</span>
          {tools.join(" · ")}
        </p>
      </section>

      {/* Contact */}
      <section
        id="contact"
        className="scroll-mt-24 py-12 pb-20 sm:py-16 sm:pb-24"
      >
        <div className="rounded-md border border-line-strong bg-accent-soft/60 px-6 py-16 text-center">
          <h2 className="font-serif text-display">Contact</h2>
          <p className="mx-auto mt-4 max-w-lg text-muted">
            Open to roles in strategy, consulting and investment research.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <CopyEmail
              email={site.email}
              className="rounded-sm bg-accent px-6 py-3 text-sm font-medium text-on-accent transition-opacity hover:opacity-90"
            />
            {[
              { href: site.linkedin, label: "LinkedIn" },
              { href: site.ssrn, label: "SSRN" },
              { href: site.github, label: "GitHub" },
              { href: site.orcid, label: "ORCID" },
            ].map((l) => (
              <a
                key={l.label}
                href={l.href}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-sm border border-line-strong bg-card px-6 py-3 text-sm font-medium transition-colors hover:border-accent hover:text-accent"
              >
                {l.label} <span aria-hidden="true">↗</span>
              </a>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
