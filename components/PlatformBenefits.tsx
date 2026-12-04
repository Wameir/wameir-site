import Section from "./Section";
import VisionIntro from "./VisionIntro";

/*
 * The technology in development (/approach). Three layers of one system: how people
 * reach us, what we build, and the record underneath. They are layers, not
 * steps, so they sit side by side as three cards of one style on one ground,
 * with no connector suggesting a sequence (audit v5, E-4). No product names,
 * and nothing is singled out: each card says what it will do for the community.
 * Future tense throughout: none of it runs for any community yet.
 */

const REACH = ["Resident portal", "Phone", "Email", "Text"];
const RECORD = ["Dues", "Requests", "Documents", "Statements"];

const BUILD: { lead: string; body?: string }[] = [
  {
    lead: "Systems in development will know your rules.",
    body: "Every answer will come from your community's own documents, with a record of what was said.",
  },
  {
    lead: "Systems in development will automate routine administrative tasks and handle the paperwork.",
  },
  {
    lead: "Development roadmap: future systems will keep everything in one place.",
  },
];

function Chips({ items }: { items: string[] }) {
  return (
    <ul className="pf-chips">
      {items.map((c) => (
        <li key={c}>{c}</li>
      ))}
    </ul>
  );
}

export default function PlatformBenefits() {
  return (
    <Section bg="paper" className="pf-sec">
      <div className="wrap">
        <VisionIntro
          eyebrow="In development"
          lede="The software will operate in the background. Below is what each component will do for residents, boards, and staff. None of it is in operation for any community yet."
        >
          The technology we are building.
        </VisionIntro>

        <div className="platform">
          <article className="card pf-card">
            <h3>How you reach us</h3>
            <Chips items={REACH} />
            <p>
              Routine questions will be answered automatically, by phone or email, at
              any hour. All other matters will go to a staff member.
            </p>
          </article>

          <article className="card pf-card">
            <h3>Built in-house</h3>
            <ul className="pf-build">
              {BUILD.map((b) => (
                <li key={b.lead}>
                  <strong>{b.lead}</strong>
                  {b.body && <> {b.body}</>}
                </li>
              ))}
            </ul>
          </article>

          <article className="card pf-card">
            <h3>The day-to-day, kept straight</h3>
            <p>Dues, requests, and documents, kept accurate and current.</p>
            <Chips items={RECORD} />
            <p>Built on standard association accounting and payment systems.</p>
          </article>
        </div>

        <p className="pf-foot">
          The technology is worth building when you can feel it: faster answers, a team
          with more time for people and a community that runs the way it should.
        </p>
      </div>
    </Section>
  );
}
