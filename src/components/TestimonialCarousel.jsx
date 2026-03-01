import { useState, useRef, useEffect, useCallback } from "react";

// ── Dummy image imports – replace filenames with your actual assets ──
import photo1 from "../assets/practitioner1.webp";
import photo2 from "../assets/practitioner2.png";
import photo3 from "../assets/practitioner3.png";

// ── Card data ────────────────────────────────────────────────────────
const CARDS = [
  {
    type: "photo",
    image: photo1,
    name: "Dr. Lisa Hardebeck, PHD",
    quote:
      "SimplePractice has transformed how I manage my practice. The documentation tools alone save me hours every week.",
  },
  {
    type: "stat",
    color: "bg-[#7ed6a0]",
    logo: true,
    headline: "Voted #1\nEHR Software\nof 2025*",
    footnote: "*Based on TechRadar review as of October, 2025",
  },
  {
    type: "photo",
    image: photo2,
    name: "Dr. Donna Oriowo, LCSW",
    quote:
      "As a therapist, having a HIPAA-compliant platform I trust completely gives me peace of mind and lets me focus on my clients.",
  },
  {
    type: "stat",
    color: "bg-[#a8e6f0]",
    logo: true,
    headline: "Documentation can save you over $25,000 a year*",
    footnote:
      "*Based on a survey of 906 SimplePractice practitioners conducted in October, 2025",
  },
  {
    type: "photo",
    image: photo3,
    name: "Dr. Reina Olivera, OT",
    quote:
      "SimplePractice's integrated telehealth allowed me to teach a client to ride a bike—even though I wasn't in person with them.",
  },
  {
    type: "stat",
    color: "bg-[#f4a0a0]",
    logo: true,
    headline: "Over 88% of practitioners see fewer no-shows*",
    footnote:
      "*Based on a survey of 906 SimplePractice practitioners conducted in October, 2025",
  },
];

const VISIBLE = 3;
const GAP = 20; // px — keep in sync with the inline gap style

// ── Sub-components ───────────────────────────────────────────────────

