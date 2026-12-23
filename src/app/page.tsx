import Link from "next/link";
import Image from "next/image";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  Compass,
  HeartHandshake,
  MapPinned,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { SectionTitle } from "@/components/section-title";
import { business, dhams, packages } from "@/lib/site";

const planningSteps = [
  ["01", "Tell us what you have in mind", "Share your preferred dates, group size and the kind of journey you are considering."],
  ["02", "Review the details together", "We’ll discuss the route and options. Dates, inclusions and availability are confirmed directly."],
  ["03", "Travel with a clear plan", "Receive your agreed trip details before you set out. A submitted enquiry is not a confirmed booking."],
];

const questions = [
  ["When should I plan the Chardham Yatra?", "Travel conditions vary by season and route. Check the latest official opening announcements, weather and road advisories before choosing dates."],
  ["Can I enquire about a road or helicopter journey?", "Yes. Send an enquiry with your preferred dates and group details. Helicopter services and any inventory are subject to provider confirmation."],
  ["Does submitting the form confirm a booking?", "No. Submitting an enquiry only starts a conversation. Your booking is confirmed only after the itinerary, availability and payment terms are agreed in writing."],
];

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        <section className="home-hero">
          <div className="hero-image" role="img" aria-label="Mountain peaks in the Himalaya at sunrise" />
          <div className="hero-shade" />
          <div className="shell hero-content">
            <div className="hero-kicker"><span /> PILGRIMAGE, PLANNED WITH CARE</div>
            <h1>Begin your divine journey<br /><em>with a little more ease.</em></h1>
            <p>Thoughtful travel planning for your Chardham Yatra—built around your group, your pace and the latest travel guidance.</p>
            <div className="hero-actions">
              <Link className="button button-saffron" href="/contact">Plan your yatra <ArrowUpRight size={17} /></Link>
              <Link className="button button-ghost" href="/dhams">Explore the four dhams <ArrowRight size={17} /></Link>
            </div>
            <a className="hero-scroll" href="#journey-options"><ArrowDown size={14} /> SCROLL TO EXPLORE</a>
          </div>
          <div className="hero-note"><span className="note-line" /> A PART OF VACATIONHOLIDAYS</div>
        </section>

        <section className="intro-section section-pad">
          <div className="shell intro-grid">
            <div className="intro-marker"><span>THE HIMALAYAN<br />PILGRIMAGE</span><strong>01 <i>/ 04</i></strong></div>
            <div className="intro-copy">
              <span className="eyebrow">A journey that deserves care</span>
              <h2>Make room for the moments<br />that matter along the way.</h2>
              <p>The Chardham Yatra takes you through a remarkable Himalayan landscape. We help you explore travel options and organise the details, with clear communication at every step.</p>
              <Link href="/about-us" className="text-link">Get to know us <ArrowUpRight size={16} /></Link>
            </div>
            <div className="intro-seal"><span>YATRA</span><strong>यात्रा</strong><small>WITH CARE</small></div>
          </div>
        </section>

        <section className="options-section section-pad" id="journey-options">
          <div className="shell">
            <div className="section-heading-row">
              <SectionTitle eyebrow="Find your way" title="Two ways to begin">
                Every journey is different. Explore the broad options, then talk with our team about what suits your plans.
              </SectionTitle>
              <span className="section-index">01 — 02</span>
            </div>
            <div className="option-grid">
              {packages.map((item, index) => (
                <Link className="option-card" href={item.href} key={item.href}>
                  <div className="option-photo" style={{ backgroundImage: `url("${item.image}")` }}>
                    <span className="option-number">0{index + 1}</span>
                    <span className="option-arrow"><ArrowUpRight size={20} /></span>
                  </div>
                  <div className="option-copy">
                    <span className="eyebrow">{item.tag}</span>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                    <span className="text-link">Explore this option <ArrowRight size={15} /></span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="dhams-section section-pad">
          <div className="shell">
            <div className="section-heading-row">
              <SectionTitle eyebrow="Four sacred destinations" title="A path through the Garhwal Himalaya">
                Discover the four dhams and read practical visitor information before planning your route.
              </SectionTitle>
              <Link className="text-link desktop-link" href="/dhams">View all dhams <ArrowUpRight size={16} /></Link>
            </div>
            <div className="dham-grid">
              {dhams.map((dham, index) => (
                <article className="dham-card" key={dham.slug}>
                  <Link className="dham-image" href={`/dhams/${dham.slug}`} aria-label={`Explore ${dham.name}`}>
                    <Image
                      src={dham.image}
                      alt={`${dham.name} temple and its Himalayan setting`}
                      fill
                      sizes="(max-width: 560px) 50vw, (max-width: 820px) 45vw, 25vw"
                    />
                    <span>0{index + 1}</span>
                  </Link>
                  <div className="dham-card-copy">
                    <span>{dham.location}</span>
                    <h3><Link href={`/dhams/${dham.slug}`}>{dham.name}</Link></h3>
                    <Link className="dham-card-open" href={`/dhams/${dham.slug}`} aria-label={`Explore ${dham.name}`}>
                      <ArrowUpRight size={18} aria-hidden="true" />
                    </Link>
                    <p className="photo-credit">
                      Photo: <a href={dham.photoCredit.sourceUrl} target="_blank" rel="noreferrer">{dham.photoCredit.author}</a>
                      {" · "}<a href={dham.photoCredit.licenseUrl} target="_blank" rel="noreferrer">{dham.photoCredit.license}</a>
                      {" · cropped for display"}
                    </p>
                  </div>
                </article>
              ))}
            </div>
            <Link className="text-link mobile-link" href="/dhams">View all dhams <ArrowUpRight size={16} /></Link>
          </div>
        </section>

        <section className="promise-section section-pad">
          <div className="shell promise-layout">
            <div className="promise-heading">
              <span className="eyebrow eyebrow-light">Our approach</span>
              <h2>Good planning.<br /><em>Honest answers.</em></h2>
              <p>We believe a better journey starts with clear expectations—not big promises.</p>
              <Link className="button button-outline-light" href="/contact">Talk to our team <ArrowUpRight size={16} /></Link>
            </div>
            <div className="promise-list">
              <div><Compass /><span><strong>Options, clearly explained</strong><small>Understand road and helicopter enquiry options before deciding.</small></span></div>
              <div><HeartHandshake /><span><strong>Planning around your group</strong><small>Share your preferences and questions with our travel team.</small></span></div>
              <div><ShieldCheck /><span><strong>Practical travel reminders</strong><small>We encourage travellers to verify current official guidance before departure.</small></span></div>
              <div><BadgeCheck /><span><strong>No assumed confirmations</strong><small>Availability, itinerary and terms are confirmed directly—not implied by a form.</small></span></div>
            </div>
          </div>
        </section>

        <section className="planning-section section-pad">
          <div className="shell">
            <SectionTitle eyebrow="From first question to travel day" title="A simple way to get started" centered>
              Start with a conversation. We’ll help you understand the next steps before anything is confirmed.
            </SectionTitle>
            <div className="steps-grid">
              {planningSteps.map(([number, title, text]) => (
                <article className="step-card" key={number}>
                  <span>{number}</span><div className="step-rule" /><h3>{title}</h3><p>{text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="travel-note-section">
          <div className="shell travel-note">
            <div className="travel-note-icon"><Sparkles size={21} /></div>
            <div><span className="eyebrow">A note before you travel</span><h2>Himalayan conditions can change quickly.</h2><p>Opening dates, registration requirements, routes, weather and services may change. Always confirm current official information before travelling.</p></div>
            <Link className="text-link" href="/travel-guide">Read the travel guide <ArrowUpRight size={16} /></Link>
          </div>
        </section>

        <section className="faq-section section-pad">
          <div className="shell faq-layout">
            <div>
              <SectionTitle eyebrow="Questions, answered" title="Before you plan">
                A few helpful details to make your first conversation easier.
              </SectionTitle>
              <Link className="text-link" href="/contact">Ask us a question <ArrowUpRight size={16} /></Link>
            </div>
            <div className="faq-list">
              {questions.map(([question, answer]) => (
                <details key={question}>
                  <summary>{question}<span>+</span></summary>
                  <p>{answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="contact-cta">
          <div className="shell contact-cta-inner">
            <div><span className="eyebrow eyebrow-light">Your journey starts here</span><h2>Let’s talk about your<br /><em>Chardham plans.</em></h2></div>
            <div className="cta-actions">
              <Link className="button button-saffron" href="/contact">Send an enquiry <ArrowUpRight size={17} /></Link>
              <a className="cta-phone" href={business.phoneHref}>Prefer to call? <strong>{business.phone}</strong></a>
            </div>
            <MapPinned className="cta-watermark" size={188} aria-hidden="true" />
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
