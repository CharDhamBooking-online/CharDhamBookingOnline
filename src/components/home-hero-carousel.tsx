"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
} from "lucide-react";
import { homeHeroSlides } from "@/lib/site";

export function HomeHeroCarousel() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(true);
  const currentSlide = homeHeroSlides[activeSlide];

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => setPrefersReducedMotion(preference.matches);

    updatePreference();
    preference.addEventListener("change", updatePreference);
    return () => preference.removeEventListener("change", updatePreference);
  }, []);

  useEffect(() => {
    if (isPaused || isHovered || prefersReducedMotion) return;

    const timer = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % homeHeroSlides.length);
    }, 6000);

    return () => window.clearInterval(timer);
  }, [isHovered, isPaused, prefersReducedMotion]);

  function selectSlide(index: number) {
    setActiveSlide((index + homeHeroSlides.length) % homeHeroSlides.length);
  }

  return (
    <section
      className="home-hero"
      aria-label="Featured Uttarakhand journeys"
      onFocusCapture={() => setIsPaused(true)}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="hero-slides">
        {homeHeroSlides.map((slide, index) => (
          <div
            aria-hidden={index !== activeSlide}
            className={`hero-slide${index === activeSlide ? " is-active" : ""}`}
            key={slide.image}
          >
            <Image
              src={slide.image}
              alt={slide.imageAlt}
              fill
              sizes="100vw"
              preload={index === 0}
              className="hero-slide-image"
            />
          </div>
        ))}
      </div>
      <div className="hero-shade" />

      <div className="shell hero-content" key={activeSlide} aria-live="off">
        <div className="hero-kicker"><span /> {currentSlide.kicker}</div>
        <h1>{currentSlide.title}<br /><em>{currentSlide.emphasizedTitle}</em></h1>
        <p>{currentSlide.description}</p>
        <div className="hero-actions">
          <Link className="button button-saffron" href="/contact">Plan your yatra <ArrowUpRight size={17} /></Link>
          <Link className="button button-ghost" href="/dhams">Explore the four dhams <ArrowRight size={17} /></Link>
        </div>
        <a className="hero-scroll" href="#journey-options"><ArrowDown size={14} /> SCROLL TO EXPLORE</a>
      </div>

      <div className="hero-carousel-nav shell" role="group" aria-label="Homepage photo carousel">
        <span className="hero-counter" aria-label={`Slide ${activeSlide + 1} of ${homeHeroSlides.length}`}>
          <strong>{String(activeSlide + 1).padStart(2, "0")}</strong>
          <i>/</i>
          {String(homeHeroSlides.length).padStart(2, "0")}
        </span>
        <div className="hero-slide-dots">
          {homeHeroSlides.map((slide, index) => (
            <button
              aria-label={`Show slide ${index + 1}: ${slide.title} ${slide.emphasizedTitle}`}
              aria-pressed={index === activeSlide}
              className={`hero-slide-dot${index === activeSlide ? " is-active" : ""}`}
              key={slide.image}
              onClick={() => selectSlide(index)}
              type="button"
            />
          ))}
        </div>
        <div className="hero-carousel-buttons">
          <button aria-label="Previous photo" onClick={() => selectSlide(activeSlide - 1)} type="button">
            <ChevronLeft size={18} />
          </button>
          <button aria-label="Next photo" onClick={() => selectSlide(activeSlide + 1)} type="button">
            <ChevronRight size={18} />
          </button>
          {!prefersReducedMotion && (
            <button
              aria-label={isPaused ? "Resume automatic photos" : "Pause automatic photos"}
              aria-pressed={isPaused}
              onClick={() => setIsPaused((paused) => !paused)}
              type="button"
            >
              {isPaused ? <Play size={15} /> : <Pause size={15} />}
            </button>
          )}
        </div>
      </div>

      <div className="hero-attribution">
        <span>Photo: </span>
        <a href={currentSlide.photoCredit.sourceUrl} rel="noreferrer" target="_blank">
          {currentSlide.photoCredit.author}
        </a>
        {currentSlide.photoCredit.license && currentSlide.photoCredit.licenseUrl && (
          <>
            {" · "}
            <a href={currentSlide.photoCredit.licenseUrl} rel="noreferrer" target="_blank">
              {currentSlide.photoCredit.license}
            </a>
          </>
        )}
      </div>
      <div className="hero-note"><span className="note-line" /> A PART OF VACATIONHOLIDAYS</div>
    </section>
  );
}