function PhotoCard({ card }) {
  return (
    <div className="relative w-full h-full overflow-hidden rounded-3xl group cursor-pointer flex-shrink-0">
      {/* Background image */}
      <img
        src={card.image}
        alt={card.name}
        className="w-full h-full object-cover transition-transform duration-500 ease-in-out group-hover:scale-105"
      />

      {/* Default gradient + name */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/55 to-transparent transition-opacity duration-400 group-hover:opacity-0" />
      <p className="absolute bottom-5 left-6 text-[11px] font-bold tracking-[0.14em] uppercase text-white z-10 transition-opacity duration-300 group-hover:opacity-0">
        {card.name}
      </p>

      {/* Hover overlay */}
      <div className="absolute inset-0 z-20 flex flex-col justify-end p-8 bg-[#f5b932]/93 backdrop-blur-sm opacity-0 translate-y-3 transition-all duration-400 group-hover:opacity-100 group-hover:translate-y-0">
        <span className="font-serif text-6xl leading-none text-black/15 mb-1 select-none">
          &ldquo;
        </span>
        <blockquote className="font-serif text-[17px] leading-[1.5] text-[#1a1a2e] italic mb-4">
          {card.quote}
        </blockquote>
        <span className="text-[11px] font-bold tracking-[0.13em] uppercase text-[#1a1a2e]/70">
          {card.name}
        </span>
        <button className="mt-5 w-fit px-5 py-2.5 border-2 border-[#1a1a2e] rounded-full text-[13px] font-semibold text-[#1a1a2e] hover:bg-[#1a1a2e] hover:text-[#f5b932] transition-colors duration-200">
          Keep reading
        </button>
      </div>
    </div>
  );
}

function StatCard({ card }) {
  return (
    <div
      className={`${card.color} w-full h-full rounded-3xl flex flex-col justify-between p-9 flex-shrink-0`}
    >
      {card.logo && (
        <span className="text-[14px] text-[#1a1a2e]/55 font-medium">
          SimplePractice
        </span>
      )}
      <p className="font-serif text-[#1a1a2e] text-3xl leading-[1.2] whitespace-pre-line flex-1 flex items-center py-5">
        {card.headline}
      </p>
      <p className="text-[12px] text-[#1a1a2e]/65 leading-relaxed">
        {card.footnote}
      </p>
    </div>
  );
}

// ── Main Carousel ────────────────────────────────────────────────────

export default function TestimonialCarousel() {
  const total = CARDS.length;

  // Clone array for infinite loop: [...last VISIBLE, ...original, ...first VISIBLE]
  const allCards = [
    ...CARDS.slice(-VISIBLE),
    ...CARDS,
    ...CARDS.slice(0, VISIBLE),
  ];

  // Start pointing at the first real card (after prepended clones)
  const [position, setPosition] = useState(VISIBLE);
  const [animated, setAnimated] = useState(true);
  const [isMoving, setIsMoving] = useState(false);

  // Track dot active state separately (maps to 0–5)
  const realIndex = ((position - VISIBLE) % total + total) % total;

  const trackRef = useRef(null);
  const cardWidthRef = useRef(0);

  // Measure card width
  const measureCard = useCallback(() => {
    if (!trackRef.current) return;
    const track = trackRef.current;
    const firstCard = track.children[0];
    if (firstCard) cardWidthRef.current = firstCard.getBoundingClientRect().width;
  }, []);

  useEffect(() => {
    measureCard();
    window.addEventListener("resize", measureCard);
    return () => window.removeEventListener("resize", measureCard);
  }, [measureCard]);

  // Compute translateX
  const getTranslate = (pos) => {
    const cw = cardWidthRef.current || 0;
    return -(pos * (cw + GAP));
  };

  const move = (dir) => {
    if (isMoving) return;
    setIsMoving(true);
    setAnimated(true);
    setPosition((p) => p + dir);
  };

  // After transition ends, silently jump if on a clone
  const handleTransitionEnd = () => {
    setPosition((pos) => {
      let next = pos;
      if (pos <= VISIBLE - 1) {
        next = total + pos;
      } else if (pos >= total + VISIBLE) {
        next = pos - total;
      }
      if (next !== pos) {
        setAnimated(false);
        setTimeout(() => setIsMoving(false), 0);
        return next;
      }
      setIsMoving(false);
      return pos;
    });
  };

  // Re-enable animation after silent jump
  useEffect(() => {
    if (!animated) {
      const id = requestAnimationFrame(() => setAnimated(true));
      return () => cancelAnimationFrame(id);
    }
  }, [animated]);

  const translateX = getTranslate(position);

  return (
    <section className="w-full bg-[white] py-20 px-5 flex flex-col items-center">{/**bg-[#f8f7f3] */}
      {/* Heading */}
      <p className="text-xs font-semibold tracking-[0.12em] uppercase text-gray-400 mb-3">
        Trusted by practitioners
      </p>
      <h2 className="font-serif text-4xl text-[#1a1a2e] text-center leading-tight mb-14 max-w-md">
        Why thousands choose SimplePractice
      </h2>

      {/* Track wrapper */}
      <div className="w-full max-w-6xl overflow-hidden">
        <div
          ref={trackRef}
          className="flex"
          style={{
            gap: `${GAP}px`,
            transform: `translateX(${translateX}px)`,
            transition: animated ? "transform 0.55s cubic-bezier(0.65,0,0.35,1)" : "none",
          }}
          onTransitionEnd={handleTransitionEnd}
        >
          {allCards.map((card, i) => (
            <div
              key={i}
              style={{ flex: `0 0 calc((100% - ${GAP * (VISIBLE - 1)}px) / ${VISIBLE})` }}
              className="h-[540px]"
            >
              {card.type === "photo" ? (
                <PhotoCard card={card} />
              ) : (
                <StatCard card={card} />
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Controls */}
      <div className="flex items-center gap-3 mt-10">
        <button
          onClick={() => move(-1)}
          aria-label="Previous"
          className="w-13 h-13 w-[52px] h-[52px] rounded-full bg-[#f5b932] flex items-center justify-center shadow-lg shadow-yellow-300/30 hover:bg-[#e0a820] active:scale-95 transition-all duration-150"
        >
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
            <path d="M11 14L6 9L11 4" stroke="#1a1a2e" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>

        <button
          onClick={() => move(1)}
          aria-label="Next"
          className="w-[52px] h-[52px] rounded-full bg-[#f5b932] flex items-center justify-center shadow-lg shadow-yellow-300/30 hover:bg-[#e0a820] active:scale-95 transition-all duration-150"
        >
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
            <path d="M7 4L12 9L7 14" stroke="#1a1a2e" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </div>

      {/* Dots */}
      <div className="flex gap-2 mt-5">
        {CARDS.map((_, i) => (
          <div
            key={i}
            className={`rounded-full transition-all duration-300 ${
              i === realIndex
                ? "w-5 h-2.5 bg-[#f5b932]"
                : "w-2.5 h-2.5 bg-gray-300"
            }`}
          />
        ))}
      </div>
    </section>
  );
}