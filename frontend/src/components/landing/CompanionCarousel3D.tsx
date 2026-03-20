"use client";

import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import type { Character } from "@/lib/characters";
import { setStoredCharacter } from "@/lib/api";

const CARD_W = 220;
const CARD_H = 310;
const RUN_DURATION_S = 14;

interface CompanionCarousel3DProps {
  characters: Character[];
  /** Shown under the carousel */
  label: string;
  reverse?: boolean;
}

export function CompanionCarousel3D({ characters, label, reverse = false }: CompanionCarousel3DProps) {
  if (characters.length === 0) return null;

  return (
    <div className="char-carousel-block">
      <p className="mb-4 text-sm font-semibold uppercase tracking-wider text-white/70">{label}</p>
      <div
        className="char-slider mx-auto w-full max-w-[min(980px,100%)]"
        style={
          {
            "--char-width": `${CARD_W}px`,
            "--char-height": `${CARD_H}px`,
            "--char-quantity": characters.length,
            "--char-duration": `${RUN_DURATION_S}s`,
          } as CSSProperties
        }
        data-reverse={reverse ? "true" : "false"}
      >
        <div
          className="char-slider-list"
          style={{ minWidth: `calc(var(--char-width) * ${characters.length})` }}
        >
          {characters.map((c, i) => {
            const position = i + 1;
            return (
            <Link
              key={c.id}
              href={`/chat?c=${c.id}`}
              title={c.tagline}
              onClick={() =>
                setStoredCharacter({ id: c.id, name: c.name, gender: c.gender, image: c.image })
              }
              className="char-slider-item group"
              style={
                {
                  "--char-position": position,
                } as CSSProperties
              }
            >
              <div
                className={`char-slider-card char-hover-card relative h-full w-full overflow-hidden rounded-2xl border border-primary/45 bg-surface shadow-md shadow-primary/25 ring-1 ring-white/10 transition-transform duration-200 group-hover:scale-[1.03] ${
                  c.gender === "male" ? "char-hover-card--male" : "char-hover-card--female"
                }`}
                data-hover={c.name}
              >
                <Image src={c.image} alt={c.name} fill className="object-cover" sizes="220px" />
                <div className="char-slider-card__veil" />
                <p className="char-slider-card__label">{c.name}</p>
              </div>
            </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
