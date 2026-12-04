import Section from "./Section";

/**
 * "Cost and participation" (copy fix e): what a resident service would cost
 * and that taking part is optional, on each service page just above the contact
 * band. Pricing isn't set, so the note says so rather than implying a number.
 * Cream, so it sits between the paper "more goals" band and the navy contact
 * band without touching either colour.
 */
export default function CostNote({ children }: { children: React.ReactNode }) {
  return (
    <Section bg="cream" className="cost-note">
      <div className="wrap">
        <h2 className="group-head">Cost and participation</h2>
        <p className="group-intro">{children}</p>
      </div>
    </Section>
  );
}
