import { Page, SectionHeading, type Section } from "./components/Layout";
import { ProjectCard } from "./components/ProjectCard";
import { ResultsExplorer } from "./components/ResultsExplorer";
import { LabArchive } from "./components/LabArchive";
import { challenges, heroDesign, heroReadout, labs, miniProjects } from "./data";
import { figureUrl, sitePath } from "./paths";

function Hero() {
  return (
    <section className="hero" id="main-content">
      <div className="hero-inner">
        <div className="hero-copy">
          <p className="eyebrow">PRECISION REFERENCES / ANALOG AMPLIFIERS</p>
          <h1>
            Analog IC design.
            <br />
            <span>
              From calculation
              <br className="desktop-break" /> to circuit.
            </span>
          </h1>
          <p>
            Two mini projects. Two design challenges. A focused collection of transistor-level designs, simulation
            results, and complete technical reports.
          </p>
          <div className="hero-actions">
            <a className="button white" href="#mini-projects">
              Explore mini projects <span aria-hidden="true">↓</span>
            </a>
            <a className="hero-text-link" href="#design-challenges">
              Design challenges <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>

        <div className="hero-figure">
          <div>
            <span>FEATURED DESIGN / {heroDesign.code}</span>
            <span>CADENCE VIRTUOSO</span>
          </div>
          <img
            src={figureUrl(heroDesign.slug, "schematic.png")}
            alt="Transistor-level schematic of the fully differential folded-cascode OTA"
          />
          <div className="hero-readout">
            {heroReadout.map(([value, label]) => (
              <span key={label}>
                <b>{value}</b>
                {label}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function ProjectsPage() {
  return (
    <>
      <Hero />
      <div className="section-nav">
        <a href="#mini-projects">01 <b>Mini projects</b></a>
        <a href="#design-challenges">02 <b>Design challenges</b></a>
        <a href="#results">03 <b>Results explorer</b></a>
        <span>{labs.length + miniProjects.length + challenges.length} complete PDF reports</span>
      </div>

      <section className="section" id="mini-projects">
        <SectionHeading
          kicker="01 / MINI PROJECTS"
          title="Operational amplifier design"
          blurb="From two-stage compensation to fully differential operation and common-mode control."
        />
        <div className="project-grid">
          {miniProjects.map((d) => <ProjectCard key={d.slug} design={d} />)}
        </div>
      </section>

      <section className="challenge-section" id="design-challenges">
        <div className="section">
          <SectionHeading
            kicker="02 / DESIGN CHALLENGES"
            title="Precision and output drive"
            blurb="Two circuit architectures, supported by reconstructed reports with original simulation evidence."
          />
          <div className="project-grid">
            {challenges.map((d) => <ProjectCard key={d.slug} design={d} />)}
          </div>
        </div>
      </section>

      <section className="section" id="results">
        <SectionHeading
          kicker="03 / RESULTS EXPLORER"
          title="A closer look at the results"
          blurb="Select a design to inspect one of its key plots and the conditions behind the numbers."
        />
        <ResultsExplorer />
      </section>

      <section className="archive-cta">
        <div>
          <p className="section-kicker">THE SUPPORTING LAB SEQUENCE</p>
          <h2>Explore the fundamentals behind the designs.</h2>
          <p>Device characterization, amplifier stages, feedback, current mirrors, and noise.</p>
        </div>
        <a className="button blue" href={sitePath("labs/")}>
          Browse {labs.length} other labs <span aria-hidden="true">→</span>
        </a>
      </section>
    </>
  );
}

function LabsPage() {
  return (
    <>
      <section className="archive-hero" id="main-content">
        <div className="section">
          <p className="eyebrow">LAB ARCHIVE / CADENCE &amp; XSCHEM</p>
          <h1>
            The fundamentals.
            <br />
            <span>Organized by topic.</span>
          </h1>
          <p>
            Thirteen supporting reports, from device characterization to noise. The Miller and folded-cascode OTA mini
            projects have their own featured section.
          </p>
          <a href={sitePath("#mini-projects")}>Back to featured projects →</a>
        </div>
      </section>
      <LabArchive />
    </>
  );
}

export default function App({ section = "projects" }: { section?: Section }) {
  return <Page section={section}>{section === "projects" ? <ProjectsPage /> : <LabsPage />}</Page>;
}
