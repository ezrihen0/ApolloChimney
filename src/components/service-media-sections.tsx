import { EducationalVisual } from "@/components/media/educational-visual";
import { ProofGallery } from "@/components/media/proof-gallery";
import { BeforeAfterSlider } from "@/components/media/before-after-slider";
import { crownRepairPair, getImage, type ImageId } from "@/lib/images";
import { SectionHeading } from "@/components/section-heading";

type ServiceMediaSectionsProps = {
  educationIds?: readonly ImageId[];
  proofIds?: readonly ImageId[];
  pairId?: "crown-repair-pair";
};

export function ServiceMediaSections({
  educationIds = [],
  proofIds = [],
  pairId,
}: ServiceMediaSectionsProps) {
  const education = educationIds.map((id) => getImage(id));
  const proof = proofIds.map((id) => getImage(id));

  if (education.length === 0 && proof.length === 0 && !pairId) {
    return null;
  }

  return (
    <div className="page-frame" style={{ display: "grid", gap: "2.5rem", paddingBottom: "3rem" }}>
      {education.length > 0 ? (
        <section>
          <SectionHeading eyebrow="How it works" title="Education, not lifestyle photography" />
          <div className="grid-2" style={{ marginTop: "1.5rem" }}>
            {education.map((asset) => (
              <EducationalVisual key={asset.id} asset={asset} />
            ))}
          </div>
        </section>
      ) : null}

      {pairId === "crown-repair-pair" ? (
        <section>
          <SectionHeading eyebrow="Proof" title="Crown repair before and after" />
          <div style={{ marginTop: "1.25rem" }}>
            <BeforeAfterSlider pair={crownRepairPair} />
            <p className="image-caption">{crownRepairPair.caption}</p>
          </div>
        </section>
      ) : null}

      {proof.length > 0 ? (
        <section>
          <SectionHeading eyebrow="Real work" title="Field photographs" />
          <div style={{ marginTop: "1.25rem" }}>
            <ProofGallery assets={proof} />
          </div>
        </section>
      ) : null}
    </div>
  );
}
