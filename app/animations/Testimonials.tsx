"use client";
import { useState } from "react";
import { useReveal } from "../components/useReveal";

const testimonials = [
  {
    quote: "The pursuit of justice begins with education, grows through integrity, and creates lasting change through service.",
    name: "Sima Enat Demsew",
    role: "Legal Scholar & Advocate",
    tag: "Mission",
    initials: "SE",
  },
  {
    quote: "Legal education is one of the most powerful tools for social transformation. I believe in increasing access to legal knowledge for students from all backgrounds.",
    name: "Sima Enat Demsew",
    role: "Mentor & Educator",
    tag: "Vision",
    initials: "SE",
  },
  {
    quote: "Women's rights are not a special interest — they are human rights. The legal profession has a unique responsibility to protect, advocate, and advance equality.",
    name: "Sima Enat Demsew",
    role: "Women's Rights Advocate",
    tag: "Advocacy",
    initials: "SE",
  },
  {
    quote: "Legal professionals have a unique responsibility to protect individual rights, uphold ethical standards, and contribute positively to their communities.",
    name: "Sima Enat Demsew",
    role: "Professional Philosophy",
    tag: "Values",
    initials: "SE",
  },
];

function TestimonialCard({ t, i, active, onClick }: {
  t: typeof testimonials[0]; i: number; active: boolean; onClick: () => void;
}) {
  const ref = useReveal(0.1);
  return (
    <div ref={ref} className="reveal" style={{ transitionDelay: `${i * 100}ms`, height: "100%" }}>
      <div
        onClick={onClick}
        style={{
          padding: "2rem",
          borderRadius: 2,
          background: active
            ? "linear-gradient(145deg, rgba(160,114,10,0.25) 0%, rgba(100,70,5,0.35) 100%)"
            : "linear-gradient(145deg, rgba(255,255,255,0.04) 0%, rgba(255,255,255,0.02) 100%)",
          border: `1px solid ${active ? "rgba(212,168,67,0.6)" : "rgba(255,255,255,0.08)"}`,
          cursor: "pointer",
          transition: "all 0.35s cubic-bezier(0.4,0,0.2,1)",
          position: "relative",
          overflow: "hidden",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          boxShadow: active
            ? "0 12px 40px rgba(160,114,10,0.25), inset 0 1px 0 rgba(255,255,255,0.1)"
            : "0 2px 12px rgba(0,0,0,0.2)",
        }}
      >
        {/* Shimmer on active */}
        {active && (
          <div style={{
            position: "absolute", inset: 0,
            background: "linear-gradient(105deg, transparent 40%, rgba(212,168,67,0.08) 50%, transparent 60%)",
            backgroundSize: "200% 100%",
            animation: "shimmer 2.5s infinite linear",
            pointerEvents: "none",
          }} />
        )}

        {/* Top accent line */}
        <div style={{
          position: "absolute", top: 0, left: 0, right: 0, height: 2,
          background: active
            ? "linear-gradient(to right, var(--gold), var(--gold-light))"
            : "transparent",
          transition: "background 0.4s",
        }} />

        {/* Quote mark */}
        <div style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: "3.5rem", lineHeight: 0.8,
          color: active ? "var(--gold)" : "rgba(255,255,255,0.12)",
          marginBottom: "1rem",
          transition: "color 0.3s",
        }}>
          "
        </div>

        <p style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: "1.08rem",
          fontStyle: "italic",
          lineHeight: 1.8,
          color: "#ffffff",
          marginBottom: "1.75rem",
          transition: "color 0.3s",
        }}>
          {t.quote}
        </p>

        {/* Divider — pushed to bottom */}
        <div style={{
          height: 1,
          background: active ? "rgba(212,168,67,0.3)" : "rgba(255,255,255,0.06)",
          marginTop: "auto",
          marginBottom: "1.25rem",
          transition: "background 0.3s",
        }} />

        <div style={{ display: "flex", alignItems: "center", gap: "0.9rem" }}>
          {/* Avatar */}
          <div style={{
            width: 42, height: 42, borderRadius: "50%", flexShrink: 0,
            background: active
              ? "linear-gradient(135deg, var(--gold), var(--gold-light))"
              : "rgba(255,255,255,0.08)",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: "0.9rem", fontWeight: 600,
            color: active ? "#0a0806" : "rgba(255,255,255,0.6)",
            transition: "all 0.3s",
            boxShadow: active ? "0 4px 16px rgba(160,114,10,0.4)" : "none",
          }}>
            {t.initials}
          </div>
          <div>
            <div style={{
              fontSize: "0.9rem", fontWeight: 500,
              color: "#ffffff",
              letterSpacing: "0.02em",
              transition: "color 0.3s",
            }}>
              {t.name}
            </div>
            <div style={{
              fontSize: "0.68rem", letterSpacing: "0.12em",
              textTransform: "uppercase",
              color: active ? "var(--gold-light)" : "rgba(255,255,255,0.35)",
              marginTop: "0.2rem",
              transition: "color 0.3s",
            }}>
              {t.tag}
            </div>
          </div>

          {/* Stars pushed right */}
          <div style={{ marginLeft: "auto", display: "flex", gap: "2px" }}>
            {[...Array(5)].map((_, idx) => (
              <span key={idx} style={{
                color: active ? "var(--gold)" : "rgba(255,255,255,0.2)",
                fontSize: "0.7rem",
                transition: "color 0.3s",
              }}>★</span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Testimonials() {
  const [active, setActive] = useState(0);
  const headRef = useReveal();
  const t = testimonials[active];

  return (
    <section id="testimonials" className="testimonials-section" style={{ position: "relative", overflow: "hidden" }}>

      {/* Women empowerment / mission background */}
      <div style={{
        position: "absolute", inset: 0,
        backgroundImage: "url(https://images.unsplash.com/photo-1531746790731-6c087fecd65a?w=1800&q=80)",
        backgroundSize: "cover",
        backgroundPosition: "center top",
        backgroundAttachment: "fixed",
      }} />
      <div style={{
        position: "absolute", inset: 0,
        background: "linear-gradient(135deg, rgba(5,3,1,0.95) 0%, rgba(12,8,3,0.90) 50%, rgba(5,3,1,0.95) 100%)",
      }} />

      <div style={{ maxWidth: 1200, margin: "0 auto", position: "relative", zIndex: 1 }}>

        {/* Header */}
        <div ref={headRef} className="reveal" style={{
          display: "flex", justifyContent: "space-between",
          alignItems: "flex-end", flexWrap: "wrap", gap: "1.5rem",
          marginBottom: "4rem", paddingBottom: "2.5rem",
          borderBottom: "1px solid rgba(255,255,255,0.08)",
        }}>
          <div>
            <p style={{
              fontSize: "0.72rem", letterSpacing: "0.22em",
              textTransform: "uppercase", color: "var(--gold)", marginBottom: "0.8rem",
            }}>
              Mission & Values
            </p>
            <h2 style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "clamp(2.4rem, 5vw, 3.8rem)",
              fontWeight: 300, lineHeight: 1.1, color: "#ffffff",
            }}>
              Words that{" "}
              <em style={{ fontStyle: "italic", color: "var(--gold)" }}>drive the mission.</em>
            </h2>
          </div>
          <div style={{ display: "flex", gap: "0.5rem", alignItems: "center" }}>
            <span style={{ fontSize: "0.8rem", color: "rgba(255,255,255,0.35)", marginRight: "0.5rem" }}>
              {active + 1} / {testimonials.length}
            </span>
            {testimonials.map((_, i) => (
              <button key={i} onClick={() => setActive(i)} style={{
                width: i === active ? 28 : 8, height: 8, padding: 0,
                background: i === active ? "var(--gold)" : "rgba(255,255,255,0.15)",
                border: "none", cursor: "pointer",
                transition: "width 0.35s, background 0.3s",
                borderRadius: 4,
              }} />
            ))}
          </div>
        </div>

        {/* Cards grid — equal height cards */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
          gap: "1rem",
          alignItems: "stretch",
        }} className="testimonials-grid">
          {testimonials.map((item, i) => (
            <TestimonialCard key={item.name} t={item} i={i} active={active === i} onClick={() => setActive(i)} />
          ))}
        </div>

        {/* Featured quote bar */}
        <div key={active} className="featured-quote-bar" style={{
          marginTop: "2.5rem",
          background: "linear-gradient(135deg, rgba(160,114,10,0.15) 0%, rgba(100,70,5,0.2) 100%)",
          border: "1px solid rgba(212,168,67,0.25)",
          borderRadius: 2,
          display: "flex", alignItems: "center", gap: "2rem",
          flexWrap: "wrap",
          animation: "fadeIn 0.4s ease",
        }}>
          <div style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: "4rem", color: "var(--gold)",
            lineHeight: 0.8, flexShrink: 0, opacity: 0.7,
          }}>
            "
          </div>
          <div style={{ flex: 1, minWidth: 200 }}>
            <p style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "clamp(1.1rem, 2vw, 1.45rem)",
              fontStyle: "italic", color: "#ffffff",
              lineHeight: 1.65,
            }}>
              {t.quote}
            </p>
            <p style={{
              marginTop: "0.75rem", fontSize: "0.75rem",
              letterSpacing: "0.14em", textTransform: "uppercase",
              color: "var(--gold-light)",
            }}>
              — {t.name} · {t.role}
            </p>
          </div>
        </div>
      </div>

      <style>{`
        .testimonials-section {
          padding: 8rem 2rem;
        }
        .featured-quote-bar {
          padding: 2rem 2.5rem;
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @media (max-width: 768px) {
          .testimonials-section {
            padding: 4rem 1.25rem;
          }
          .testimonials-grid { grid-template-columns: 1fr !important; }
          .featured-quote-bar {
            padding: 1.5rem;
            gap: 1rem;
          }
        }
      `}</style>
    </section>
  );
}
