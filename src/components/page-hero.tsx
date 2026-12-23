import Image from "next/image";

export function PageHero({
  eyebrow,
  title,
  description,
  image,
  photoCredit,
}: {
  eyebrow: string;
  title: string;
  description: string;
  image?: string;
  photoCredit?: {
    author: string;
    sourceUrl: string;
    license: string;
    licenseUrl: string;
  };
}) {
  return (
    <section className="page-hero">
      {image && (
        <div className="page-hero-media">
          <Image
            src={image}
            alt={`${title} temple and its Himalayan setting`}
            fill
            priority
            sizes="100vw"
          />
          <div className="page-hero-shade" />
        </div>
      )}
      <div className="shell page-hero-content">
        <span className="eyebrow eyebrow-light">{eyebrow}</span>
        <h1>{title}</h1>
        <p>{description}</p>
      </div>
      {photoCredit && (
        <div className="photo-attribution">
          <a href={photoCredit.sourceUrl} target="_blank" rel="noreferrer">Photo: {photoCredit.author}</a>
          <span> · </span>
          <a href={photoCredit.licenseUrl} target="_blank" rel="noreferrer">{photoCredit.license}</a>
          <span> · cropped for display</span>
        </div>
      )}
    </section>
  );
}
