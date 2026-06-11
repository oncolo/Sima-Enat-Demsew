"use client";
import { useEffect, useRef, useState } from "react";
import { ArrowDown } from "lucide-react";

const BG_IMAGES = [
  "https://images.unsplash.com/photo-1589994965851-a8f479c573a9?w=1800&q=80", // courtroom
  "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?w=1800&q=80", // law books
  "https://images.pexels.com/photos/4427622/pexels-photo-4427622.jpeg?auto=compress&cs=tinysrgb&w=1800", // Gavel
  "https://images.pexels.com/photos/5668774/pexels-photo-5668774.jpeg?auto=compress&cs=tinysrgb&w=1800", // Lawyer and client
];

const STATS = [
  { target: 7, suffix: "+", label: "Focus Areas" },
  { target: 100, suffix: "+", label: "Students Mentored" },
  { target: 5, suffix: "+", label: "Years in Education" },
  { target: 100, suffix: "%", label: "Committed to Justice" },
];

function useCounter(target: number, duration = 2000, start = false) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!start) return;
    let startTime: number | null = null;
    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * target));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [start, target, duration]);
  return count;
}

function StatItem({ target, suffix, label, start }: { target: number; suffix: string; label: string; start: boolean }) {
  const count = useCounter(target, 1800, start);
  return (
    <div>
      <div style={{
        fontFamily: "'Cormorant Garamond', serif",
        fontSize: "2.4rem",
        fontWeight: 300,
        color: "var(--gold-light)",
        lineHeight: 1,
      }}>
        {count}{suffix}
      </div>
      <div style={{
        fontSize: "0.72rem",
        letterSpacing: "0.14em",
        textTransform: "uppercase",
        color: "rgba(247,244,239,0.45)",
        marginTop: "0.3rem",
      }}>
        {label}
      </div>
    </div>
  );
}

