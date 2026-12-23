import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { PageHero } from "@/components/page-hero";
import { dhams } from "@/lib/site";

export const metadata: Metadata = {
  title: "Explore the Four Dhams",
  description: "Explore Yamunotri, Gangotri, Kedarnath and Badrinath, with practical travel information to help plan your Chardham Yatra.",
};

export default function DhamsPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <PageHero eyebrow="Four destinations, one journey" title="Explore the four dhams" description="Browse destination overviews and practical planning information. Always verify current official access and travel instructions." />
        <section className="content-section">
          <div className="shell">
            <div className="card-listing">
              {dhams.map((dham) => (
                <article className="listing-card" key={dham.slug}>
                  <Link className="listing-card-image" href={`/dhams/${dham.slug}`} aria-label={`Explore ${dham.name}`}>
                    <Image
                      src={dham.image}
                      alt={`${dham.name} temple and its Himalayan setting`}
                      fill
                      sizes="(max-width: 560px) 100vw, 50vw"
                    />
                  </Link>
                  <div className="listing-card-body">
                    <span className="eyebrow">{dham.location}</span>
                    <h2><Link href={`/dhams/${dham.slug}`}>{dham.name}</Link></h2>
                    <p>{dham.description}</p>
                    <Link className="text-link" href={`/dhams/${dham.slug}`}>Explore {dham.name} <ArrowUpRight size={16} /></Link>
                    <p className="photo-credit">
                      Photo: <a href={dham.photoCredit.sourceUrl} target="_blank" rel="noreferrer">{dham.photoCredit.author}</a>
                      {" · "}<a href={dham.photoCredit.licenseUrl} target="_blank" rel="noreferrer">{dham.photoCredit.license}</a>
                      {" · cropped for display"}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
