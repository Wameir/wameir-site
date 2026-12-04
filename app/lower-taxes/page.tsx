import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Section from "@/components/Section";
import LoopGrid, { type LoopStep } from "@/components/LoopGrid";
import LimitsBand from "@/components/LimitsBand";
import ContactSection from "@/components/ContactSection";
import MoreGoals from "@/components/MoreGoals";
import CostNote from "@/components/CostNote";
import ScaleFunnelDiagram from "@/components/diagrams/ScaleFunnelDiagram";
import { WeirWatermark } from "@/components/WeirLattice";

export const metadata: Metadata = pageMetadata({
  path: "/lower-taxes",
  title: "Lower Property Taxes",
  description:
    "The thinking behind a community-wide property-tax appeal: what isn't worth doing for one household becomes worth doing across hundreds. A goal Wameir is working toward, not a service running today.",
});

const STEPS: LoopStep[] = [
  {
    n: "01 · Review",
    icon: "doc-search",
    title: "Check every assessment",
    body: "Each enrolled home's assessed value is compared with similar properties nearby, using the same evidence HCAD uses, gathered once for the whole community.",
  },
  {
    n: "02 · File",
    icon: "doc-file",
    title: "Protest on your behalf",
    body: "For every enrolled home, the appeal is prepared and filed the same way and on time, every year.",
  },
  {
    n: "03 · Repeat",
    icon: "long-term",
    title: "Every year, automatically",
    body: "Assessments reset annually, so the appeal isn't one-and-done. Filing every year keeps values honest over time, without you having to remember or re-learn the process.",
  },
];

export default function LowerTaxesPage() {
  return (
    <>
      <header className="page-header">
        <WeirWatermark className="page-header__watermark" />
        <div className="wrap">
          <span className="eyebrow eyebrow-gold-light">Money back in your pocket</span>
          <h1 className="font-display">
            Lower property taxes,{" "}
            <span className="accent-italic">done for participating properties.</span>
          </h1>
          <p className="lede">
            Every year, some homes in a community are over-assessed, and their owners pay
            the higher bill. Almost any homeowner can protest an assessment, and almost
            no one does. Our aim is to file for every enrolled home at once.
          </p>
        </div>
      </header>

      <Section bg="navy-90">
        <div className="wrap">
          <LoopGrid
            label="How it would work"
            steps={STEPS}
            closer={
              <>
                The appeal gets filed{" "}
                <span className="g">for every enrolled residence, every year.</span>
              </>
            }
          />
        </div>
      </Section>

      <Section bg="cream">
        <div className="wrap">
          <div className="vsplit">
            <div>
              <span className="eyebrow">Why it works</span>
              <h2 className="vsplit__title">The scale argument</h2>
              <p className="vsplit__body">
                Any homeowner can protest their assessment. Almost none do. For a single
                household, gathering comparable-value evidence, learning the process and
                meeting the deadline rarely feels worth it against an uncertain result,
                so most people pay whatever number arrives.
              </p>
              <p className="vsplit__body">
                Across a whole community, that math inverts. The same appeal becomes{" "}
                <strong>one standardized process</strong>: the evidence pulled once, the
                filings prepared the same way for every home, the deadline handled
                centrally. The effort that stopped one household disappears when it&apos;s
                spread across hundreds.
              </p>
              <p className="vsplit__payoff">
                What isn&apos;t worth doing alone becomes worth doing together.
              </p>
            </div>
            <div className="vsplit__vis">
              <ScaleFunnelDiagram />
            </div>
          </div>
        </div>
      </Section>

      <LimitsBand heading="Where this stops.">
        Not every appeal succeeds, and no one can promise a specific reduction;
        assessments and outcomes vary from home to home and year to year. What a
        community-wide effort can commit to is that the appeal gets filed,
        correctly and on time, for every enrolled home. The value is in reliably
        doing the thing that otherwise doesn&apos;t get done.
      </LimitsBand>

      <MoreGoals current="/lower-taxes" />

      <CostNote>
        Enrollment is optional for every homeowner. Pricing has not been set and will
        be presented to your board, including any fee to Wameir, before launch.
      </CostNote>

      <ContactSection
        source="/lower-taxes"
        audience="resident"
        intro="Tell us about your community, and which of these goals matters most to it."
        heading={
          <>
            Want this for your <span className="it">community?</span>
          </>
        }
      />
    </>
  );
}
