"use client";
import { useState } from "react";
import { MessageCircle, Search, FileSignature, Scale } from "lucide-react";
import { useReveal } from "../components/useReveal";

const steps = [
  { title: "Initial Consultation", desc: "A confidential, no-obligation conversation to understand your academic or professional goals and determine how Sima Enat Demsew can help guide your journey.", duration: "60 min", Icon: MessageCircle },
  { title: "Needs Assessment", desc: "Thorough review of your background, academic standing, and career aspirations. A personalized plan is prepared for your review.", duration: "1–3 days", Icon: Search },
  { title: "Mentorship Agreement", desc: "We agree on goals, timeline, and areas of focus in clear terms — no surprises, built on trust, integrity, and mutual respect.", duration: "Same day", Icon: FileSignature },
  { title: "Active Mentorship", desc: "Sima Enat Demsew provides ongoing guidance, encouragement, and accountability — keeping you informed and inspired at every step of your journey.", duration: "Ongoing", Icon: Scale },
];

function StepCard({ step, i, active, onClick }: {
  step: typeof steps[0]; i: number; active: boolean; onClick: () => void;
}) {
  const ref = useReveal(0.1);
  return (
    <div ref={ref} className="reveal" style={{ transitionDelay: `${i * 130}ms` }}>
      <div
        onClick={onClick}
        style={{
          display: "flex", gap: "1.5rem", alignItems: "flex-start",
          padding: "1.6rem 1.8rem",
          background: active
            ? "linear-gradient(135deg, rgba(160,114,10,0.3) 0%, rgba(100,70,5,0.4) 100%)"
            : "rgba(255,255,255,0.12)",
          backdropFilter: "blur(12px)",
          border: `1px solid ${active ? "rgba(212,168,67,0.8)" : "rgba(212,168,67,0.25)"}`,
          borderRadius: 8,
          cursor: "pointer",
          transition: "all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)",
          position: "relative", overflow: "hidden",
          boxShadow: active
            ? "0 20px 40px rgba(0,0,0,0.4), 0 0 20px rgba(160,114,10,0.3)"
            : "0 8px 32px rgba(0,0,0,0.15)",
          transform: active ? "translateX(12px) scale(1.02)" : "translateX(0) scale(1)",
        }}
      >
        {active && (
          <div style={{
            position: "absolute", inset: 0,
            background: "linear-gradient(105deg, transparent 40%, rgba(212,168,67,0.07) 50%, transparent 60%)",
            backgroundSize: "200% 100%",
            animation: "shimmer 2.5s infinite linear",
            pointerEvents: "none",
          }} />
        )}

        {/* Left accent */}
        <div style={{
          position: "absolute", left: 0, top: 0, bottom: 0, width: 3,
          background: active ? "linear-gradient(to bottom, var(--gold), var(--gold-light))" : "transparent",
          transition: "background 0.3s",
        }} />

        {/* Number box */}
        <div style={{
          width: 46, height: 46, borderRadius: 10, flexShrink: 0,
          background: active
            ? "linear-gradient(135deg, var(--gold), var(--gold-light))"
            : "rgba(255,255,255,0.06)",
          border: `1px solid ${active ? "transparent" : "rgba(255,255,255,0.1)"}`,
          display: "flex", alignItems: "center", justifyContent: "center",
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: "1.05rem", fontWeight: 600,
          color: active ? "#0a0806" : "rgba(255,255,255,0.5)",
          transition: "all 0.3s",
          boxShadow: active ? "0 4px 16px rgba(160,114,10,0.35)" : "none",
        }}>
          {String(i + 1).padStart(2, "0")}
        </div>

        <div style={{ flex: 1 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "0.5rem", marginBottom: "0.5rem" }}>
            <h3 style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "1.35rem", fontWeight: 600,
              color: "#ffffff",
              transition: "color 0.3s",
            }}>
              {step.title}
            </h3>
            <span style={{
              fontSize: "0.68rem", letterSpacing: "0.12em", textTransform: "uppercase",
              color: active ? "var(--gold)" : "rgba(255,255,255,0.35)",
              background: active ? "rgba(212,168,67,0.15)" : "rgba(255,255,255,0.05)",
              padding: "0.25rem 0.75rem",
              border: `1px solid ${active ? "rgba(212,168,67,0.3)" : "rgba(255,255,255,0.08)"}`,
              borderRadius: 99,
              transition: "all 0.3s",
            }}>
              {step.duration}
            </span>
          </div>

          <div style={{ maxHeight: active ? "120px" : "0", overflow: "hidden", transition: "max-height 0.4s cubic-bezier(0.4,0,0.2,1)" }}>
            <p style={{ color: "#ffffff", fontSize: "0.88rem", lineHeight: 1.8, paddingTop: "0.25rem" }}>
              {step.desc}
            </p>
          </div>
        </div>

        <div style={{
          color: active ? "var(--gold)" : "rgba(255,255,255,0.25)",
          flexShrink: 0, alignSelf: "center",
          transform: active ? "rotate(90deg)" : "rotate(0deg)",
          transition: "transform 0.3s, color 0.3s",
          fontSize: "1.2rem",
        }}>›</div>
      </div>
    </div>
  );
}

