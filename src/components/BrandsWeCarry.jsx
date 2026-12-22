import { useState } from "react";
import Reveal from "./Reveal";
import { brands } from "../data/content";


export default function BrandsWeCarry() {
  const [expanded, setExpanded] = useState(false);
  const track = [...brands, ...brands];

  return (
    <section id="brands">
      <div className="wrap">
        <div className="section-head">
          <h2>Company names (sample)</h2>
        </div>
        <p className="brands-note">
          {brands.length} company names, shown as plain text. This is a sample
          list for a design concept; no affiliation with any company is implied.
        </p>
      </div>

      <Reveal className="marquee" aria-label="Companies we carry">
        <div className="marquee-track">
          {track.map((b, i) => (
            <span className="marquee-chip" key={`${b.id}-${i}`}>
              {b.name}
            </span>
          ))}
        </div>
      </Reveal>

      <div className="wrap">
        <button
          className="roster-toggle"
          aria-expanded={expanded}
          onClick={() => setExpanded((e) => !e)}
        >
          {expanded ? "Hide full roster" : `View full roster (${brands.length})`}
        </button>

        {expanded && (
          <ul className="roster-grid">
            {brands.map((b) => (
              <li key={b.id} className="roster-item">
                {b.name}
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
