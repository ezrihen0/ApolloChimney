type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  className = "",
}: SectionHeadingProps) {
  const alignClass = align === "center" ? "items-center text-center mx-auto" : "items-start text-left";

  return (
    <div className={`flex max-w-3xl flex-col gap-4 ${alignClass} ${className}`}>
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="display-title">{title}</h2>
      {description ? <p className="lede">{description}</p> : null}
    </div>
  );
}
