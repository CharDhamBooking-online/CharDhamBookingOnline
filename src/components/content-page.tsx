import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export type ContentSection = {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
  image?: {
    src: string;
    alt: string;
  };
  links?: {
    href: string;
    label: string;
  }[];
};

export function ContentPage({
  eyebrow,
  title,
  description,
  image,
  photoCredit,
  sections,
  notice,
  cta = true,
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
  sections: ContentSection[];
  notice?: string;
  cta?: boolean;
}) {
  return (
    <>
      <SiteHeader />
      <main>
        <PageHero eyebrow={eyebrow} title={title} description={description} image={image} photoCredit={photoCredit} />
        <section className="content-section">
          <div className="shell content-grid">
            <div className="content-main">
              {notice && <div className="notice-box">{notice}</div>}
              {sections.map((section) => (
                <section key={section.heading}>
                  <h2>{section.heading}</h2>
                  {section.image && (
                    <Image
                      className="content-section-image"
                      src={section.image.src}
                      alt={section.image.alt}
                      width={250}
                      height={250}
                    />
                  )}
                  {section.paragraphs?.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                  {section.bullets && (
                    <ul>{section.bullets.map((item) => <li key={item}>{item}</li>)}</ul>
                  )}
                  {section.links && (
                    <div className="content-section-links">
                      {section.links.map((link) => (
                        <a href={link.href} key={link.href}>{link.label}</a>
                      ))}
                    </div>
                  )}
                </section>
              ))}
              {cta && (
                <div className="page-cta">
                  <div><h2>Need help planning your journey?</h2><p>Share your travel preferences and questions with our team. An enquiry is not a confirmed booking.</p></div>
                  <Link className="button button-saffron" href="/contact#enquiry-form">Make an enquiry <ArrowUpRight size={16} /></Link>
                </div>
              )}
            </div>
            <aside className="content-aside">
              <span className="eyebrow">Plan with clarity</span>
              <h2>Talk through your options</h2>
              <p>Tell us your preferred dates and group details. We’ll discuss the next steps and any details that need confirmation.</p>
              <Link className="button button-saffron" href="/contact#enquiry-form">Contact our team <ArrowUpRight size={16} /></Link>
            </aside>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
