import type { Design } from "../data";
import { designReportUrl, figureUrl } from "../paths";

export function ProjectCard({ design }: { design: Design }) {
  const schematic = figureUrl(design.slug, "schematic.png");
  const report = designReportUrl(design.slug);

  return (
    <article className="project-card" id={design.anchor}>
      <div className="project-topline">
        <span>{design.label}</span>
        <span className="project-code">{design.code}</span>
      </div>

      <div className="project-image">
        <a
          href={schematic}
          target="_blank"
          rel="noreferrer"
          aria-label={`Open full-resolution schematic: ${design.title}`}
          title="Open full-resolution schematic"
        >
          <img src={schematic} alt={design.schematicAlt} loading="lazy" />
        </a>
      </div>

      <div className="project-body">
        <p className="project-focus">{design.focus}</p>
        <h3>{design.title}</h3>
        <p className="project-description">{design.description}</p>

        <dl className="project-metrics">
          {design.metrics.map(([label, value]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>

        <div className="method-tags">
          {design.methods.map((method) => (
            <span key={method}>{method}</span>
          ))}
        </div>

        <details className="result-notes">
          <summary>Result context &amp; conditions</summary>
          <p>{design.notes}</p>
        </details>

        <div className="project-actions">
          <a className="button blue" href={report} target="_blank" rel="noreferrer">
            View PDF report <span aria-hidden="true">↗</span>
          </a>
          <a className="download-link" href={report} download>
            Download PDF <span aria-hidden="true">↓</span>
          </a>
        </div>
      </div>
    </article>
  );
}
