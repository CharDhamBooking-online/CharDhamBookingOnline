import type { Metadata } from "next";
import Link from "next/link";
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
                  <div className="listing-card-image" role="img" aria-label={`${dham.name} Himalayan landscape`} style={{ backgroundImage: `url("${dham.image}")` }} />
                  <div className="listing-card-body">
                    <span className="eyebrow">{dham.location}</span>
                    <h2>{dham.name}</h2>
                    <p>{dham.description}</p>
                    <Link className="text-link" href={`/dhams/${dham.slug}`}>Explore {dham.name} <ArrowUpRight size={16} /></Link>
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
