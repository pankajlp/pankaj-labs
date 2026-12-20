import type { FlowStep, Outcome } from "../lib/research";

// The at-a-glance diagram on each study page: the steps of the recheck from
// the paper's claim to what it means, left to right on wide screens and top
// to bottom on phones. The last step takes the colour of the result.
export default function ResearchFlow({ steps, outcome }: { steps: FlowStep[]; outcome: Outcome }) {
  if (steps.length === 0) return null;
  return (
    <figure className="m-0">
      <figcaption className="meta mb-4">The recheck at a glance</figcaption>
      <ol className="flow" data-o={outcome} style={{ "--n": steps.length } as React.CSSProperties}>
        {steps.map((step, i) => (
          <li key={step.label} className="flow-step">
            <p className="flow-label m-0">
              <span className="tabular-nums">{i + 1}</span> {step.label}
            </p>
            <p className="m-0 mt-2 text-sm text-ink-2 leading-relaxed">{step.text}</p>
          </li>
        ))}
      </ol>
    </figure>
  );
}
