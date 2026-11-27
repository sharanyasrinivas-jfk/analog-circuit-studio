import { useState } from "react";
import { resultViews } from "../data";
import { figureUrl } from "../paths";

export function ResultsExplorer() {
  const [index, setIndex] = useState(0);
  const view = resultViews[index];
  const image = figureUrl(view.slug, view.image);

  return (
    <>
      <div className="result-tabs" role="group" aria-label="Select a result">
        {resultViews.map((item, i) => (
          <button
            type="button"
            key={item.tab}
            aria-pressed={index === i}
            className={index === i ? "active" : ""}
            onClick={() => setIndex(i)}
          >
            {item.tab}
          </button>
        ))}
      </div>

      <div className="result-stage" aria-live="polite">
        <div className="result-window">
          <div className="result-window-bar">SIMULATION EVIDENCE</div>
          <a href={image} target="_blank" rel="noreferrer">
            <img src={image} alt={view.alt} loading="lazy" />
            <span>Open full-resolution plot ↗</span>
          </a>
        </div>
        <div className="result-copy">
          <h3>{view.title}</h3>
          <p>{view.text}</p>
          <dl>
            {view.metrics.map(([label, value]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </>
  );
}
