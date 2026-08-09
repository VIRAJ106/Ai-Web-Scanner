import Link from "next/link";
import { CheckSquare } from "lucide-react";

export default function Footer() {
  return (
    <footer style={{
      borderTop: "1px solid var(--border-color)",
      backgroundColor: "var(--canvas)",
      padding: "4rem 0 3rem 0",
      marginTop: "auto"
    }}>
      <div className="container">
        <div style={{
          display: "flex",
          flexDirection: "column",
          gap: "2rem",
          justifyContent: "space-between",
          alignItems: "flex-start"
        }} className="footer-layout">
          
          {/* Logo & Info */}
          <div>
            <div style={{
              display: "flex",
              alignItems: "center",
              gap: "0.5rem",
              fontFamily: "var(--font-serif)",
              fontWeight: 600,
              fontSize: "1.1rem",
              marginBottom: "0.75rem"
            }}>
              <CheckSquare size={18} strokeWidth={2.5} style={{ color: "var(--focus-blue)" }} />
              <span>Accessibility AI</span>
            </div>
            <p className="text-muted" style={{ fontSize: "0.9rem", maxWidth: "300px", marginBottom: 0 }}>
              The AI-powered accessibility engineer that scans context, understands code, and generates fixes.
            </p>
          </div>

          {/* Links Grid */}
          <nav style={{
            display: "grid",
            gridTemplateColumns: "repeat(2, 1fr)",
            gap: "2.5rem"
          }} className="footer-links">
            <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
              <span style={{ fontSize: "0.75rem", fontFamily: "var(--font-mono)", textTransform: "uppercase", letterSpacing: "0.05em", color: "var(--slate)" }}>
                Product
              </span>
              <a href="#how-it-thinks" className="footer-link">How It Works</a>
              <Link href="/dashboard" className="footer-link">Scanner</Link>
              <a href="#pricing" className="footer-link">Pricing</a>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
              <span style={{ fontSize: "0.75rem", fontFamily: "var(--font-mono)", textTransform: "uppercase", letterSpacing: "0.05em", color: "var(--slate)" }}>
                Resource
              </span>
              <a href="#" className="footer-link">Documentation</a>
              <a href="#" className="footer-link">API Reference</a>
              <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="footer-link">GitHub</a>
            </div>
          </nav>
        </div>

        <div style={{
          borderTop: "1px solid var(--border-color)",
          marginTop: "3rem",
          paddingTop: "1.5rem",
          display: "flex",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: "1rem",
          fontSize: "0.85rem",
          color: "var(--slate)"
        }}>
          <span>&copy; {new Date().getFullYear()} Accessibility AI. All rights reserved.</span>
          <div style={{ display: "flex", gap: "1.5rem" }}>
            <a href="#" className="footer-link">Privacy Policy</a>
            <a href="#" className="footer-link">Terms of Service</a>
            <a href="#" className="footer-link">Contact</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
