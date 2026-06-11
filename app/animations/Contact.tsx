"use client";
import { useState } from "react";
import { MapPin, Phone, Mail, Instagram, Linkedin, Twitter, Facebook, ChevronRight } from "lucide-react";
import { useReveal } from "../components/useReveal";

const SOCIALS = [
  { icon: Instagram, href: "#", label: "Instagram" },
  { icon: Linkedin, href: "#", label: "LinkedIn" },
  { icon: Twitter, href: "#", label: "Twitter" },
  { icon: Facebook, href: "#", label: "Facebook" },
];

const MATTERS = [
  "Civil Litigation", "Corporate Law", "Family Law",
  "Criminal Defense", "Contract Drafting", "Arbitration & ADR", "Other",
];

function FloatingField({
  label, name, type = "text", value, onChange, required, multiline,
}: {
  label: string; name: string; type?: string;
  value: string; onChange: (v: string) => void;
  required?: boolean; multiline?: boolean;
}) {
  const [focused, setFocused] = useState(false);
  const lifted = focused || value.length > 0;

  const base: React.CSSProperties = {
    width: "100%", background: "transparent", border: "none",
    color: "var(--ink)", fontFamily: "'DM Sans', sans-serif",
    fontSize: "0.95rem", fontWeight: 300, outline: "none",
    padding: multiline ? "1.6rem 1.2rem 0.6rem" : "1.4rem 1.2rem 0.5rem",
    resize: multiline ? "none" : undefined,
    minHeight: multiline ? 120 : undefined,
    lineHeight: 1.6,
  };

  return (
    <div style={{
      position: "relative",
      background: "var(--surface)",
      border: `1px solid ${focused ? "var(--gold)" : "var(--border)"}`,
      borderRadius: 12,
      transition: "border-color 0.2s, box-shadow 0.2s",
      boxShadow: focused ? "0 0 0 3px var(--icon-bg)" : "none",
    }}>
      <label style={{
        position: "absolute",
        left: "1.2rem",
        top: lifted ? "0.5rem" : multiline ? "1.05rem" : "50%",
        transform: lifted ? "none" : multiline ? "none" : "translateY(-50%)",
        fontSize: lifted ? "0.65rem" : "0.88rem",
        letterSpacing: lifted ? "0.1em" : "0",
        textTransform: lifted ? "uppercase" : "none",
        color: focused ? "var(--gold)" : "var(--slate)",
        transition: "all 0.2s cubic-bezier(0.4,0,0.2,1)",
        pointerEvents: "none",
      }}>
        {label}
      </label>
      {multiline ? (
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          required={required}
          style={base}
        />
      ) : (
        <input
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          required={required}
          style={base}
        />
      )}
    </div>
  );
}

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", matter: "", message: "" });
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const headRef = useReveal(0.1);
  const leftRef = useReveal(0.1);
  const rightRef = useReveal(0.1);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await fetch("https://formsubmit.co/ajax/oysaoncolo3@gmail.com", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          matter: form.matter || "General Inquiry",
          message: form.message,
        }),
      });

      if (response.ok) {
        setSent(true);
      } else {
        alert("There was an issue sending your message. Please try again later.");
      }
    } catch (error) {
      console.error("Error sending email:", error);
      alert("An error occurred while sending your message.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" style={{ position: "relative", overflow: "hidden" }}>

      {/* Background photo */}
      <div style={{
        position: "absolute", inset: 0,
        backgroundImage: "url(https://images.unsplash.com/photo-1589994965851-a8f479c573a9?w=1800&q=80)",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed",
      }} />

      {/* Dark overlay */}
      <div style={{
        position: "absolute", inset: 0,
        background: "linear-gradient(135deg, rgba(8,6,4,0.93) 0%, rgba(12,9,5,0.85) 50%, rgba(8,6,4,0.93) 100%)",
      }} />

      {/* Gold grid lines */}
      <div style={{
        position: "absolute", inset: 0, pointerEvents: "none",
        backgroundImage: `linear-gradient(rgba(160,114,10,0.04) 1px, transparent 1px),
                          linear-gradient(90deg, rgba(160,114,10,0.04) 1px, transparent 1px)`,
        backgroundSize: "60px 60px",
      }} />

      <div className="contact-container" style={{ maxWidth: 1100, margin: "0 auto" }}>

        {/* Header */}
        <div ref={headRef} className="reveal" style={{ textAlign: "center", marginBottom: "5rem" }}>
          <p style={{
            fontSize: "0.7rem", letterSpacing: "0.25em",
            textTransform: "uppercase", color: "var(--gold)", marginBottom: "1.2rem",
          }}>
            Get in Touch
          </p>
          <h2 style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: "clamp(2.8rem, 6vw, 4.5rem)",
            fontWeight: 300, lineHeight: 1.05, color: "#ffffff",
          }}>
            Your journey{" "}
            <em style={{ fontStyle: "italic", color: "var(--gold)" }}>starts here.</em>
          </h2>
          <p style={{
            color: "rgba(255,255,255,0.6)", fontSize: "0.92rem",
            maxWidth: 420, margin: "1.5rem auto 0", lineHeight: 1.8,
          }}>
            Reach out for a confidential conversation. Sima Enat Demsew responds within one business day.
          </p>
        </div>

        {/* Two columns */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1.4fr", gap: "4rem", alignItems: "start" }} className="contact-grid">

          {/* Left info */}
          <div ref={leftRef} className="reveal-left" style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>

            {/* Contact rows */}
            {[
              { icon: MapPin, label: "Location", value: "Bole Road, Addis Ababa" },
              { icon: Phone, label: "Phone", value: "+251 911 000 000" },
              { icon: Mail, label: "Email", value: "simaenatdemsew@gmail.com" },
            ].map(({ icon: Icon, label, value }) => (
              <div key={label} style={{
                display: "flex", alignItems: "center", gap: "1rem",
                padding: "1.1rem 1.25rem",
                background: "var(--card-bg)",
                border: "1px solid var(--border)",
                borderRadius: 12,
                transition: "background 0.2s, border-color 0.2s",
              }}
                onMouseEnter={(e) => { e.currentTarget.style.borderColor = "var(--gold)"; }}
                onMouseLeave={(e) => { e.currentTarget.style.borderColor = "var(--border)"; }}
              >
                <div style={{
                  width: 38, height: 38, borderRadius: 10, flexShrink: 0,
                  background: "var(--icon-bg)",
                  border: "1px solid var(--icon-border)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  color: "var(--gold)",
                }}>
                  <Icon size={16} strokeWidth={1.5} />
                </div>
                <div>
                  <p style={{ fontSize: "0.65rem", letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--slate)" }}>
                    {label}
                  </p>
                  <p style={{ fontSize: "0.88rem", color: "var(--ink)", marginTop: "0.1rem" }}>{value}</p>
                </div>
                <ChevronRight size={14} style={{ marginLeft: "auto", color: "var(--slate)" }} />
              </div>
            ))}

            {/* Hours */}
            <div style={{
              padding: "1.5rem",
              background: "var(--card-bg)",
              border: "1px solid var(--border)",
              borderRadius: 12,
              marginTop: "0.5rem",
            }}>
              <p style={{ fontSize: "0.65rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "var(--gold)", marginBottom: "1rem" }}>
                Office Hours
              </p>
              {[
                ["Mon – Fri", "8:00 AM – 6:00 PM"],
                ["Saturday", "9:00 AM – 2:00 PM"],
                ["Sunday", "By appointment"],
              ].map(([day, time]) => (
                <div key={day} style={{
                  display: "flex", justifyContent: "space-between",
                  padding: "0.55rem 0",
                  borderBottom: "1px solid var(--border)",
                  fontSize: "0.85rem",
                }}>
                  <span style={{ color: "var(--slate)" }}>{day}</span>
                  <span style={{ color: "var(--ink)" }}>{time}</span>
                </div>
              ))}
            </div>

            {/* Socials */}
            <div style={{ display: "flex", gap: "0.6rem", marginTop: "0.5rem" }}>
              {SOCIALS.map(({ icon: Icon, href, label }) => (
                <a key={label} href={href} aria-label={label} style={{
                  flex: 1, height: 44, borderRadius: 10,
                  background: "var(--icon-bg)",
                  border: "1px solid var(--icon-border)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  color: "var(--gold)", textDecoration: "none",
                  transition: "all 0.2s",
                }}
                  onMouseEnter={(e) => { e.currentTarget.style.background = "var(--gold)"; e.currentTarget.style.color = "var(--deep)"; }}
                  onMouseLeave={(e) => { e.currentTarget.style.background = "var(--icon-bg)"; e.currentTarget.style.color = "var(--gold)"; }}
                >
                  <Icon size={16} strokeWidth={1.5} />
                </a>
              ))}
            </div>
          </div>

          {/* Right: form glass card */}
          <div ref={rightRef} className="reveal-right">
            <div className="contact-form-card" style={{
              background: "var(--card-bg)",
              border: "1px solid var(--border)",
              borderRadius: 20,
            }}>
              {sent ? (
                <div style={{ textAlign: "center", padding: "3rem 1rem", animation: "scaleIn 0.5s cubic-bezier(0.34,1.56,0.64,1)" }}>
                  <div style={{
                    width: 72, height: 72, borderRadius: "50%",
                    background: "linear-gradient(135deg, var(--gold), var(--gold-light))",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    margin: "0 auto 2rem",
                    boxShadow: "0 8px 32px rgba(184,134,11,0.3)",
                  }}>
                    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  </div>
                  <h3 style={{
                    fontFamily: "'Cormorant Garamond', serif",
                    fontSize: "2rem", fontWeight: 300,
                    color: "var(--ivory)", marginBottom: "0.75rem",
                  }}>
                    Message Sent
                  </h3>
                  <p style={{ color: "var(--text-muted)", fontSize: "0.88rem", lineHeight: 1.8 }}>
                    Sima Enat Demsew will be in touch within one business day.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>

                  {/* Matter pills */}
                  <div>
                    <p style={{ fontSize: "0.65rem", letterSpacing: "0.15em", textTransform: "uppercase", color: "var(--text-muted)", marginBottom: "0.75rem" }}>
                      Legal Matter
                    </p>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem" }}>
                      {MATTERS.map((m) => (
                        <button key={m} type="button" onClick={() => setForm({ ...form, matter: m })} style={{
                          padding: "0.35rem 0.9rem",
                          borderRadius: 999,
                          background: form.matter === m ? "var(--gold)" : "var(--icon-bg)",
                          border: `1px solid ${form.matter === m ? "var(--gold)" : "var(--icon-border)"}`,
                          color: form.matter === m ? "var(--deep)" : "var(--slate)",
                          fontSize: "0.78rem",
                          cursor: "pointer",
                          transition: "all 0.18s cubic-bezier(0.4,0,0.2,1)",
                          fontFamily: "'DM Sans', sans-serif",
                          fontWeight: form.matter === m ? 500 : 300,
                        }}>
                          {m}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Name + Email */}
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.75rem" }} className="form-row">
                    <FloatingField label="Full Name" name="name" value={form.name} onChange={(v) => setForm({ ...form, name: v })} required />
                    <FloatingField label="Email" name="email" type="email" value={form.email} onChange={(v) => setForm({ ...form, email: v })} required />
                  </div>

                  {/* Message */}
                  <FloatingField label="Message" name="message" value={form.message} onChange={(v) => setForm({ ...form, message: v })} multiline />

                  {/* Submit */}
                  <button type="submit" disabled={loading} style={{
                    marginTop: "0.5rem",
                    width: "100%", padding: "1rem",
                    borderRadius: 12,
                    background: loading ? "rgba(184,134,11,0.5)" : "var(--gold)",
                    border: "none", color: "var(--deep)",
                    fontSize: "0.88rem", fontWeight: 500,
                    letterSpacing: "0.08em", textTransform: "uppercase",
                    fontFamily: "'DM Sans', sans-serif",
                    cursor: loading ? "not-allowed" : "pointer",
                    transition: "all 0.2s cubic-bezier(0.4,0,0.2,1)",
                    display: "flex", alignItems: "center", justifyContent: "center", gap: "0.5rem",
                  }}
                    onMouseEnter={(e) => { if (!loading) { e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = "0 8px 24px rgba(184,134,11,0.35)"; } }}
                    onMouseLeave={(e) => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "none"; }}
                  >
                    {loading ? (
                      <>
                        <div style={{
                          width: 16, height: 16, borderRadius: "50%",
                          border: "2px solid rgba(0,0,0,0.2)",
                          borderTopColor: "var(--deep)",
                          animation: "spin 0.7s linear infinite",
                        }} />
                        Sending…
                      </>
                    ) : "Send Message"}
                  </button>

                  <p style={{ textAlign: "center", fontSize: "0.72rem", color: "var(--text-muted)" }}>
                    All communications are strictly confidential.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        .contact-container {
          padding: 7rem 2rem;
        }
        .contact-form-card {
          padding: 2.5rem;
        }
        @keyframes scaleIn {
          from { opacity: 0; transform: scale(0.85); }
          to   { opacity: 1; transform: scale(1); }
        }
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
        @media (max-width: 768px) {
          .contact-container {
            padding: 4rem 1.25rem;
          }
          .contact-form-card {
            padding: 1.5rem;
          }
          .contact-grid { grid-template-columns: 1fr !important; }
          .form-row { grid-template-columns: 1fr !important; }
        }
      `}} />
    </section>
  );
}
