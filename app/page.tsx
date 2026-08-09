import Link from "next/link";
import Nav from "./components/Nav";
import Footer from "./components/Footer";
import ContextStack from "./components/ContextStack";
import LiveReview from "./components/LiveReview";
import { 
  ArrowRight, 
  Layers, 
  Zap, 
  GitBranch, 
  Code, 
  Settings, 
  CheckCircle,
  Cpu
} from "lucide-react";

export default function Home() {
  return (
    <>
      <Nav />

      <main style={{ backgroundColor: "var(--canvas)" }}>
        
        {/* 1. HERO SECTION */}
        <section style={{ borderBottom: "1px solid var(--border-color)", padding: "5rem 0" }}>
          <div className="container">
            <div className="grid-2">
              <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
                <h1 style={{ fontFamily: "var(--font-serif)", fontWeight: 600, color: "var(--ink)" }}>
                  Accessibility,<br />
                  fixed with context.
                </h1>
                <p className="text-muted" style={{ fontSize: "1.15rem", maxWidth: "480px", margin: 0 }}>
                  Your website isn't just HTML. Our AI understands what every element means before generating production-ready accessibility fixes.
                </p>
                <div style={{ display: "flex", gap: "1rem", marginTop: "1rem" }}>
                  <Link href="/dashboard" className="btn btn-primary">
                    Start Free Scan
                  </Link>
                  <a href="#demo" className="btn btn-secondary">
                    Watch Demo
                  </a>
                </div>
              </div>
              <div style={{ display: "flex", justifyContent: "center", width: "100%" }}>
                <ContextStack />
              </div>
            </div>
          </div>
        </section>

        {/* 2. PROBLEM SECTION */}
        <section style={{ borderBottom: "1px solid var(--border-color)", backgroundColor: "var(--canvas)" }}>
          <div className="container" style={{ maxWidth: "800px" }}>
            <span style={{ fontSize: "0.75rem", fontFamily: "var(--font-mono)", textTransform: "uppercase", color: "var(--focus-blue)", display: "block", marginBottom: "0.75rem" }}>
              The Problem
            </span>
            <h2 style={{ fontSize: "2rem", marginBottom: "1.5rem" }}>
              Scanning is easy. Fixing is where projects stall.
            </h2>
            <p className="text-muted" style={{ fontSize: "1.05rem", lineHeight: "1.6" }}>
              Traditional accessibility tools check your code, point out hundreds of violations, and produce long audit reports. Then, they leave you to manually research the standards, write the fixes, and test each page.
            </p>
            
            <div style={{
              display: "grid",
              gridTemplateColumns: "1fr",
              gap: "2rem",
              marginTop: "3rem"
            }} className="problem-comparison">
              
              <div className="card-surface" style={{ padding: "1.5rem" }}>
                <h4 style={{ fontFamily: "var(--font-mono)", fontSize: "0.85rem", textTransform: "uppercase", color: "var(--slate)", marginBottom: "1rem" }}>
                  Traditional Workflow
                </h4>
                <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "0.75rem" }}>
                  <span className="mono-badge" style={{ backgroundColor: "#E5E7EB", padding: "0.25rem 0.5rem", borderRadius: "4px" }}>Website</span>
                  <ArrowRight size={14} className="text-muted" />
                  <span className="mono-badge" style={{ backgroundColor: "#FEE2E2", color: "var(--critical-red)", padding: "0.25rem 0.5rem", borderRadius: "4px" }}>Audit Report</span>
                  <ArrowRight size={14} className="text-muted" />
                  <span className="mono-badge" style={{ backgroundColor: "#E5E7EB", padding: "0.25rem 0.5rem", borderRadius: "4px" }}>Developer Manual Review</span>
                  <ArrowRight size={14} className="text-muted" />
                  <span className="mono-badge" style={{ backgroundColor: "#E5E7EB", padding: "0.25rem 0.5rem", borderRadius: "4px" }}>Manual Deploy</span>
                </div>
              </div>

              <div className="card-surface" style={{ padding: "1.5rem", borderLeft: "4px solid var(--focus-blue)" }}>
                <h4 style={{ fontFamily: "var(--font-mono)", fontSize: "0.85rem", textTransform: "uppercase", color: "var(--focus-blue)", marginBottom: "1rem" }}>
                  Accessibility AI Pipeline
                </h4>
                <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "0.75rem" }}>
                  <span className="mono-badge" style={{ backgroundColor: "#E5E7EB", padding: "0.25rem 0.5rem", borderRadius: "4px" }}>Website</span>
                  <ArrowRight size={14} className="text-muted" />
                  <span className="mono-badge" style={{ backgroundColor: "rgba(37,99,235,0.1)", color: "var(--focus-blue)", padding: "0.25rem 0.5rem", borderRadius: "4px" }}>Scan + Context Builder</span>
                  <ArrowRight size={14} className="text-muted" />
                  <span className="mono-badge" style={{ backgroundColor: "rgba(22,163,74,0.1)", color: "var(--success-green)", padding: "0.25rem 0.5rem", borderRadius: "4px" }}>Production Patch</span>
                  <ArrowRight size={14} className="text-muted" />
                  <span className="mono-badge" style={{ backgroundColor: "#E5E7EB", padding: "0.25rem 0.5rem", borderRadius: "4px" }}>Developer Approval</span>
                  <ArrowRight size={14} className="text-muted" />
                  <span className="mono-badge" style={{ backgroundColor: "#E5E7EB", padding: "0.25rem 0.5rem", borderRadius: "4px" }}>Instant Export</span>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* 3. HOW IT THINKS / CONTEXT BUILDER */}
        <section id="how-it-thinks">
          <div className="container">
            <div className="grid-2">
              <div>
                <span style={{ fontSize: "0.75rem", fontFamily: "var(--font-mono)", textTransform: "uppercase", color: "var(--focus-blue)", display: "block", marginBottom: "0.75rem" }}>
                  Technology
                </span>
                <h2 style={{ fontSize: "2rem" }}>How It Thinks</h2>
                <p className="text-muted" style={{ fontSize: "1.05rem" }}>
                  Most AI tools look at code in isolation. They see <code>&lt;img src=&quot;bread.jpg&quot;&gt;</code> and guess.
                </p>
                <p className="text-muted" style={{ fontSize: "1.05rem" }}>
                  Our <strong>Context Builder</strong> crawls the surrounding document tree. It gathers headings, sibling paragraphs, image filenames, and parent section roles to feed the AI reasoning engine. The result is a precise, context-aware accessibility fix.
                </p>
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                <div className="card-surface" style={{ display: "flex", gap: "1.25rem", alignItems: "flex-start" }}>
                  <Layers style={{ color: "var(--focus-blue)", marginTop: "0.25rem" }} />
                  <div>
                    <h5 style={{ fontWeight: 600, fontSize: "1.05rem", marginBottom: "0.25rem", fontFamily: "var(--font-serif)" }}>Context Graph Builder</h5>
                    <p style={{ fontSize: "0.9rem", color: "var(--slate)", margin: 0 }}>
                      Collects DOM trees, aria-roles, layout flow structure, and text content surrounding accessibility violations.
                    </p>
                  </div>
                </div>

                <div className="card-surface" style={{ display: "flex", gap: "1.25rem", alignItems: "flex-start" }}>
                  <Cpu style={{ color: "var(--focus-blue)", marginTop: "0.25rem" }} />
                  <div>
                    <h5 style={{ fontWeight: 600, fontSize: "1.05rem", marginBottom: "0.25rem", fontFamily: "var(--font-serif)" }}>Deterministic AI Reasoner</h5>
                    <p style={{ fontSize: "0.9rem", color: "var(--slate)", margin: 0 }}>
                      Leverages LLMs mapped with accessibility guidelines (WCAG 2.2 AA) to evaluate element intents and recommend fixes.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4. LIVE REVIEW (CENTERPIECE DEMO) */}
        <section style={{ backgroundColor: "var(--surface)" }}>
          <div className="container" style={{ textAlign: "center", marginBottom: "3rem" }}>
            <span style={{ fontSize: "0.75rem", fontFamily: "var(--font-mono)", textTransform: "uppercase", color: "var(--focus-blue)", display: "block", marginBottom: "0.75rem" }}>
              Interactive Demo
            </span>
            <h2 style={{ fontSize: "2rem", marginBottom: "1rem" }}>Live Issue Review</h2>
            <p className="text-muted" style={{ maxWidth: "600px", margin: "0 auto", fontSize: "1.05rem" }}>
              Experience the core product workflow. Review the violations detected below, examine the suggested patches, and approve them.
            </p>
          </div>
          <div className="container">
            <LiveReview />
          </div>
        </section>

        {/* 5. FRAMEWORK SUPPORT */}
        <section>
          <div className="container">
            <div style={{ textAlign: "center", marginBottom: "4rem" }}>
              <span style={{ fontSize: "0.75rem", fontFamily: "var(--font-mono)", textTransform: "uppercase", color: "var(--focus-blue)", display: "block", marginBottom: "0.75rem" }}>
                Integrations
              </span>
              <h2 style={{ fontSize: "2rem", marginBottom: "1rem" }}>Framework Support</h2>
              <p className="text-muted" style={{ maxWidth: "600px", margin: "0 auto", fontSize: "1.05rem" }}>
                Export patches natively formatted for your stack.
              </p>
            </div>

            <div style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
              gap: "1.5rem"
            }}>
              
              <div className="card" style={{ display: "flex", gap: "1rem", alignItems: "center", padding: "1.25rem 1.5rem" }}>
                <Code style={{ color: "var(--focus-blue)" }} />
                <div>
                  <h5 style={{ fontWeight: 600, margin: 0 }}>HTML Patches</h5>
                  <span style={{ fontSize: "0.75rem", fontFamily: "var(--font-mono)", color: "var(--success-green)" }}>✓ Live</span>
                </div>
              </div>

              <div className="card" style={{ display: "flex", gap: "1rem", alignItems: "center", padding: "1.25rem 1.5rem" }}>
                <Zap style={{ color: "var(--focus-blue)" }} />
                <div>
                  <h5 style={{ fontWeight: 600, margin: 0 }}>React / Next.js</h5>
                  <span style={{ fontSize: "0.75rem", fontFamily: "var(--font-mono)", color: "var(--success-green)" }}>✓ Live</span>
                </div>
              </div>

              <div className="card" style={{ display: "flex", gap: "1rem", alignItems: "center", padding: "1.25rem 1.5rem" }}>
                <GitBranch style={{ color: "var(--slate)" }} />
                <div>
                  <h5 style={{ fontWeight: 600, margin: 0 }}>GitHub PRs</h5>
                  <span style={{ fontSize: "0.75rem", fontFamily: "var(--font-mono)", color: "var(--slate)" }}>Coming Soon</span>
                </div>
              </div>

              <div className="card" style={{ display: "flex", gap: "1rem", alignItems: "center", padding: "1.25rem 1.5rem" }}>
                <Settings style={{ color: "var(--slate)" }} />
                <div>
                  <h5 style={{ fontWeight: 600, margin: 0 }}>WordPress / Webflow</h5>
                  <span style={{ fontSize: "0.75rem", fontFamily: "var(--font-mono)", color: "var(--slate)" }}>Coming Soon</span>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* 6. DASHBOARD PREVIEW */}
        <section style={{ backgroundColor: "var(--surface)" }}>
          <div className="container">
            <div className="grid-2">
              <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
                <span style={{ fontSize: "0.75rem", fontFamily: "var(--font-mono)", textTransform: "uppercase", color: "var(--focus-blue)", display: "block", marginBottom: "0.25rem" }}>
                  Product Preview
                </span>
                <h2 style={{ fontSize: "2rem", margin: 0 }}>Developer Dashboard</h2>
                <p className="text-muted" style={{ fontSize: "1.05rem", margin: 0 }}>
                  Manage multiple domains, track accessibility score trends, and inspect issues page by page. Approve fixes individually or export pull requests instantly.
                </p>
                <div>
                  <Link href="/dashboard" className="btn btn-secondary">
                    View Live Dashboard
                  </Link>
                </div>
              </div>

              {/* Mock Dashboard UI */}
              <div className="card" style={{ padding: "1.5rem", minWidth: "300px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: "1px solid var(--border-color)", paddingBottom: "1rem", marginBottom: "1rem" }}>
                  <div>
                    <h5 style={{ margin: 0, fontFamily: "var(--font-serif)", fontSize: "1.1rem" }}>bakery.com</h5>
                    <span style={{ fontSize: "0.75rem", color: "var(--slate)" }}>Recent Scan: Just now</span>
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", alignItems: "center", border: "1px solid var(--border-color)", padding: "0.5rem 0.75rem", borderRadius: "6px", backgroundColor: "var(--surface)" }}>
                    <span style={{ fontSize: "0.6rem", fontFamily: "var(--font-mono)", color: "var(--slate)", textTransform: "uppercase" }}>Score</span>
                    <span style={{ fontFamily: "var(--font-mono)", fontSize: "1.25rem", fontWeight: 600, color: "var(--success-green)" }}>92/100</span>
                  </div>
                </div>

                <div style={{ display: "flex", gap: "1.5rem", marginBottom: "1.5rem" }}>
                  <div>
                    <span style={{ fontSize: "0.65rem", fontFamily: "var(--font-mono)", textTransform: "uppercase", color: "var(--slate)" }}>Critical</span>
                    <h4 style={{ margin: 0, color: "var(--critical-red)", fontSize: "1.25rem" }}>2</h4>
                  </div>
                  <div>
                    <span style={{ fontSize: "0.65rem", fontFamily: "var(--font-mono)", textTransform: "uppercase", color: "var(--slate)" }}>Warnings</span>
                    <h4 style={{ margin: 0, color: "var(--warning-amber)", fontSize: "1.25rem" }}>14</h4>
                  </div>
                  <div>
                    <span style={{ fontSize: "0.65rem", fontFamily: "var(--font-mono)", textTransform: "uppercase", color: "var(--slate)" }}>Passed</span>
                    <h4 style={{ margin: 0, color: "var(--success-green)", fontSize: "1.25rem" }}>187</h4>
                  </div>
                </div>

                <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", border: "1px solid var(--border-color)", padding: "0.75rem 1rem", borderRadius: "6px" }}>
                    <div>
                      <span className="mono-badge badge-critical" style={{ fontSize: "0.7rem", padding: "0.15rem 0.35rem" }}>ALT TEXT</span>
                      <h6 style={{ margin: "0.25rem 0 0 0", fontSize: "0.85rem", fontWeight: 600 }}>Missing Alt Tag</h6>
                    </div>
                    <span className="mono-badge" style={{ fontSize: "0.75rem", backgroundColor: "var(--surface)", padding: "0.25rem 0.5rem", borderRadius: "4px" }}>Fix Suggested</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", border: "1px solid var(--border-color)", padding: "0.75rem 1rem", borderRadius: "6px" }}>
                    <div>
                      <span className="mono-badge badge-warning" style={{ fontSize: "0.7rem", padding: "0.15rem 0.35rem" }}>CONTRAST</span>
                      <h6 style={{ margin: "0.25rem 0 0 0", fontSize: "0.85rem", fontWeight: 600 }}>Contrast Ratio &lt; 4.5:1</h6>
                    </div>
                    <span className="mono-badge" style={{ fontSize: "0.75rem", backgroundColor: "var(--surface)", padding: "0.25rem 0.5rem", borderRadius: "4px" }}>Fix Suggested</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 7. AI CAPABILITIES */}
        <section>
          <div className="container" style={{ maxWidth: "800px" }}>
            <div style={{ textAlign: "center", marginBottom: "4rem" }}>
              <span style={{ fontSize: "0.75rem", fontFamily: "var(--font-mono)", textTransform: "uppercase", color: "var(--focus-blue)", display: "block", marginBottom: "0.75rem" }}>
                Capabilities
              </span>
              <h2 style={{ fontSize: "2rem", marginBottom: "1rem" }}>Intelligent Accessibility Engineering</h2>
              <p className="text-muted" style={{ fontSize: "1.05rem" }}>
                Accessibility AI goes beyond basic scanning to handle complex semantic adjustments.
              </p>
            </div>

            <div style={{
              display: "grid",
              gridTemplateColumns: "1fr",
              gap: "1.5rem"
            }} className="capabilities-list">
              
              <div style={{ display: "flex", gap: "1rem" }}>
                <CheckCircle size={18} style={{ color: "var(--success-green)", flexShrink: 0, marginTop: "0.25rem" }} />
                <div>
                  <h5 style={{ fontWeight: 600, fontSize: "1.05rem", fontFamily: "var(--font-serif)", marginBottom: "0.25rem" }}>Vague Link Text Rewriting</h5>
                  <p style={{ fontSize: "0.95rem", color: "var(--slate)", margin: 0 }}>Translates generic anchor wording like &quot;Click here&quot; or &quot;Learn more&quot; into accessible, descriptive links mapped to target URLs.</p>
                </div>
              </div>

              <div style={{ display: "flex", gap: "1rem" }}>
                <CheckCircle size={18} style={{ color: "var(--success-green)", flexShrink: 0, marginTop: "0.25rem" }} />
                <div>
                  <h5 style={{ fontWeight: 600, fontSize: "1.05rem", fontFamily: "var(--font-serif)", marginBottom: "0.25rem" }}>Descriptive Button Labels</h5>
                  <p style={{ fontSize: "0.95rem", color: "var(--slate)", margin: 0 }}>Detects icon-only buttons or ambiguous tags and writes appropriate accessible names or aria-labels.</p>
                </div>
              </div>

              <div style={{ display: "flex", gap: "1rem" }}>
                <CheckCircle size={18} style={{ color: "var(--success-green)", flexShrink: 0, marginTop: "0.25rem" }} />
                <div>
                  <h5 style={{ fontWeight: 600, fontSize: "1.05rem", fontFamily: "var(--font-serif)", marginBottom: "0.25rem" }}>Decorative Image Isolation</h5>
                  <p style={{ fontSize: "0.95rem", color: "var(--slate)", margin: 0 }}>Smart heuristic evaluations isolate purely decorational background graphics and assign empty alt strings (<code>alt=&quot;&quot;</code>) to declutter screen reader flows.</p>
                </div>
              </div>

              <div style={{ display: "flex", gap: "1rem" }}>
                <CheckCircle size={18} style={{ color: "var(--success-green)", flexShrink: 0, marginTop: "0.25rem" }} />
                <div>
                  <h5 style={{ fontWeight: 600, fontSize: "1.05rem", fontFamily: "var(--font-serif)", marginBottom: "0.25rem" }}>Confidence Estimator</h5>
                  <p style={{ fontSize: "0.95rem", color: "var(--slate)", margin: 0 }}>Calculates reliability bounds for every suggestion, allowing developers to auto-approve high-confidence patches.</p>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* 8. PRICING */}
        <section id="pricing" style={{ backgroundColor: "var(--surface)" }}>
          <div className="container">
            <div style={{ textAlign: "center", marginBottom: "4rem" }}>
              <span style={{ fontSize: "0.75rem", fontFamily: "var(--font-mono)", textTransform: "uppercase", color: "var(--focus-blue)", display: "block", marginBottom: "0.75rem" }}>
                Pricing Plans
              </span>
              <h2 style={{ fontSize: "2rem", marginBottom: "1rem" }}>Simple, transparent tiers</h2>
              <p className="text-muted" style={{ maxWidth: "600px", margin: "0 auto", fontSize: "1.05rem" }}>
                Start scanning for free, and unlock code exports when you are ready.
              </p>
            </div>

            <div style={{
              display: "grid",
              gridTemplateColumns: "1fr",
              gap: "2rem"
            }} className="pricing-grid">
              
              {/* Free */}
              <div className="card" style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
                <div>
                  <span style={{ fontSize: "0.75rem", fontFamily: "var(--font-mono)", textTransform: "uppercase", color: "var(--slate)" }}>Free</span>
                  <h4 style={{ fontSize: "2rem", margin: "0.5rem 0 0 0", fontFamily: "var(--font-serif)" }}>$0</h4>
                </div>
                <p style={{ fontSize: "0.9rem", color: "var(--slate)", margin: 0 }}>Single-page compliance audits and basic code suggestion previews.</p>
                <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "0.5rem", fontSize: "0.9rem", marginTop: "1rem" }}>
                  <li>✓ 1 Active Domain</li>
                  <li>✓ axe-core Scans</li>
                  <li>✓ Suggestion Previews</li>
                  <li style={{ color: "var(--slate)", textDecoration: "line-through" }}>✗ Code Patches Export</li>
                </ul>
                <Link href="/dashboard" className="btn btn-secondary" style={{ marginTop: "auto" }}>
                  Get Started
                </Link>
              </div>

              {/* Pro */}
              <div className="card" style={{ display: "flex", flexDirection: "column", gap: "1.5rem", borderColor: "var(--focus-blue)", borderWidth: "2px" }}>
                <div>
                  <span style={{ fontSize: "0.75rem", fontFamily: "var(--font-mono)", textTransform: "uppercase", color: "var(--focus-blue)", fontWeight: 600 }}>Pro</span>
                  <h4 style={{ fontSize: "2rem", margin: "0.5rem 0 0 0", fontFamily: "var(--font-serif)" }}>$29<span style={{ fontSize: "1rem", color: "var(--slate)" }}>/mo</span></h4>
                </div>
                <p style={{ fontSize: "0.9rem", color: "var(--slate)", margin: 0 }}>Unlimited scans, code exports, and monitoring checks.</p>
                <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "0.5rem", fontSize: "0.9rem", marginTop: "1rem" }}>
                  <li>✓ Unlimited Scans</li>
                  <li>✓ HTML & React Code Exports</li>
                  <li>✓ Full Review Dashboard</li>
                  <li>✓ Weekly Audits</li>
                </ul>
                <Link href="/dashboard" className="btn btn-primary" style={{ marginTop: "auto" }}>
                  Start Free Trial
                </Link>
              </div>

              {/* Agency */}
              <div className="card" style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
                <div>
                  <span style={{ fontSize: "0.75rem", fontFamily: "var(--font-mono)", textTransform: "uppercase", color: "var(--slate)" }}>Agency</span>
                  <h4 style={{ fontSize: "2rem", margin: "0.5rem 0 0 0", fontFamily: "var(--font-serif)" }}>$199<span style={{ fontSize: "1rem", color: "var(--slate)" }}>/mo</span></h4>
                </div>
                <p style={{ fontSize: "0.9rem", color: "var(--slate)", margin: 0 }}>Multi-site management and white-labeled reports for engineering teams.</p>
                <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "0.5rem", fontSize: "0.9rem", marginTop: "1rem" }}>
                  <li>✓ 50 Domains</li>
                  <li>✓ White-Label Reports</li>
                  <li>✓ Multi-User Team Roles</li>
                  <li>✓ Shared Workspace</li>
                </ul>
                <Link href="/dashboard" className="btn btn-secondary" style={{ marginTop: "auto" }}>
                  Contact Sales
                </Link>
              </div>

            </div>
          </div>
        </section>

        {/* 9. FINAL CTA */}
        <section style={{ textAlign: "center", padding: "8rem 0" }}>
          <div className="container" style={{ maxWidth: "600px" }}>
            <h2 style={{ fontFamily: "var(--font-serif)", fontSize: "2.5rem", marginBottom: "1rem" }}>
              Accessibility,<br />fixed with context.
            </h2>
            <p className="text-muted" style={{ fontSize: "1.15rem", marginBottom: "2rem" }}>
              Start your first compliance scan today and let AI write your accessibility patches.
            </p>
            <Link href="/dashboard" className="btn btn-primary" style={{ padding: "1rem 2rem", fontSize: "1.05rem" }}>
              Start Scanning Now
            </Link>
          </div>
        </section>

      </main>

      <Footer />
    </>
  );
}
