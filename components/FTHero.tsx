"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ShoppingBag, UtensilsCrossed } from "lucide-react";

export default function FTHero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const eyebrowRef = useRef<HTMLParagraphElement>(null);
  const line1Ref = useRef<HTMLSpanElement>(null);
  const line2Ref = useRef<HTMLSpanElement>(null);
  const subRef = useRef<HTMLParagraphElement>(null);
  const ctasRef = useRef<HTMLDivElement>(null);
  const badgeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let ctx: { revert: () => void } | null = null;

    async function initGsap() {
      const gsap = (await import("gsap")).default;

      ctx = gsap.context(() => {
        const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

        if (prefersReduced) {
          gsap.set([eyebrowRef.current, line1Ref.current, line2Ref.current, subRef.current, ctasRef.current, badgeRef.current], {
            opacity: 1,
            y: 0,
          });
          return;
        }

        gsap.set(eyebrowRef.current, { opacity: 0, y: 16 });
        gsap.set(line1Ref.current, { opacity: 0, y: 60 });
        gsap.set(line2Ref.current, { opacity: 0, y: 60 });
        gsap.set(subRef.current, { opacity: 0, y: 24 });
        gsap.set(ctasRef.current, { opacity: 0, y: 20 });
        gsap.set(badgeRef.current, { opacity: 0, y: 20 });

        tl.to(eyebrowRef.current, { opacity: 1, y: 0, duration: 0.6 })
          .to(line1Ref.current, { opacity: 1, y: 0, duration: 0.7 }, "-=0.3")
          .to(line2Ref.current, { opacity: 1, y: 0, duration: 0.7 }, "-=0.5")
          .to(subRef.current, { opacity: 1, y: 0, duration: 0.6 }, "-=0.3")
          .to(ctasRef.current, { opacity: 1, y: 0, duration: 0.6 }, "-=0.3")
          .to(badgeRef.current, { opacity: 1, y: 0, duration: 0.5 }, "-=0.2");
      }, containerRef);
    }

    initGsap();

    return () => {
      if (ctx) ctx.revert();
    };
  }, []);

  return (
    <section className="ft-hero" ref={containerRef}>
      <div className="ft-hero__bg">
        <Image
          src="https://images.unsplash.com/photo-1611599538311-3f84e67cde2e?w=1800&q=85&fit=crop"
          alt="Fresh fish and chips"
          fill
          className="ft-category-card__img"
          priority
          unoptimized
        />
      </div>
      <div className="ft-hero__overlay" />

      <div className="container ft-hero__content">
        <p className="ft-hero__eyebrow" ref={eyebrowRef}>
          392 Ferguson Street, Palmerston North
        </p>

        <h1 className="ft-hero__heading">
          <span className="ft-hero__heading-line" ref={line1Ref}>Fresh Every Day.</span>
          <span className="ft-hero__heading-line" ref={line2Ref}>Made Right Here.</span>
        </h1>

        <p className="ft-hero__sub" ref={subRef}>
          Fish, chips, noodles, curries and Malaysian specials. Cooked in 100% pure rice bran oil.
          Pick up or order online.
        </p>

        <div className="ft-hero__ctas" ref={ctasRef}>
          <a
            href="https://fishtowntakeaways.booknorder.co.nz"
            target="_blank"
            rel="noopener noreferrer"
            className="ft-btn-accent"
          >
            <ShoppingBag size={16} />
            Order Online
          </a>
          <Link href="/menu" className="ft-btn-ghost-light">
            <UtensilsCrossed size={16} />
            See Our Menu
          </Link>
        </div>

        <div className="ft-hero__hours-badge" ref={badgeRef}>
          <div className="ft-hero__hours-badge-dot" />
          <div>
            <p className="ft-hero__hours-title">Opening Hours</p>
            <div className="ft-hero__hours-grid">
              <span className="ft-hero__hours-day">Mon-Thu</span>
              <span className="ft-hero__hours-time">11am-2pm, 4pm-8:30pm</span>
              <span className="ft-hero__hours-day">Friday</span>
              <span className="ft-hero__hours-time">11am-2pm, 4pm-9pm</span>
              <span className="ft-hero__hours-day">Saturday</span>
              <span className="ft-hero__hours-time">11am-8:30pm</span>
              <span className="ft-hero__hours-day">Sunday</span>
              <span className="ft-hero__hours-time">12pm-8:30pm</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
