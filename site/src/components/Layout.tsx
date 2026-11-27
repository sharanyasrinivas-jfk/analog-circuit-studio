import type { ReactNode } from "react";
import { sitePath } from "../paths";
import { allDesigns, labs } from "../data";

export type Section = "projects" | "labs";

export function Header({ section }: { section: Section }) {
  const tab = (target: Section, href: string, label: string, count: number) => (
    <a
      className={section === target ? "active" : ""}
      aria-current={section === target ? "page" : undefined}
      href={href}
    >
      {label} <span>{String(count).padStart(2, "0")}</span>
    </a>
  );

  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <div className="utility-bar">
        <span>ANALOG INTEGRATED CIRCUIT DESIGN</span>
        <span>CADENCE VIRTUOSO · XSCHEM · NGSPICE</span>
      </div>
      <header className="site-header">
        <a className="brand" href={sitePath()}>
          <span className="brand-mark" aria-hidden="true">IC</span>
          <span>
            <strong>Analog Design</strong>
            <small>Engineering showcase</small>
          </span>
        </a>
        <nav className="main-tabs" aria-label="Sections">
          {tab("projects", sitePath(), "Projects & challenges", allDesigns.length)}
          {tab("labs", sitePath("labs/"), "Other labs", labs.length)}
        </nav>
      </header>
    </>
  );
}

export function Footer() {
  return (
    <footer>
      <div className="footer-inner">
        <div>
          <strong>Analog Circuit Studio</strong>
          <p>Simulation-driven labs and projects</p>
        </div>
        <p>
          Information Technology Institute training
          <br />
          Cadence Virtuoso · Xschem · ngspice
        </p>
        <p>
          Results are simulations. Conditions and source
          <br className="desktop-break" /> limitations are documented in each report.
        </p>
      </div>
    </footer>
  );
}

export function SectionHeading({ kicker, title, blurb }: { kicker: string; title: string; blurb: string }) {
  return (
    <div className="section-heading">
      <div>
        <p className="section-kicker">{kicker}</p>
        <h2>{title}</h2>
      </div>
      <p>{blurb}</p>
    </div>
  );
}

export function Page({ section, children }: { section: Section; children: ReactNode }) {
  return (
    <main id="top">
      <Header section={section} />
      {children}
      <Footer />
    </main>
  );
}
