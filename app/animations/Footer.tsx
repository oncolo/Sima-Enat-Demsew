"use client";
import { Instagram, Linkedin, Twitter, Facebook, MapPin, Phone, Mail } from "lucide-react";

const SOCIALS = [
  { icon: Instagram, href: "#", label: "Instagram" },
  { icon: Linkedin, href: "#", label: "LinkedIn" },
  { icon: Twitter, href: "#", label: "Twitter" },
  { icon: Facebook, href: "#", label: "Facebook" },
];

const NAV_COLS = [
  {
    title: "Practice",
    links: ["Civil Litigation", "Corporate Law", "Family Law", "Criminal Defense", "Contract Drafting", "Arbitration & ADR"],
  },
  {
    title: "Firm",
    links: ["About Sima Enat Demsew", "Process", "Testimonials", "Contact"],
  },
  {
    title: "Legal",
    links: ["Privacy Policy", "Terms of Use", "Disclaimer"],
  },
];

export default function Footer() {
  return (
    <footer style={{ background: "var(--deep)", borderTop: "1px solid var(--border)" }}>

      {/* Main footer body */}
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "5rem 2rem 3rem" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1.8fr 1fr 1fr 1fr", gap: "3rem" }} className="footer-grid">

          {/* Brand column */}
          <div>
            <div style={{
              display: "flex", alignItems: "center", gap: "0.8rem",
              marginBottom: "1.2rem"
            }}>
              <img
                src="/image.png"
                alt="Sima Enat Demsew Logo"
                style={{ height: 80, width: "auto", objectFit: "contain" }}
              />
              <div style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: "2rem", fontWeight: 600,
                color: "#ffffff",
              }}>
                Sima Enat Demsew<span style={{ color: "var(--gold)" }}>.</span>
              </div>
            </div>
            <p style={{
              fontSize: "0.88rem", lineHeight: 1.8,
              color: "rgba(255,255,255,0.55)", maxWidth: 260, marginBottom: "2rem",
            }}>
              Legal scholar, mentor, and advocate for justice, equality, and meaningful access to legal opportunities for all.
            </p>

            {/* Contact info */}
            <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem", marginBottom: "2rem" }}>
              {[
                { icon: MapPin, text: "Bole Road, Addis Ababa" },
                { icon: Phone, text: "+251 911 000 000" },
                { icon: Mail, text: "feven@fevenlaw.com" },
              ].map(({ icon: Icon, text }) => (
                <div key={text} style={{ display: "flex", alignItems: "center", gap: "0.65rem" }}>
                  <Icon size={14} strokeWidth={1.5} style={{ color: "var(--gold)", flexShrink: 0 }} />
                  <span style={{ fontSize: "0.82rem", color: "rgba(255,255,255,0.55)" }}>{text}</span>
                </div>
              ))}
            </div>

            {/* Social icons */}
            <div style={{ display: "flex", gap: "0.75rem" }}>
              {SOCIALS.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  style={{
                    width: 36, height: 36,
                    borderRadius: 8,
                    background: "var(--icon-bg)",
                    border: "1px solid var(--icon-border)",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    color: "var(--gold)",
                    textDecoration: "none",
                    transition: "background 0.2s, transform 0.2s",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = "var(--gold)";
                    e.currentTarget.style.color = "var(--deep)";
                    e.currentTarget.style.transform = "translateY(-3px)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = "var(--icon-bg)";
                    e.currentTarget.style.color = "var(--gold)";
                    e.currentTarget.style.transform = "translateY(0)";
                  }}
                >
                  <Icon size={15} strokeWidth={1.5} />
                </a>
              ))}
            </div>
          </div>

          {/* Nav columns */}
          {NAV_COLS.map((col) => (
            <div key={col.title}>
              <p style={{
                fontSize: "0.68rem", letterSpacing: "0.2em",
                textTransform: "uppercase", color: "var(--gold)",
                marginBottom: "1.25rem", fontWeight: 500,
              }}>
                {col.title}
              </p>
              <div style={{ display: "flex", flexDirection: "column", gap: "0.65rem" }}>
                {col.links.map((link) => (
                  <a key={link} href="#" style={{
                    fontSize: "0.85rem", color: "rgba(255,255,255,0.55)",
                    textDecoration: "none", transition: "color 0.2s",
                  }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = "#ffffff")}
                    onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(255,255,255,0.55)")}
                  >
                    {link}
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom bar */}
      <div style={{ borderTop: "1px solid var(--border)" }}>
        <div style={{
          maxWidth: 1200, margin: "0 auto",
          padding: "1.25rem 2rem",
          display: "flex", justifyContent: "space-between",
          alignItems: "center", flexWrap: "wrap", gap: "0.75rem",
        }}>
          <p style={{ fontSize: "0.75rem", color: "rgba(255,255,255,0.4)", letterSpacing: "0.04em" }}>
            © 2026 Sima Enat Demsew — Attorney at Law. All rights reserved.
          </p>
          <p style={{ fontSize: "0.75rem", color: "rgba(255,255,255,0.4)" }}>
            Addis Ababa, Ethiopia
          </p>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .footer-grid { grid-template-columns: 1fr 1fr !important; }
        }
        @media (max-width: 540px) {
          .footer-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </footer>
  );
}
