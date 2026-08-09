"use client";

import { useEffect, useState } from "react";
import { Image, Heading, Type, Layout, Folder, Sparkles, Check } from "lucide-react";

export default function ContextStack() {
  const [step, setStep] = useState(0);

  useEffect(() => {
    // Check for prefers-reduced-motion
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mediaQuery.matches) {
      setStep(7); // Show final state immediately
      return;
    }

    // Sequentially show layers
    const intervals = [1000, 1000, 1000, 1000, 1000, 1200, 1500];
    let currentStep = 0;

    const runNext = () => {
      if (currentStep < intervals.length) {
        setStep(currentStep + 1);
        setTimeout(runNext, intervals[currentStep]);
        currentStep++;
      }
    };

    setTimeout(runNext, 500);
  }, []);

  return (
    <div className="context-stack-container" style={{ width: "100%", maxWidth: "480px" }}>
      {/* Layer 1: Image element */}
      <div className={`context-layer ${step >= 1 ? "visible" : ""}`}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", width: "32px", height: "32px", borderRadius: "6px", backgroundColor: "rgba(37, 99, 235, 0.1)", color: "var(--focus-blue)" }}>
          <Image size={18} />
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <span className="layer-label">Raw Element</span>
          <span className="layer-value" style={{ fontFamily: "var(--font-mono)", fontSize: "0.85rem" }}>
            &lt;img src=&quot;bread.jpg&quot;&gt;
          </span>
        </div>
      </div>

      {/* Layer 2: Filename context */}
      <div className={`context-layer ${step >= 2 ? "visible" : ""}`}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", width: "32px", height: "32px", borderRadius: "6px", backgroundColor: "#E5E7EB", color: "var(--slate)" }}>
          <Folder size={18} />
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <span className="layer-label">Image Filename</span>
          <span className="layer-value" style={{ fontFamily: "var(--font-mono)", fontSize: "0.85rem" }}>
            bread.jpg
          </span>
        </div>
      </div>

      {/* Layer 3: Heading context */}
      <div className={`context-layer ${step >= 3 ? "visible" : ""}`}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", width: "32px", height: "32px", borderRadius: "6px", backgroundColor: "#E5E7EB", color: "var(--slate)" }}>
          <Heading size={18} />
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <span className="layer-label">Nearby Heading</span>
          <span className="layer-value">Fresh Bread Daily</span>
        </div>
      </div>

      {/* Layer 4: Paragraph context */}
      <div className={`context-layer ${step >= 4 ? "visible" : ""}`}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", width: "32px", height: "32px", borderRadius: "6px", backgroundColor: "#E5E7EB", color: "var(--slate)" }}>
          <Type size={18} />
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <span className="layer-label">Nearby Paragraph</span>
          <span className="layer-value">Family bakery since 1985.</span>
        </div>
      </div>

      {/* Layer 5: Parent section */}
      <div className={`context-layer ${step >= 5 ? "visible" : ""}`}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", width: "32px", height: "32px", borderRadius: "6px", backgroundColor: "#E5E7EB", color: "var(--slate)" }}>
          <Layout size={18} />
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <span className="layer-label">Parent Container</span>
          <span className="layer-value" style={{ fontFamily: "var(--font-mono)", fontSize: "0.85rem" }}>
            section.hero
          </span>
        </div>
      </div>

      {/* Status Card: Understood context */}
      <div className={`context-status-card ${step >= 6 ? "visible" : ""}`} style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: "0.5rem",
        color: "var(--success-green)",
        borderColor: "var(--success-green)",
        fontWeight: 500
      }}>
        <Check size={18} strokeWidth={3} />
        <span>✓ Context understood</span>
      </div>

      {/* Output Card: Generated patch */}
      <div className={`card patch-card ${step >= 7 ? "visible" : ""}`}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1rem" }}>
          <span style={{ display: "flex", alignItems: "center", gap: "0.5rem", fontWeight: 600, color: "var(--success-green)" }}>
            <Sparkles size={16} />
            <span>Generated Patch</span>
          </span>
          <span style={{ fontSize: "0.8rem", color: "var(--slate)", fontFamily: "var(--font-mono)" }}>
            Confidence: 96%
          </span>
        </div>
        
        <div className="code-block" style={{ marginBottom: "1rem", fontSize: "0.8rem" }}>
          <span className="diff-removed" style={{ display: "block" }}>- &lt;img src=&quot;bread.jpg&quot;&gt;</span>
          <span className="diff-added" style={{ display: "block", marginTop: "4px" }}>+ &lt;img<br/>+   src=&quot;bread.jpg&quot;<br/>+   alt=&quot;Fresh artisan bread displayed in a bakery.&quot;<br/>+ &gt;</span>
        </div>

        <p style={{ fontSize: "0.85rem", color: "var(--slate)", margin: 0 }}>
          <strong>Reason:</strong> Generates descriptive alt text matching surrounding bakery headings and image file content.
        </p>
      </div>
    </div>
  );
}
