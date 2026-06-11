"use client";
import { useEffect, useRef } from "react";
import { GraduationCap, Scale, Users, Globe, Shield } from "lucide-react";
import { useReveal } from "../components/useReveal";

const credentials = [
  { icon: GraduationCap, label: "Legal Scholar" },
  { icon: Scale, label: "Women's Rights Advocate" },
  { icon: Users, label: "Legal Mentor" },
  { icon: Globe, label: "USA — Advanced Legal Studies" },
  { icon: Shield, label: "Access to Justice" },
];

export default function About() {
  const leftRef = useReveal(0.1);
  const rightRef = useReveal(0.1);
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const orb1Ref = useRef<HTMLDivElement>(null);
  const orb2Ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => {
      const section = sectionRef.current;
      const bg = bgRef.current;
      const orb1 = orb1Ref.current;
      const orb2 = orb2Ref.current;
      if (!section || !bg) return;

      const rect = section.getBoundingClientRect();
      const winH = window.innerHeight;
      // progress: 0 when section enters bottom, 1 when section leaves top
      const progress = 1 - (rect.bottom / (winH + rect.height));
      const clamped = Math.max(0, Math.min(1, progress));

      // background moves slower than scroll (parallax)
      bg.style.transform = `translateY(${clamped * 80}px)`;

      // decorative orbs drift at different speeds
      if (orb1) orb1.style.transform = `translate(${clamped * -40}px, ${clamped * 60}px)`;
      if (orb2) orb2.style.transform = `translate(${clamped * 30}px, ${clamped * -50}px)`;
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="about-section"
      style={{ background: "var(--ivory)", position: "relative", overflow: "hidden" }}
    >
      {/* Parallax background layer */}
      <div ref={bgRef} style={{
        position: "absolute", inset: "-20%",
        willChange: "transform",
        pointerEvents: "none",
        zIndex: 0,
      }}>
        {/* Soft radial gradient wash */}
        <div style={{
          position: "absolute", inset: 0,
          background: "radial-gradient(ellipse 70% 55% at 20% 50%, var(--gold-muted) 0%, transparent 70%)",
        }} />
        {/* Diagonal gold lines */}
        <svg style={{ position: "absolute", inset: 0, width: "100%", height: "100%", opacity: 0.06 }} aria-hidden>
          {[...Array(12)].map((_, i) => (
            <line
              key={i}
              x1={`${i * 9}%`} y1="0%"
              x2={`${i * 9 + 30}%`} y2="100%"
              stroke="var(--gold)" strokeWidth="1"
            />
          ))}
        </svg>
      </div>

      {/* Animated concentric circles */}
      <div style={{
        position: "absolute", top: 0, left: 0,
        width: "100%", height: "100%",
        pointerEvents: "none", zIndex: 0,
        overflow: "hidden",
      }}>
        {[...Array(6)].map((_, i) => {
          const size = (i + 1) * 250;
          return (
            <div key={i} style={{
              position: "absolute",
              width: `${size}px`,
              height: `${size}px`,
              top: "50%", left: "50%",
              marginTop: `-${size / 2}px`,
              marginLeft: `-${size / 2}px`,
              borderRadius: "50%",
              border: `${i % 2 === 0 ? "2px dashed" : "1px solid"} var(--gold)`,
              opacity: 0.15 - (i * 0.015),
              animation: `spin ${30 + i * 10}s linear infinite ${i % 2 === 0 ? "normal" : "reverse"}`,
            }} />
          );
        })}
      </div>

      {/* Content */}
      <div style={{
        maxWidth: 1200, margin: "0 auto", position: "relative", zIndex: 1,
        display: "grid", gridTemplateColumns: "1fr 1fr", gap: "5rem", alignItems: "center",
      }} className="about-grid">

        {/* Left */}
        <div ref={leftRef} className="reveal-left" style={{ position: "relative" }}>

          {/* Photo card */}
          <div className="about-photo-card">
            {/* Actual photo */}
            <img
              src="/sima.png"
              alt="Sima Enat Demsew — Attorney at Law"
              style={{
                width: "100%",
                aspectRatio: "3/4",
                objectFit: "cover",
                objectPosition: "center top",
                display: "block",
              }}
            />

            {/* Bottom gradient overlay */}
            <div style={{
              position: "absolute", bottom: 0, left: 0, right: 0,
              height: "55%",
              background: "linear-gradient(to top, rgba(10,8,6,0.92) 0%, rgba(10,8,6,0.4) 60%, transparent 100%)",
            }} />

            {/* Quote text on photo */}
            <div style={{
              position: "absolute", bottom: 0, left: 0, right: 0,
              padding: "2rem",
            }}>
              <p style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: "1.15rem", fontWeight: 300, fontStyle: "italic",
                color: "rgba(255,255,255,0.92)", lineHeight: 1.5,
                marginBottom: "0.75rem",
              }}>
                "The pursuit of justice begins with education, grows through integrity, and creates lasting change through service."
              </p>
              <p style={{
                fontSize: "0.7rem", letterSpacing: "0.15em",
                color: "var(--gold)", textTransform: "uppercase",
              }}>
                — Sima Enat Demsew
              </p>
            </div>

            {/* Top-left experience badge */}
            <div style={{
              position: "absolute", top: "1.5rem", right: "1.5rem",
              background: "var(--gold)",
              padding: "0.6rem 1rem",
              borderRadius: 4,
            }}>
              <div style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: "1.4rem", fontWeight: 600,
                color: "#0a0806", lineHeight: 1,
              }}>USA</div>
              <div style={{
                fontSize: "0.6rem", letterSpacing: "0.12em",
                textTransform: "uppercase", color: "rgba(10,8,6,0.7)",
                marginTop: "0.2rem",
              }}>Based</div>
            </div>
          </div>

          {/* Gold accent bar */}
          <div style={{
            position: "absolute", left: -12, top: "10%", bottom: "10%",
            width: 3, background: "var(--gold)", borderRadius: 2,
          }} />
        </div>

        {/* Right */}
        <div ref={rightRef} className="reveal-right">
          <p style={{ fontSize: "0.72rem", letterSpacing: "0.22em", textTransform: "uppercase", color: "var(--gold)", marginBottom: "1.2rem" }}>
            About Sima Enat Demsew
          </p>
          <h2 style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: "clamp(2.2rem, 4vw, 3.2rem)", fontWeight: 300,
            color: "var(--ink)", lineHeight: 1.15, marginBottom: "2rem",
          }}>
            Scholar, mentor, and{" "}
            <em style={{ color: "var(--gold)", fontStyle: "italic" }}>advocate for justice.</em>
          </h2>

          <div style={{ display: "flex", flexDirection: "column", gap: "1.1rem" }}>
            {[
              "Sima Enat Demsew is an accomplished legal scholar, mentor, and aspiring attorney dedicated to advancing legal education, promoting justice, and empowering future generations of legal professionals.",
              "Currently residing in the United States, she is pursuing advanced legal studies as part of her journey toward obtaining professional legal licensure and expanding her expertise in specialized areas of law.",
              "She has developed a particular interest in women's rights, gender equality, and legal frameworks designed to protect and empower women — examining legal challenges and advancing solutions that promote fairness and access to justice.",
              "Through mentorship, she actively guides law students who aspire to build successful careers, inspiring confidence, cultivating leadership, and encouraging excellence among the next generation of legal professionals.",
            ].map((text, i) => (
              <p key={i} style={{ color: "var(--slate)", fontSize: "0.95rem", lineHeight: 1.8 }}>{text}</p>
            ))}
          </div>

          <div style={{ marginTop: "2.5rem", display: "flex", gap: "0.65rem", flexWrap: "wrap" }}>
            {credentials.map(({ icon: Icon, label }) => (
              <div key={label} style={{
                padding: "0.5rem 1rem",
                borderRadius: 8,
                border: "1px solid var(--icon-border)",
                fontSize: "0.7rem", letterSpacing: "0.08em",
                color: "var(--gold)", textTransform: "uppercase",
                background: "var(--icon-bg)",
                display: "flex", alignItems: "center", gap: "0.45rem",
              }}>
                <Icon size={13} strokeWidth={1.8} />
                {label}
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        .about-section {
          padding: 8rem 2rem;
        }
        .about-photo-card {
          position: relative;
          max-width: 420px;
          border-radius: 4px;
          overflow: hidden;
          box-shadow: 0 32px 80px rgba(0,0,0,0.18);
        }
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @media (max-width: 768px) {
          .about-section {
            padding: 4rem 1.25rem;
          }
          .about-grid { grid-template-columns: 1fr !important; gap: 3rem !important; }
          .about-photo-card {
            margin: 0 auto;
          }
        }
      `}</style>
    </section>
  );
}
