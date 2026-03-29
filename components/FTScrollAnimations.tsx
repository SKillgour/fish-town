"use client";

import { useEffect } from "react";

export default function FTScrollAnimations() {
  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    let ctx: { revert: () => void } | null = null;

    async function init() {
      const gsap = (await import("gsap")).default;
      const { ScrollTrigger } = await import("gsap/ScrollTrigger");
      gsap.registerPlugin(ScrollTrigger);

      ctx = gsap.context(() => {
        // Reveal elements: fade + slide up
        const revealEls = document.querySelectorAll<HTMLElement>(".ft-reveal");
        revealEls.forEach((el) => {
          gsap.fromTo(
            el,
            { opacity: 0, y: 40 },
            {
              opacity: 1,
              y: 0,
              duration: 0.75,
              ease: "power3.out",
              scrollTrigger: {
                trigger: el,
                start: "top 88%",
                once: true,
              },
            }
          );
        });

        // Stagger items: category cards and menu items
        const staggerGroups = document.querySelectorAll<HTMLElement>(".ft-stagger-group");
        staggerGroups.forEach((group) => {
          const items = group.querySelectorAll<HTMLElement>(".ft-stagger-item");
          if (items.length === 0) return;
          gsap.fromTo(
            items,
            { opacity: 0, y: 36 },
            {
              opacity: 1,
              y: 0,
              duration: 0.6,
              ease: "power3.out",
              stagger: 0.08,
              scrollTrigger: {
                trigger: group,
                start: "top 85%",
                once: true,
              },
            }
          );
        });

        // "Why Fishtown" features: slide in from left
        const whyFeatures = document.querySelectorAll<HTMLElement>(".ft-why__feature");
        whyFeatures.forEach((el, i) => {
          gsap.fromTo(
            el,
            { opacity: 0, x: -32 },
            {
              opacity: 1,
              x: 0,
              duration: 0.65,
              ease: "power3.out",
              delay: i * 0.1,
              scrollTrigger: {
                trigger: el,
                start: "top 88%",
                once: true,
              },
            }
          );
        });

        // Menu items: stagger fade in per section
        const menuSections = document.querySelectorAll<HTMLElement>(".ft-menu-items");
        menuSections.forEach((section) => {
          const items = section.querySelectorAll<HTMLElement>(".ft-menu-item");
          if (items.length === 0) return;
          gsap.fromTo(
            items,
            { opacity: 0, x: 20 },
            {
              opacity: 1,
              x: 0,
              duration: 0.45,
              ease: "power2.out",
              stagger: 0.05,
              scrollTrigger: {
                trigger: section,
                start: "top 85%",
                once: true,
              },
            }
          );
        });
      });
    }

    init();

    return () => {
      if (ctx) ctx.revert();
    };
  }, []);

  return null;
}
