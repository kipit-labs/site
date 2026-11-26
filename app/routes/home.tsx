import type { CSSProperties } from "react";
import { KMark } from "~/components/KMark";
import { LabLogo, MiniK, ProjectLogo } from "~/components/logos";
import { PROJECTS, colorOf } from "~/lib/projects";
import { DESCRIPTION, GITHUB, SITE_URL, seo } from "~/lib/site";
import type { Route } from "./+types/home";

export const meta: Route.MetaFunction = () => [
  ...seo({
    title: `kipit labs · self-hosted tools: ${PROJECTS.map((p) => p.name).join(", ")}`,
    description: DESCRIPTION,
    path: "/",
  }),
  {
    "script:ld+json": {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Organization",
          "@id": `${SITE_URL}/#org`,
          name: "kipit labs",
          url: `${SITE_URL}/`,
          logo: `${SITE_URL}/logo.png`,
          description: DESCRIPTION,
          sameAs: [GITHUB],
        },
        { "@type": "WebSite", name: "kipit labs", url: `${SITE_URL}/`, publisher: { "@id": `${SITE_URL}/#org` } },
        ...PROJECTS.map((p) => ({
          "@type": "SoftwareSourceCode",
          name: p.name,
          description: p.description,
          codeRepository: `${GITHUB}/${p.id}`,
          url: p.links[0].href,
          license: "https://opensource.org/licenses/MIT",
          author: { "@id": `${SITE_URL}/#org` },
        })),
      ],
    },
  },
];

export default function Home() {
  return (
    <div className="wrap">
      <header className="top">
        <a className="brand" href="/" aria-label="kipit labs home">
          <LabLogo />
          kipit labs
        </a>
        <nav aria-label="Main">
          <a href="#projects">Projects</a>
          <a href={GITHUB}>GitHub</a>
        </nav>
      </header>

      <main>
        <section className="hero">
          <div className="hero-text">
            <p className="eyebrow">Open source, self-hosted</p>
            {/* The GitHub organization's description (DESCRIPTION), split into a title and a line. */}
            <h1>
              <span className="sr-only">kipit labs: </span>Keep it simple.
            </h1>
            <p className="lede">Self-made tools I use every day, shared in case you need them too.</p>
            <nav className="chips" aria-label="Projects">
              {PROJECTS.map((p) => (
                <a key={p.id} href={`#${p.id}`} style={{ "--dot": colorOf(p.slot) } as CSSProperties}>
                  <ProjectLogo id={p.id} color={colorOf(p.slot)} size={40} />
                  {p.name}
                </a>
              ))}
            </nav>
          </div>
          <KMark />
        </section>

        <section id="projects" className="projects" aria-labelledby="projects-title">
          <h2 id="projects-title" className="eyebrow">
            Projects
          </h2>
          <div className="cards">
            {PROJECTS.map((p) => (
              <article key={p.id} id={p.id} className="card" style={{ "--dot": colorOf(p.slot) } as CSSProperties}>
                <div className="card-head">
                  <ProjectLogo id={p.id} color={colorOf(p.slot)} />
                  <MiniK slot={p.slot} />
                </div>
                <div>
                  <h3>{p.name}</h3>
                  {p.status && <span className="status">{p.status}</span>}
                </div>
                <p>{p.description}</p>
                <div className="links">
                  {p.links.map((l) => (
                    <a key={l.href} href={l.href}>
                      {l.label}
                      <span className="sr-only"> of {p.name}</span>
                    </a>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>

      <footer>
        <span>kipit labs · MIT licensed</span>
        <a href={GITHUB}>github.com/kipit-labs</a>
      </footer>
    </div>
  );
}
