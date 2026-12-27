import Image from "next/image";
import { dhams } from "@/lib/site";

export function YatraBanner({
  title,
  modeLabel,
  dhamSlugs = dhams.map(({ slug }) => slug),
}: {
  title: string;
  modeLabel: string;
  dhamSlugs?: readonly string[];
}) {
  const images = dhamSlugs
    .map((slug) => dhams.find((dham) => dham.slug === slug))
    .filter((dham): dham is (typeof dhams)[number] => Boolean(dham));

  return (
    <section className={`yatra-banner shell yatra-banner-count-${images.length}`}>
      <div className="yatra-banner-photos" aria-hidden="true">
        {images.map((dham, index) => (
          <div className="yatra-banner-photo" key={dham.slug}>
            <Image
              src={dham.image}
              alt=""
              fill
              priority={index === 0}
              sizes="(max-width: 640px) 50vw, 25vw"
            />
          </div>
        ))}
      </div>
      <div className="yatra-banner-shade" />
      <div className="yatra-banner-copy">
        <span>{modeLabel}</span>
        <h1>{title}</h1>
      </div>
    </section>
  );
}
