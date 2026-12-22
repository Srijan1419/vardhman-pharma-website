import Reveal from "./Reveal";
import { credentials } from "../data/content";

export default function Credentials() {
  return (
    <section id="credentials" className="cred-section">
      <div className="wrap">
        <div className="section-head">
          <h2>Licences &amp; credentials</h2>
        </div>
        <p className="cred-note">
          Sample values only. This is a design concept, so no real licence,
          tax or address details are shown.
        </p>
        <div className="cred-grid">
          {credentials.map((c, i) => (
            <Reveal
              key={c.label}
              className="cred-cell"
              delay={i * 60}
              direction={i % 2 ? "right" : "left"}
            >
              <div className="m-label mono">{c.label}</div>
              <div className="m-value mono">
                {c.value}
                {c.isSample && <span className="placeholder-tag">sample</span>}
                
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
