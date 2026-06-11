"use client";
import { Scale, BookOpen, Users, Shield, Search, Gavel } from "lucide-react";
import { useState } from "react";
import { useReveal } from "../components/useReveal";

const areas = [
  { icon: Scale, title: "Women's Rights & Gender Justice", desc: "Examining and advancing legal frameworks that protect women, promote gender equality, and ensure fair access to justice for women in contemporary society." },
  { icon: BookOpen, title: "Legal Education & Mentorship", desc: "Actively guiding law students through academic expectations, career pathways, and professional responsibilities — inspiring excellence in the next generation." },
  { icon: Users, title: "Professional Development", desc: "Helping law students navigate the requirements for legal qualifications, licensure, and building successful careers in the legal profession." },
  { icon: Shield, title: "Access to Justice Initiatives", desc: "Advocating for increasing access to legal knowledge and creating opportunities for students from diverse backgrounds to pursue legal careers." },
  { icon: Search, title: "Legal Research & Policy", desc: "Contributing to meaningful discussions and initiatives that strengthen the legal protection of individuals and support social progress through evidence-based policy." },
  { icon: Gavel, title: "Human Rights & Social Equity", desc: "Grounded in justice, equality, accountability, and respect for the rule of law — protecting individual rights and contributing positively to communities." },
];

function AreaCard({ area, i }: { area: typeof areas[0]; i: number }) {
  const [hovered, setHovered] = useState(false);
  const ref = useReveal(0.1);
  const Icon = area.icon;

  return (
    <div
      ref={ref}
      className="reveal"
      style={{ transitionDelay: `${i * 90}ms` }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div style={{
        padding: "2rem",
        borderRadius: 8,
        background: hovered
          ? "linear-gradient(145deg, rgba(160,114,10,0.3) 0%, rgba(100,70,5,0.4) 100%)"
          : "rgba(255,255,255,0.12)",
        backdropFilter: "blur(12px)",
        border: `1px solid ${hovered ? "rgba(212,168,67,0.8)" : "rgba(212,168,67,0.25)"}`,
        transition: "all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)",
        position: "relative", overflow: "hidden",
        boxShadow: hovered 
          ? "0 20px 40px rgba(0,0,0,0.4), 0 0 20px rgba(160,114,10,0.3)" 
          : "0 8px 32px rgba(0,0,0,0.15)",
        transform: hovered ? "translateY(-8px)" : "translateY(0)",
        cursor: "default",
      }}>

        {/* Shimmer on hover */}
        {hovered && (
          <div style={{
            position: "absolute", inset: 0,
            background: "linear-gradient(105deg, transparent 40%, rgba(212,168,67,0.07) 50%, transparent 60%)",
            backgroundSize: "200% 100%",
            animation: "shimmer 2.5s infinite linear",
            pointerEvents: "none",
          }} />
        )}

        {/* Top accent line */}
        <div style={{
          position: "absolute", top: 0, left: 0, right: 0, height: 2,
          background: hovered ? "linear-gradient(to right, var(--gold), var(--gold-light))" : "transparent",
          transition: "background 0.4s",
        }} />

        {/* Icon + number row */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "1.5rem" }}>
          <div style={{
            width: 48, height: 48, borderRadius: 12,
            background: hovered
              ? "linear-gradient(135deg, rgba(160,114,10,0.4), rgba(100,70,5,0.5))"
              : "rgba(255,255,255,0.06)",
            border: `1px solid ${hovered ? "rgba(212,168,67,0.4)" : "rgba(255,255,255,0.1)"}`,
            display: "flex", alignItems: "center", justifyContent: "center",
            color: "var(--gold)",
            transition: "all 0.35s",
            boxShadow: hovered ? "0 4px 20px rgba(160,114,10,0.3)" : "none",
          }}>
            <Icon size={20} strokeWidth={1.5} />
          </div>
          <div style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: "3rem", fontWeight: 300, lineHeight: 1,
            color: hovered ? "rgba(212,168,67,0.4)" : "rgba(255,255,255,0.08)",
            transition: "color 0.35s",
          }}>
            {String(i + 1).padStart(2, "0")}
          </div>
        </div>

        <h3 style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: "1.45rem", fontWeight: 600,
          color: "#ffffff",
          marginBottom: "0.75rem",
          transition: "color 0.3s",
        }}>
          {area.title}
        </h3>

        {/* Divider */}
        <div style={{
          height: 1, marginBottom: "0.9rem",
          background: hovered ? "rgba(212,168,67,0.25)" : "rgba(255,255,255,0.06)",
          transition: "background 0.3s",
        }} />

        <p style={{
          fontSize: "0.88rem", lineHeight: 1.8,
          color: "#ffffff",
          transition: "color 0.3s",
        }}>
          {area.desc}
        </p>

        {/* Bottom arrow */}
        <div style={{
          marginTop: "1.25rem",
          display: "flex", alignItems: "center", gap: "0.4rem",
          color: "var(--gold)",
          opacity: hovered ? 1 : 0,
          transform: hovered ? "translateX(0)" : "translateX(-6px)",
          transition: "opacity 0.3s, transform 0.3s",
          fontSize: "0.78rem", letterSpacing: "0.1em", textTransform: "uppercase",
        }}>
          Learn more →
        </div>
      </div>
    </div>
  );
}

