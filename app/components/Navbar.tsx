"use client";
import { useState, useEffect } from "react";
import { Menu, X, Sun, Moon } from "lucide-react";
import { useTheme } from "./ThemeProvider";

const navLinks = [
  { label: "Practice Areas", href: "#practice" },
  { label: "About", href: "#about" },
  { label: "Process", href: "#process" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { theme, toggle } = useTheme();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  return (
    <nav style={{
      position: "fixed",
      top: 0, left: 0, right: 0,
      zIndex: 100,
      transition: "background 0.4s ease, border-color 0.4s ease, box-shadow 0.4s ease",
      background: scrolled ? "var(--ivory)" : "transparent",
      borderBottom: scrolled ? "1px solid var(--border)" : "1px solid transparent",
      backdropFilter: scrolled ? "blur(16px)" : "none",
      boxShadow: scrolled ? "var(--shadow)" : "none",
    }}>
      <div className="nav-container">
        {/* Logo */}
        <a href="#" className="nav-3d-click" style={{
          display: "flex", alignItems: "center", gap: "0.75rem",
          textDecoration: "none",
          transition: "transform 0.15s",
        }}>
          <img 
            src="/image.png" 
            alt="Sima Enat Demsew Logo" 
            className="logo-image"
          />
          <span className="logo-text" style={{
            color: scrolled ? "var(--ink)" : "#ffffff",
          }}>
            Sima Enat Demsew<span style={{ color: "var(--gold)", marginLeft: 2 }}>.</span>
          </span>
        </a>

        {/* Desktop Links */}
        <div style={{ display: "flex", gap: "2.2rem", alignItems: "center" }} className="desktop-nav">
          {navLinks.slice(0, -1).map((l) => (
            <a key={l.href} href={l.href} className="nav-3d-click" style={{
              fontSize: "0.82rem", letterSpacing: "0.08em",
              textTransform: "uppercase",
              color: scrolled ? "var(--nav-text)" : "rgba(255,255,255,0.85)",
              textDecoration: "none", transition: "color 0.2s, transform 0.15s", fontWeight: 400,
            }}
              onMouseEnter={(e) => (e.currentTarget.style.color = scrolled ? "var(--nav-text-hover)" : "#ffffff")}
              onMouseLeave={(e) => (e.currentTarget.style.color = scrolled ? "var(--nav-text)" : "rgba(255,255,255,0.85)")}
            >
              {l.label}
            </a>
          ))}

          <a href="#contact" className="nav-3d-click" style={{
            fontSize: "0.82rem", letterSpacing: "0.08em",
            textTransform: "uppercase",
            color: scrolled ? "var(--nav-text)" : "rgba(255,255,255,0.85)",
            textDecoration: "none", transition: "color 0.2s, transform 0.15s", fontWeight: 400,
          }}
            onMouseEnter={(e) => (e.currentTarget.style.color = "var(--gold)")}
            onMouseLeave={(e) => (e.currentTarget.style.color = scrolled ? "var(--nav-text)" : "rgba(255,255,255,0.85)")}
          >
            Consult
          </a>

          {/* Dark mode toggle */}
          <button onClick={toggle} aria-label="Toggle theme" className="nav-3d-click" style={{
            background: scrolled ? "var(--icon-bg)" : "rgba(255,255,255,0.12)",
            border: `1px solid ${scrolled ? "var(--icon-border)" : "rgba(255,255,255,0.25)"}`,
            color: scrolled ? "var(--gold)" : "#ffffff",
            width: 36, height: 36, borderRadius: "50%",
            display: "flex", alignItems: "center", justifyContent: "center",
            cursor: "pointer", transition: "all 0.3s ease, transform 0.15s",
          }}
            onMouseEnter={(e) => { e.currentTarget.style.background = "var(--gold)"; e.currentTarget.style.color = "var(--deep)"; }}
            onMouseLeave={(e) => { e.currentTarget.style.background = scrolled ? "var(--icon-bg)" : "rgba(255,255,255,0.12)"; e.currentTarget.style.color = scrolled ? "var(--gold)" : "#ffffff"; }}
          >
            {theme === "dark" ? <Sun size={15} /> : <Moon size={15} />}
          </button>
        </div>

        {/* Mobile right side */}
        <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
          <button onClick={toggle} aria-label="Toggle theme" className="mobile-theme-btn nav-3d-click" style={{
            background: scrolled ? "var(--icon-bg)" : "rgba(255,255,255,0.12)",
            border: `1px solid ${scrolled ? "var(--icon-border)" : "rgba(255,255,255,0.25)"}`,
            color: scrolled ? "var(--gold)" : "#ffffff",
            width: 34, height: 34, borderRadius: "50%",
            display: "none", alignItems: "center", justifyContent: "center", cursor: "pointer",
            transition: "all 0.3s ease, transform 0.15s",
          }}>
            {theme === "dark" ? <Sun size={14} /> : <Moon size={14} />}
          </button>
          <button className="mobile-nav-btn nav-3d-click" onClick={() => setOpen(!open)} style={{
            background: "none", border: "none", cursor: "pointer",
            color: scrolled ? "var(--ink)" : "#ffffff",
            display: "none", transition: "color 0.4s ease, transform 0.15s",
          }} aria-label="Toggle menu">
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div style={{
          background: "var(--ivory)", borderTop: "1px solid var(--border)",
          padding: "1.5rem 2rem 2rem",
        }}>
          {navLinks.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)} style={{
              display: "block", padding: "0.75rem 0",
              fontSize: "1.1rem", fontFamily: "'Cormorant Garamond', serif",
              color: "var(--ink)", textDecoration: "none",
              borderBottom: "1px solid var(--border)",
            }}>
              {l.label}
            </a>
          ))}
        </div>
      )}

      <style dangerouslySetInnerHTML={{ __html: `
        .nav-container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 2rem;
          height: 72px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          transition: padding 0.3s;
        }
        .logo-image {
          height: 60px;
          width: auto;
          object-fit: contain;
          transition: height 0.3s;
        }
        .logo-text {
          font-family: 'Cormorant Garamond', serif;
          font-size: 1.6rem;
          font-weight: 600;
          letter-spacing: 0.02em;
          transition: color 0.4s ease, font-size 0.3s;
        }
        .nav-3d-click {
          display: inline-block;
          transform-style: preserve-3d;
        }
        .nav-3d-click:active {
          transform: perspective(300px) translateZ(-8px) translateY(2px) scale(0.95) !important;
        }
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .mobile-nav-btn { display: block !important; }
          .mobile-theme-btn { display: flex !important; }
        }
        @media (max-width: 480px) {
          .nav-container {
            padding: 0 1.25rem;
          }
          .logo-image {
            height: 48px;
          }
          .logo-text {
            font-size: 1.25rem;
          }
        }
      `}} />
    </nav>
  );
}