export default function Process() {
  const headRef = useReveal();
  const [active, setActive] = useState(0);

  return (
    <section id="process" className="process-section" style={{ position: "relative", overflow: "hidden" }}>

      {/* Law/justice background */}
      <div style={{
        position: "absolute", inset: 0,
        backgroundImage: "url(https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=1800&q=80)",
        backgroundSize: "cover", backgroundPosition: "center",
        backgroundAttachment: "fixed",
      }} />
      <div style={{
        position: "absolute", inset: 0,
        background: "linear-gradient(135deg, rgba(6,4,2,0.96) 0%, rgba(10,7,3,0.92) 100%)",
      }} />
      {/* Subtle gold grid */}
      <div style={{
        position: "absolute", inset: 0, pointerEvents: "none",
        backgroundImage: `linear-gradient(rgba(160,114,10,0.03) 1px, transparent 1px),
                          linear-gradient(90deg, rgba(160,114,10,0.03) 1px, transparent 1px)`,
        backgroundSize: "60px 60px",
      }} />

      <div style={{ maxWidth: 1200, margin: "0 auto", position: "relative", zIndex: 1 }}>

        {/* Header */}
        <div ref={headRef} className="reveal" style={{
          marginBottom: "4rem", paddingBottom: "2.5rem",
          borderBottom: "1px solid rgba(255,255,255,0.08)",
          display: "flex", justifyContent: "space-between", alignItems: "flex-end",
          flexWrap: "wrap", gap: "1.5rem",
        }}>
          <div>
            <p style={{ fontSize: "0.72rem", letterSpacing: "0.22em", textTransform: "uppercase", color: "var(--gold)", marginBottom: "0.8rem" }}>
              How It Works
            </p>
            <h2 style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "clamp(2.2rem, 4vw, 3.4rem)",
              fontWeight: 300, lineHeight: 1.1, color: "#ffffff",
            }}>
              From first meeting{" "}
              <em style={{ fontStyle: "italic", color: "var(--gold)" }}>to lasting impact.</em>
            </h2>
          </div>
          <p style={{ color: "rgba(255,255,255,0.5)", fontSize: "0.9rem", maxWidth: 340, lineHeight: 1.8 }}>
            Sima Enat Demsew's process removes uncertainty and gives you full clarity, encouragement, and visibility at every stage of your academic or professional journey.
          </p>
        </div>

        {/* Two-column layout */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "4rem", alignItems: "start" }} className="process-grid">

          {/* Left: steps */}
          <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
            {steps.map((step, i) => (
              <StepCard key={step.title} step={step} i={i} active={active === i} onClick={() => setActive(i)} />
            ))}
          </div>

          {/* Right: detail panel */}
          <div className="process-detail-panel" style={{ position: "sticky", top: "6rem" }}>
            <div key={active} style={{
              background: "linear-gradient(145deg, rgba(160,114,10,0.12) 0%, rgba(6,4,2,0.9) 100%)",
              border: "1px solid rgba(212,168,67,0.2)",
              borderRadius: 2, padding: "3rem",
              animation: "fadeIn 0.4s ease",
              position: "relative", overflow: "hidden",
            }}>
              {/* Corner accent */}
              <div style={{
                position: "absolute", top: 0, left: 0,
                width: 60, height: 60,
                background: "linear-gradient(135deg, rgba(212,168,67,0.15) 0%, transparent 60%)",
                pointerEvents: "none",
              }} />

              <div style={{
                marginBottom: "1.5rem",
                width: 58, height: 58, borderRadius: 14,
                background: "linear-gradient(135deg, rgba(160,114,10,0.25), rgba(100,70,5,0.3))",
                border: "1px solid rgba(212,168,67,0.3)",
                display: "flex", alignItems: "center", justifyContent: "center",
                color: "var(--gold)",
              }}>
                {(() => { const I = steps[active].Icon; return <I size={26} strokeWidth={1.5} />; })()}
              </div>

              <p style={{ fontSize: "0.7rem", letterSpacing: "0.2em", textTransform: "uppercase", color: "var(--gold)", marginBottom: "0.75rem" }}>
                Step {String(active + 1).padStart(2, "00")}
              </p>
              <h3 style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: "2rem", fontWeight: 300,
                color: "#ffffff", marginBottom: "1.25rem", lineHeight: 1.2,
              }}>
                {steps[active].title}
              </h3>
              <p style={{ color: "rgba(255,255,255,0.6)", fontSize: "0.92rem", lineHeight: 1.9, marginBottom: "2rem" }}>
                {steps[active].desc}
              </p>
              <div style={{
                display: "inline-flex", alignItems: "center", gap: "0.5rem",
                background: "rgba(160,114,10,0.15)",
                border: "1px solid rgba(212,168,67,0.25)",
                padding: "0.5rem 1.2rem", borderRadius: 99,
                fontSize: "0.75rem", letterSpacing: "0.12em",
                textTransform: "uppercase", color: "var(--gold)",
              }}>
                ⏱ {steps[active].duration}
              </div>

              {/* Progress bar */}
              <div style={{ marginTop: "2.5rem" }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "0.5rem" }}>
                  <span style={{ fontSize: "0.7rem", color: "rgba(255,255,255,0.4)", letterSpacing: "0.1em", textTransform: "uppercase" }}>Progress</span>
                  <span style={{ fontSize: "0.7rem", color: "var(--gold)" }}>{active + 1} / {steps.length}</span>
                </div>
                <div style={{ height: 2, background: "rgba(255,255,255,0.08)", position: "relative" }}>
                  <div style={{
                    position: "absolute", left: 0, top: 0, height: "100%",
                    width: `${((active + 1) / steps.length) * 100}%`,
                    background: "linear-gradient(to right, var(--gold), var(--gold-light))",
                    transition: "width 0.5s cubic-bezier(0.4,0,0.2,1)",
                  }} />
                </div>
              </div>
            </div>

            {/* Nav buttons */}
            <div style={{ display: "flex", gap: "0.75rem", marginTop: "1rem" }}>
              <button
                onClick={() => setActive((a) => Math.max(0, a - 1))}
                disabled={active === 0}
                style={{
                  flex: 1, padding: "0.75rem",
                  background: "rgba(255,255,255,0.04)",
                  border: "1px solid rgba(255,255,255,0.1)",
                  color: active === 0 ? "rgba(255,255,255,0.2)" : "rgba(255,255,255,0.8)",
                  cursor: active === 0 ? "not-allowed" : "pointer",
                  fontSize: "0.82rem", letterSpacing: "0.08em",
                  textTransform: "uppercase", transition: "all 0.2s",
                }}
                onMouseEnter={(e) => { if (active > 0) e.currentTarget.style.borderColor = "var(--gold)"; }}
                onMouseLeave={(e) => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)"; }}
              >
                ← Prev
              </button>
              <button
                onClick={() => setActive((a) => Math.min(steps.length - 1, a + 1))}
                disabled={active === steps.length - 1}
                style={{
                  flex: 1, padding: "0.75rem",
                  background: active === steps.length - 1 ? "rgba(255,255,255,0.04)" : "var(--gold)",
                  border: `1px solid ${active === steps.length - 1 ? "rgba(255,255,255,0.1)" : "var(--gold)"}`,
                  color: active === steps.length - 1 ? "rgba(255,255,255,0.2)" : "#0a0806",
                  cursor: active === steps.length - 1 ? "not-allowed" : "pointer",
                  fontSize: "0.82rem", letterSpacing: "0.08em",
                  textTransform: "uppercase", transition: "all 0.2s",
                }}
              >
                Next →
              </button>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .process-section {
          padding: 8rem 2rem;
        }
        @media (max-width: 768px) {
          .process-section {
            padding: 4rem 1.25rem;
          }
          .process-grid { grid-template-columns: 1fr !important; gap: 2rem !important; }
          .process-detail-panel { display: none !important; }
        }
      `}</style>
    </section>
  );
}
