import { useMemo, useState } from "react";
import { ALL_TOPICS, flows, labs, type Flow } from "../data";
import { labReportUrl } from "../paths";

const labName = (n: number, prelab?: boolean) => (prelab ? "Prelab" : `Lab ${n}`);

export function LabArchive() {
  const [flow, setFlow] = useState<"All" | Flow>("All");
  const [topic, setTopic] = useState(ALL_TOPICS);
  const [query, setQuery] = useState("");

  const topics = useMemo(() => [...new Set(labs.map((lab) => lab.topic))].sort(), []);
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return labs.filter(
      (lab) =>
        (flow === "All" || lab.flow === flow) &&
        (topic === ALL_TOPICS || lab.topic === topic) &&
        `${lab.flow} ${labName(lab.number, lab.prelab)} ${lab.title} ${lab.topic}`.toLowerCase().includes(q),
    );
  }, [flow, topic, query]);

  const visibleTopics = topics.filter((t) => filtered.some((lab) => lab.topic === t));

  return (
    <section className="section library">
      <div className="library-controls">
        <label className="search-box">
          <span>Search reports</span>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Try noise, cascode, or feedback"
          />
        </label>
        <label className="topic-filter">
          <span>Topic</span>
          <select value={topic} onChange={(e) => setTopic(e.target.value)}>
            <option>{ALL_TOPICS}</option>
            {topics.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </label>
        <div className="platform-filter">
          <span>Simulation flow</span>
          <div role="group" aria-label="Filter reports by simulation flow">
            {flows.map((item) => (
              <button
                type="button"
                key={item}
                aria-pressed={flow === item}
                className={flow === item ? "active" : ""}
                onClick={() => setFlow(item)}
              >
                {item}
              </button>
            ))}
          </div>
        </div>
      </div>

      <p className="result-count" aria-live="polite">
        {filtered.length} of {labs.length} reports
      </p>

      {visibleTopics.map((group) => {
        const rows = filtered.filter((lab) => lab.topic === group);
        return (
          <section className="lab-group" key={group}>
            <div className="lab-group-heading">
              <h2>{group}</h2>
              <span>{rows.length} {rows.length === 1 ? "report" : "reports"}</span>
            </div>
            {rows.map((lab) => (
              <a
                className="lab-row"
                key={lab.flow + lab.number}
                href={labReportUrl(lab.flow, lab.file)}
                target="_blank"
                rel="noreferrer"
              >
                <span className={`platform-badge ${lab.flow.toLowerCase()}`}>{lab.flow}</span>
                <span className="lab-number">{labName(lab.number, lab.prelab)}</span>
                <h3>{lab.title}</h3>
                <span className="pdf-label">PDF <span aria-hidden="true">↗</span></span>
              </a>
            ))}
          </section>
        );
      })}

      {filtered.length === 0 && (
        <p className="empty-state">No reports match your filters. Try another topic or search term.</p>
      )}

      <p className="library-footnote">
        Original course numbering is retained across both tracks, so gaps are intentional. The two OTA mini projects
        (Cadence Labs 9 and 11) are featured on the main page.
      </p>
    </section>
  );
}
