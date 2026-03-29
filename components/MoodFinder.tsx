"use client";

import { useState } from "react";
import { ShoppingBag, RotateCcw } from "lucide-react";

type Mood = "comfort" | "light" | "spicy" | "malaysian";

interface Recommendation {
  dish: string;
  description: string;
  tag: string;
}

const recommendations: Record<Mood, Recommendation> = {
  comfort: {
    dish: "Battered Snapper & Chips",
    description:
      "Thick golden batter, flaky fresh snapper, a pile of hot chips. The classics exist for a reason. Cooked in pure rice bran oil so you can enjoy every bite without the guilt.",
    tag: "Fish & Chips",
  },
  light: {
    dish: "Pad Thai",
    description:
      "Rice noodles, bean sprouts, spring onion and a tamarind-based sauce that keeps things bright and balanced. Lighter than you expect, more flavour than you thought possible.",
    tag: "Noodles",
  },
  spicy: {
    dish: "Laksa Noodle Soup",
    description:
      "Rich coconut broth with a hit of chilli, rice noodles, and enough warmth to remind you this kitchen has real Malaysian roots. Not for the faint-hearted, very much for the hungry.",
    tag: "Noodles",
  },
  malaysian: {
    dish: "Malaysian Beef Rendang",
    description:
      "Slow-cooked beef in a deep, aromatic rendang sauce with lemongrass, galangal and coconut. Served on rice. Ask about the daily Malaysian specials too - Nasi Lemak, Char Kway Teow, Roti Canai.",
    tag: "Curry on Rice",
  },
};

const moods = [
  { key: "comfort" as Mood, emoji: "🍟", label: "Comfort Food" },
  { key: "light" as Mood, emoji: "🥢", label: "Light and Fresh" },
  { key: "spicy" as Mood, emoji: "🌶", label: "Something Spicy" },
  { key: "malaysian" as Mood, emoji: "🥘", label: "Malaysian Favourites" },
];

export default function MoodFinder() {
  const [selected, setSelected] = useState<Mood | null>(null);

  const rec = selected ? recommendations[selected] : null;

  return (
    <div className="ft-mood">
      <h2 className="ft-mood__title">What Are You In The Mood For?</h2>
      <p className="ft-mood__subtitle">
        Pick a vibe and we will point you at something good.
      </p>

      <div className="ft-mood__options">
        {moods.map((mood) => (
          <button
            key={mood.key}
            className={`ft-mood__option ${selected === mood.key ? "ft-mood__option--selected" : ""}`}
            onClick={() => setSelected(mood.key)}
            aria-pressed={selected === mood.key}
          >
            <div className="ft-mood__option-emoji">{mood.emoji}</div>
            <div className="ft-mood__option-label">{mood.label}</div>
          </button>
        ))}
      </div>

      {rec && (
        <div className="ft-mood__result">
          <div>
            <p className="ft-mood__result-label">{rec.tag}</p>
            <h3 className="ft-mood__result-dish">{rec.dish}</h3>
            <p className="ft-mood__result-desc">{rec.description}</p>
          </div>
          <div>
            <a
              href="https://fishtowntakeaways.booknorder.co.nz"
              target="_blank"
              rel="noopener noreferrer"
              className="ft-btn-accent"
            >
              <ShoppingBag size={15} />
              Order Now
            </a>
          </div>
        </div>
      )}

      {selected && (
        <button
          className="ft-mood__back"
          onClick={() => setSelected(null)}
          aria-label="Clear selection and start over"
        >
          <RotateCcw size={13} className="inline va-middle mr-4" />
          Start over
        </button>
      )}
    </div>
  );
}
