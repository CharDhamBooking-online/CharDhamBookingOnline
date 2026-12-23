export function PageHero({
  eyebrow,
  title,
  description,
  image,
}: {
  eyebrow: string;
  title: string;
  description: string;
  image?: string;
}) {
  return (
    <section
      className="page-hero"
      style={image ? { backgroundImage: `linear-gradient(90deg, rgba(9,31,53,.9), rgba(9,31,53,.4)), url("${image}")` } : undefined}
    >
      <div className="shell page-hero-content">
        <span className="eyebrow eyebrow-light">{eyebrow}</span>
        <h1>{title}</h1>
        <p>{description}</p>
      </div>
    </section>
  );
}
