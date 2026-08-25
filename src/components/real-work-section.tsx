import Link from "next/link";

import { BeforeAfterSlider } from "@/components/media/before-after-slider";
import { JobCard } from "@/components/media/job-card";
import { Reveal } from "@/components/motion/reveal";
import { SectionHeading } from "@/components/section-heading";
import { crownRepairPair, getImage, homepageJobCards } from "@/lib/images";

export function RealWorkSection() {
  return (
    <section className="section-pad" style={{ background: "var(--cream-2)" }}>
      <div className="page-frame">
        <Reveal>
          <SectionHeading
            eyebrow="Real work"
            title="Job photographs, not lifestyle stills"
            description="Only PROVE assets appear here — real chimney, gas, and masonry work. AI presentation images stay in the hero and education blocks."
          />
        </Reveal>

        <div
          style={{
            display: "grid",
            gap: "2rem",
            marginTop: "2.5rem",
            gridTemplateColumns: "repeat(auto-fit, minmax(16rem, 1fr))",
            alignItems: "start",
          }}
        >
          <Reveal>
            <Link href={crownRepairPair.href ?? "/ottawa/chimney-leak-repair"} className="job-card">
              <BeforeAfterSlider pair={crownRepairPair} />
              <h3>{crownRepairPair.title}</h3>
              <p>{crownRepairPair.caption}</p>
              <span className="service-card-link">Ottawa chimney leak repair</span>
            </Link>
          </Reveal>
        </div>

        <div className="proof-grid" style={{ marginTop: "2rem" }}>
          {homepageJobCards.map((card, index) => (
            <Reveal key={card.imageId} delay={index * 80}>
              <JobCard
                asset={getImage(card.imageId)}
                title={card.title}
                caption={card.caption}
                href={card.href}
              />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