export default function Hero() {
  const lineRef = useRef<HTMLDivElement>(null);
  const bg3dRef = useRef<HTMLDivElement>(null);
  const [bgIndex, setBgIndex] = useState(0);
  const [prevIndex, setPrevIndex] = useState<number | null>(null);
  const [countStart, setCountStart] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (!bg3dRef.current) return;
    const { clientX, clientY } = e;
    const { innerWidth, innerHeight } = window;
    const x = (clientX / innerWidth - 0.5) * 20; // Rotate Y
    const y = (clientY / innerHeight - 0.5) * -20; // Rotate X
    bg3dRef.current.style.transform = `rotateX(${y}deg) rotateY(${x}deg) scale(1.1)`;
  };

  // Slideshow
  useEffect(() => {
    const interval = setInterval(() => {
      setPrevIndex(bgIndex);
      setBgIndex((i) => (i + 1) % BG_IMAGES.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [bgIndex]);

  // Divider line
  useEffect(() => {
    const el = lineRef.current;
    if (!el) return;
    setTimeout(() => { el.style.width = "100%"; }, 600);
  }, []);

  // Start counters after delay
  useEffect(() => {
    const t = setTimeout(() => setCountStart(true), 900);
    return () => clearTimeout(t);
  }, []);

  return (
    <section
      onMouseMove={handleMouseMove}
      style={{
        minHeight: "100vh",
        background: "var(--deep)",
        display: "flex",
        flexDirection: "column",
        justifyContent: "flex-start",
        padding: "0 2rem",
        paddingTop: "72px",
        position: "relative",
        overflow: "hidden",
        perspective: "1200px",
      }}
    >
      {/* 3D Background Container */}
      <div
        ref={bg3dRef}
        style={{
          position: "absolute",
          inset: "-10%",
          transformStyle: "preserve-3d",
          zIndex: 0,
          pointerEvents: "none",
          transition: "transform 0.1s ease-out",
        }}
      >
        {/* Previous BG (fading out) */}
        {prevIndex !== null && (
          <div
            key={`prev-${prevIndex}`}
            style={{
              position: "absolute",
              inset: 0,
              backgroundImage: `url(${BG_IMAGES[prevIndex]})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
              opacity: 0,
              transition: "opacity 1.2s ease",
            }}
          />
        )}

        {/* Current BG (fading in) */}
        <div
          key={`bg-${bgIndex}`}
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage: `url(${BG_IMAGES[bgIndex]})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            opacity: 1,
            animation: "bgFadeIn 1.2s ease forwards",
          }}
        />

        {/* Dark overlay (Increased Shadow) */}
        <div style={{
          position: "absolute",
          inset: 0,
          background: "linear-gradient(to right, rgba(15,14,12,0.8) 40%, rgba(15,14,12,0.3) 100%)",
        }} />
      </div>

      {/* Gold radial glow */}
      <div style={{
        position: "absolute",
        inset: 0,
        background: "radial-gradient(ellipse 70% 60% at 80% 40%, rgba(196,163,90,0.07) 0%, transparent 70%)",
        pointerEvents: "none",
      }} />

      {/* Vertical gold rule */}
      <div className="vertical-rule" style={{
        position: "absolute",
        left: "calc(50% - 600px + 2rem)",
        top: 0,
        bottom: 0,
        width: 1,
        background: "linear-gradient(to bottom, transparent, rgba(196,163,90,0.4), transparent)",
      }} />

      {/* Slide indicators */}
      <div style={{
        position: "absolute",
        right: "2rem",
        top: "50%",
        transform: "translateY(-50%)",
        display: "flex",
        flexDirection: "column",
        gap: "0.6rem",
        zIndex: 2,
      }}>
        {BG_IMAGES.map((_, i) => (
          <button
            key={i}
            onClick={() => { setPrevIndex(bgIndex); setBgIndex(i); }}
            style={{
              width: i === bgIndex ? 2 : 2,
              height: i === bgIndex ? 32 : 16,
              background: i === bgIndex ? "var(--gold)" : "rgba(196,163,90,0.3)",
              border: "none",
              cursor: "pointer",
              transition: "height 0.4s ease, background 0.4s ease",
              padding: 0,
            }}
          />
        ))}
      </div>

      <div className="hero-content" style={{
        maxWidth: 1200,
        margin: "0 auto",
        width: "100%",
        position: "relative",
        zIndex: 1,
      }}>
        {/* Eyebrow */}
        <p style={{
          fontFamily: "'DM Sans', sans-serif",
          fontSize: "0.75rem",
          letterSpacing: "0.2em",
          textTransform: "uppercase",
          color: "var(--gold)",
          marginBottom: "2rem",
          opacity: 0,
          animation: "fadeUp 0.7s ease 0.2s forwards",
        }}>
          Legal Scholar · Mentor · Advocate
        </p>

        {/* Main Headline */}
        <h1 style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: "clamp(3.5rem, 9vw, 8rem)",
          fontWeight: 300,
          lineHeight: 1.0,
          color: "#ffffff",
          marginBottom: "1.5rem",
          opacity: 0,
          animation: "fadeUp 0.9s ease 0.35s forwards",
        }}>
          Justice through
          <br />
          <em style={{ fontStyle: "italic", color: "var(--gold-light)" }}>
            education.
          </em>
        </h1>

        {/* Animated divider */}
        <div
          ref={lineRef}
          style={{
            height: 1,
            width: 0,
            background: "linear-gradient(to right, var(--gold), transparent)",
            marginBottom: "2rem",
            transition: "width 1.2s cubic-bezier(0.4,0,0.2,1)",
            maxWidth: 480,
          }}
        />

        {/* Sub */}
        <p style={{
          color: "rgba(247,244,239,0.55)",
          fontSize: "clamp(1rem, 2vw, 1.15rem)",
          maxWidth: 480,
          lineHeight: 1.8,
          marginBottom: "3rem",
          opacity: 0,
          animation: "fadeUp 0.9s ease 0.55s forwards",
        }}>
          Sima Enat Demsew is a legal scholar, mentor, and women's rights advocate pursuing advanced legal studies in the United States — dedicated to justice, equality, and empowering the next generation.
        </p>

        {/* CTA Row */}
        <div style={{
          display: "flex",
          gap: "1rem",
          flexWrap: "wrap",
          opacity: 0,
          animation: "fadeUp 0.9s ease 0.7s forwards",
        }}>
          <a
            href="#contact"
            style={{
              background: "var(--gold)",
              color: "var(--deep)",
              padding: "0.9rem 2.2rem",
              textDecoration: "none",
              fontFamily: "'DM Sans', sans-serif",
              fontSize: "0.82rem",
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              fontWeight: 500,
              transition: "background 0.2s, transform 0.2s",
              display: "inline-block",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "#d4b36a";
              e.currentTarget.style.transform = "translateY(-2px)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "var(--gold)";
              e.currentTarget.style.transform = "translateY(0)";
            }}
          >
            Book a Consultation
          </a>
          <a
            href="#practice"
            style={{
              border: "1px solid rgba(196,163,90,0.5)",
              color: "var(--ivory)",
              padding: "0.9rem 2.2rem",
              textDecoration: "none",
              fontFamily: "'DM Sans', sans-serif",
              fontSize: "0.82rem",
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              fontWeight: 300,
              transition: "border-color 0.2s",
              display: "inline-block",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.borderColor = "var(--gold)")}
            onMouseLeave={(e) => (e.currentTarget.style.borderColor = "rgba(196,163,90,0.5)")}
          >
            Practice Areas
          </a>
        </div>

        {/* Stats row with animated counters */}
        <div className="stats-row" style={{
          opacity: 0,
          animation: "fadeUp 0.9s ease 0.85s forwards",
        }}>
          {STATS.map((s) => (
            <StatItem key={s.label} {...s} start={countStart} />
          ))}
        </div>
      </div>

      {/* Scroll hint */}
      <a
        href="#practice"
        style={{
          position: "absolute",
          bottom: "2.5rem",
          left: "50%",
          transform: "translateX(-50%)",
          color: "rgba(196,163,90,0.6)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "0.4rem",
          textDecoration: "none",
          animation: "bounce 2.5s ease-in-out infinite",
          zIndex: 2,
        }}
        aria-label="Scroll down"
      >
        <ArrowDown size={18} />
      </a>

      <style>{`
        .vertical-rule {
          display: block;
        }
        @media (max-width: 1200px) {
          .vertical-rule {
            display: none !important;
          }
        }
        .hero-content {
          padding-top: 5rem;
          padding-bottom: 4rem;
        }
        @media (max-width: 768px) {
          .hero-content {
            padding-top: 3rem;
            padding-bottom: 2.5rem;
          }
        }
        .stats-row {
          display: flex;
          gap: 3rem;
          margin-top: 5rem;
          flex-wrap: wrap;
        }
        @media (max-width: 640px) {
          .stats-row {
            display: grid;
            grid-template-columns: repeat(2, 1fr);
            gap: 1.5rem;
            margin-top: 3rem;
          }
        }
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(24px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes bounce {
          0%, 100% { transform: translateX(-50%) translateY(0); }
          50% { transform: translateX(-50%) translateY(8px); }
        }
        @keyframes bgFadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes bgZoom {
          from { background-size: 110%; }
          to   { background-size: 120%; }
        }
      `}</style>
    </section>
  );
}
