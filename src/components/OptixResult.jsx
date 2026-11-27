const frameColors = [
  ["Smoky plum", "#604d4f"],
  ["Muted berry", "#914a5c"],
  ["Teal", "#208e8d"],
  ["Slate blue", "#4977ab"],
  ["Dusty violet", "#665b95"],
  ["Soft stone", "#dfd5cc"],
];

function Color({ hex }) {
  return (
    <span className="optixColorChip">
      <span style={{ backgroundColor: hex }} aria-hidden="true" />
      <code>{hex}</code>
    </span>
  );
}

function ColorDistance() {
  return (
    <span className="optixNotation">
      ΔE<sub>00</sub>
    </span>
  );
}

export default function OptixResult() {
  return (
    <section className="optixResult" aria-labelledby="optixResultTitle">
      <h2 id="optixResultTitle">Match the colors to a frame palette</h2>
      <p>
        I used <span className="optixNotation">CIEDE2000</span> to measure color
        distance (<ColorDistance />) in CIELAB. For every palette, the matcher
        finds the closest reference to each measured color, then weights the
        face score at 65% and the hair score at 35%.
      </p>
      <div className="optixReferences">
        <div>
          <p>Face · 87.4 / 100</p>
          <Color hex="#ae856f" /> to <Color hex="#c99273" />
        </div>
        <div>
          <p>Hair · 96.5 / 100</p>
          <Color hex="#4b3a30" /> to <Color hex="#4f3e36" />
        </div>
      </div>
      <p className="optixFigureNote">
        Photo samples on the left; closest reference colors from the winning
        palette on the right.
      </p>
      <dl className="optixFormula">
        <div>
          <dt>Color score</dt>
          <dd>
            <code>
              100 × (1 − <ColorDistance /> / 100)<sup>2</sup>
            </code>
          </dd>
        </div>
        <div>
          <dt>Palette score</dt>
          <dd>
            <code>0.65 × face score + 0.35 × hair score</code>
          </dd>
        </div>
      </dl>
      <h3>Recommended for this photo</h3>
      <p>
        Muted berry, teal, slate blue, and related shades. The winning group
        scored <mark className="caseStudyHighlight">90.6 out of 100</mark>. The
        swatches below are actual colors from that group, not six individually
        ranked matches.
      </p>
      <ul
        className="optixColors"
        aria-label="Recommended frame colors"
        role="list"
      >
        {frameColors.map(([name, hex]) => (
          <li key={hex}>
            <span
              className="optixSwatch"
              style={{ backgroundColor: hex }}
              aria-hidden="true"
            />
            <span>{name}</span>
            <code>{hex}</code>
          </li>
        ))}
      </ul>
    </section>
  );
}