export default function PracticeAreas() {
  const headRef = useReveal();

  return (
    <section id="practice" style={{ padding: "8rem 2rem", position: "relative", overflow: "hidden" }}>

      {/* Education / legal library background */}
      <div style={{
        position: "absolute", inset: 0,
        backgroundImage: "url(https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=1800&q=80)",
        backgroundSize: "cover", backgroundPosition: "center top",
        backgroundAttachment: "fixed",
      }} />
      <div style={{
        position: "absolute", inset: 0,
        background: "linear-gradient(135deg, rgba(5,3,1,0.94) 0%, rgba(15,10,4,0.88) 50%, rgba(5,3,1,0.93) 100%)",
      }} />
      <div style={{
        position: "absolute", inset: 0, pointerEvents: "none",
        backgroundImage: `linear-gradient(rgba(160,114,10,0.03) 1px, transparent 1px),
                          linear-gradient(90deg, rgba(160,114,10,0.03) 1px, transparent 1px)`,
        backgroundSize: "60px 60px",
      }} />

      <div style={{ maxWidth: 1200, margin: "0 auto", position: "relative", zIndex: 1 }}>

        {/* Header */}
        <div ref={headRef} className="reveal" style={{
          display: "flex", justifyContent: "space-between",
          alignItems: "flex-end", marginBottom: "3.5rem",
          flexWrap: "wrap", gap: "1.5rem",
          borderBottom: "1px solid rgba(255,255,255,0.08)",
          paddingBottom: "2.5rem",
        }}>
          <div>
            <p style={{
              fontSize: "0.72rem", letterSpacing: "0.22em",
              textTransform: "uppercase", color: "var(--gold)", marginBottom: "0.8rem",
            }}>
              Expertise & Focus
            </p>
            <h2 style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "clamp(2.4rem, 5vw, 3.8rem)",
              fontWeight: 300, lineHeight: 1.1, color: "#ffffff",
            }}>
              Areas of{" "}
              <em style={{ fontStyle: "italic", color: "var(--gold)" }}>Focus</em>
            </h2>
          </div>
          <p style={{ color: "rgba(255,255,255,0.5)", fontSize: "0.9rem", maxWidth: 340, lineHeight: 1.8 }}>
            Seven areas of focus. One unwavering commitment. Sima Enat Demsew approaches every field with the same level of dedication, scholarship, and passion for justice.
          </p>
        </div>

        {/* Grid */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: "1rem",
        }} className="areas-grid">
          {areas.map((area, i) => (
            <AreaCard key={area.title} area={area} i={i} />
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .areas-grid { grid-template-columns: 1fr 1fr !important; }
        }
        @media (max-width: 600px) {
          .areas-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
