"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, CheckSquare } from "lucide-react";

export default function Nav() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header style={{
      borderBottom: "1px solid var(--border-color)",
      position: "sticky",
      top: 0,
      backgroundColor: "var(--canvas)",
      zIndex: 100
    }}>
      <div className="container" style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        height: "4.5rem"
      }}>
        {/* Logo */}
        <Link href="/" style={{
          display: "flex",
          alignItems: "center",
          gap: "0.5rem",
          textDecoration: "none",
          color: "var(--ink)",
          fontWeight: 600,
          fontFamily: "var(--font-serif)",
          fontSize: "1.25rem"
        }}>
          <CheckSquare size={20} strokeWidth={2.5} style={{ color: "var(--focus-blue)" }} />
          <span>Accessibility AI</span>
        </Link>

        {/* Desktop Nav Links */}
        <nav style={{ display: "none" }} className="desktop-nav">
          <ul style={{
            display: "flex",
            listStyle: "none",
            gap: "2.5rem",
            alignItems: "center"
          }}>
            <li><a href="#how-it-thinks" className="nav-link">How It Works</a></li>
            <li><a href="#demo" className="nav-link">Demo</a></li>
            <li><a href="#pricing" className="nav-link">Pricing</a></li>
            <li>
              <a 
                href="https://github.com" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="nav-link"
              >
                GitHub
              </a>
            </li>
            <li>
              <Link href="/dashboard" className="btn btn-primary" style={{ padding: "0.5rem 1rem" }}>
                Start Scan
              </Link>
            </li>
          </ul>
        </nav>

        {/* Mobile Menu Button */}
        <button 
          onClick={() => setIsOpen(!isOpen)} 
          style={{
            background: "none",
            border: "none",
            cursor: "pointer",
            color: "var(--ink)",
            display: "block"
          }}
          className="mobile-toggle"
          aria-label="Toggle menu"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {isOpen && (
        <div style={{
          borderTop: "1px solid var(--border-color)",
          backgroundColor: "var(--canvas)",
          padding: "1.5rem"
        }} className="mobile-menu">
          <ul style={{
            display: "flex",
            flexDirection: "column",
            gap: "1.5rem",
            listStyle: "none"
          }}>
            <li><a href="#how-it-thinks" onClick={() => setIsOpen(false)} style={{ textDecoration: "none", color: "var(--ink)" }}>How It Works</a></li>
            <li><a href="#demo" onClick={() => setIsOpen(false)} style={{ textDecoration: "none", color: "var(--ink)" }}>Demo</a></li>
            <li><a href="#pricing" onClick={() => setIsOpen(false)} style={{ textDecoration: "none", color: "var(--ink)" }}>Pricing</a></li>
            <li>
              <a 
                href="https://github.com" 
                target="_blank" 
                rel="noopener noreferrer" 
                style={{ textDecoration: "none", color: "var(--ink)" }}
              >
                GitHub
              </a>
            </li>
            <li>
              <Link 
                href="/dashboard" 
                onClick={() => setIsOpen(false)} 
                className="btn btn-primary" 
                style={{ display: "block", textAlign: "center" }}
              >
                Start Scan
              </Link>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
