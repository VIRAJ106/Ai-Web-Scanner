"use client";

import { useState } from "react";
import { Check, X, ShieldAlert, Sparkles, RefreshCw } from "lucide-react";

interface DemoIssue {
  id: string;
  type: string;
  severity: "critical" | "warning";
  selector: string;
  old_code: string;
  new_code: string;
  reason: string;
  confidence: number;
}

const DEMO_ISSUES: DemoIssue[] = [
  {
    id: "demo-1",
    type: "Missing alternate text (Alt Text)",
    severity: "critical",
    selector: "main > section.hero > div.banner > img",
    old_code: '<img src="bread.jpg">',
    new_code: '<img src="bread.jpg" alt="Fresh artisan bread displayed in a bakery.">',
    reason: "Screen readers can now describe the image to visually impaired users.",
    confidence: 96,
  },
  {
    id: "demo-2",
    type: "Low color contrast ratio",
    severity: "warning",
    selector: "footer > div.contact > p",
    old_code: '<p style="color: #71717A; background-color: #F3F4F6;">Call us</p>',
    new_code: '<p style="color: #18181B; background-color: #FCFCFB; font-weight: 500;">Call us</p>',
    reason: "Adjusted styling to meet the WCAG AA minimum contrast ratio of 4.5:1.",
    confidence: 90,
  },
  {
    id: "demo-3",
    type: "Button missing accessible label",
    severity: "critical",
    selector: "header > nav > button.search",
    old_code: '<button class="btn-search"><svg>...</svg></button>',
    new_code: '<button class="btn-search" aria-label="Search site"><svg>...</svg></button>',
    reason: "Ensures screen readers announce the button's action instead of just calling it 'button'.",
    confidence: 94,
  }
];

export default function LiveReview() {
  const [activeTab, setActiveTab] = useState(0);
  const [decisions, setDecisions] = useState<Record<string, "approved" | "rejected" | null>>({
    "demo-1": null,
    "demo-2": null,
    "demo-3": null
  });

  const handleDecision = (id: string, state: "approved" | "rejected") => {
    setDecisions(prev => ({ ...prev, [id]: state }));
  };

  const handleReset = (id: string) => {
    setDecisions(prev => ({ ...prev, [id]: null }));
  };

  const activeIssue = DEMO_ISSUES[activeTab];
  const activeDecision = decisions[activeIssue.id];

  return (
    <div className="card" id="demo" style={{ width: "100%", maxWidth: "800px", margin: "0 auto" }}>
      {/* Tabs */}
      <div style={{
        display: "flex",
        borderBottom: "1px solid var(--border-color)",
        marginBottom: "1.5rem",
        overflowX: "auto",
        gap: "1.5rem"
      }}>
        {DEMO_ISSUES.map((issue, idx) => (
          <button
            key={issue.id}
            onClick={() => setActiveTab(idx)}
            style={{
              background: "none",
              border: "none",
              borderBottom: activeTab === idx ? "2px solid var(--focus-blue)" : "2px solid transparent",
              paddingBottom: "0.75rem",
              cursor: "pointer",
              fontFamily: "var(--font-sans)",
              fontWeight: 500,
              fontSize: "0.9rem",
              color: activeTab === idx ? "var(--focus-blue)" : "var(--slate)",
              whiteSpace: "nowrap",
              display: "flex",
              alignItems: "center",
              gap: "0.375rem"
            }}
          >
            <span style={{
              width: "6px",
              height: "6px",
              borderRadius: "50%",
              backgroundColor: issue.severity === "critical" ? "var(--critical-red)" : "var(--warning-amber)"
            }} />
            {issue.type.split(" (")[0]}
          </button>
        ))}
      </div>

      {/* Main Review Window */}
      {activeDecision === null ? (
        <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
          
          {/* Header */}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: "1rem" }}>
            <div>
              <span className={`badge ${activeIssue.severity === "critical" ? "badge-critical" : "badge-warning"}`} style={{ marginBottom: "0.5rem" }}>
                <ShieldAlert size={14} />
                <span>{activeIssue.severity === "critical" ? "Critical Violation" : "Warning"}</span>
              </span>
              <h4 style={{ fontSize: "1.25rem", margin: 0 }}>{activeIssue.type}</h4>
              <span className="code-text" style={{ fontSize: "0.8rem", color: "var(--slate)" }}>{activeIssue.selector}</span>
            </div>
            <div style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "flex-end"
            }}>
              <span style={{ fontSize: "0.75rem", fontFamily: "var(--font-mono)", textTransform: "uppercase", color: "var(--slate)" }}>
                Confidence Score
              </span>
              <span style={{
                fontFamily: "var(--font-mono)",
                fontSize: "1.5rem",
                fontWeight: 600,
                color: activeIssue.confidence > 90 ? "var(--success-green)" : "var(--focus-blue)"
              }}>
                {activeIssue.confidence}%
              </span>
            </div>
          </div>

          {/* Diffs */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: "1rem" }} className="diff-grid">
            <div>
              <span style={{ fontSize: "0.75rem", fontFamily: "var(--font-mono)", textTransform: "uppercase", color: "var(--slate)", display: "block", marginBottom: "0.375rem" }}>
                Current Code
              </span>
              <div className="code-block" style={{ fontSize: "0.85rem" }}>
                <span className="diff-removed" style={{ display: "block" }}>- {activeIssue.old_code}</span>
              </div>
            </div>
            <div>
              <span style={{ fontSize: "0.75rem", fontFamily: "var(--font-mono)", textTransform: "uppercase", color: "var(--slate)", display: "block", marginBottom: "0.375rem" }}>
                Suggested Patch
              </span>
              <div className="code-block" style={{ fontSize: "0.85rem" }}>
                <span className="diff-added" style={{ display: "block" }}>+ {activeIssue.new_code}</span>
              </div>
            </div>
          </div>

          {/* Reason */}
          <div className="card-surface" style={{ padding: "1rem 1.25rem" }}>
            <span style={{ display: "flex", alignItems: "center", gap: "0.375rem", fontSize: "0.85rem", fontWeight: 600, marginBottom: "0.25rem" }}>
              <Sparkles size={14} style={{ color: "var(--focus-blue)" }} />
              <span>Fix Explanation</span>
            </span>
            <p style={{ fontSize: "0.9rem", color: "var(--slate)", margin: 0 }}>
              {activeIssue.reason}
            </p>
          </div>

          {/* Actions */}
          <div style={{
            display: "flex",
            justifyContent: "flex-end",
            gap: "1rem",
            marginTop: "0.5rem"
          }}>
            <button
              onClick={() => handleDecision(activeIssue.id, "rejected")}
              className="btn btn-secondary"
              style={{
                display: "flex",
                alignItems: "center",
                gap: "0.5rem",
                padding: "0.6rem 1.25rem"
              }}
            >
              <X size={16} />
              <span>Reject Fix</span>
            </button>
            <button
              onClick={() => handleDecision(activeIssue.id, "approved")}
              className="btn btn-primary"
              style={{
                display: "flex",
                alignItems: "center",
                gap: "0.5rem",
                padding: "0.6rem 1.25rem",
                backgroundColor: "var(--success-green)"
              }}
            >
              <Check size={16} />
              <span>Approve Fix</span>
            </button>
          </div>

        </div>
      ) : (
        /* Action Result State */
        <div style={{
          padding: "3rem 1.5rem",
          textAlign: "center",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "1.25rem"
        }}>
          {activeDecision === "approved" ? (
            <>
              <div style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: "48px",
                height: "48px",
                borderRadius: "50%",
                backgroundColor: "rgba(22, 163, 74, 0.1)",
                color: "var(--success-green)"
              }}>
                <Check size={28} strokeWidth={2.5} />
              </div>
              <h4 style={{ fontFamily: "var(--font-serif)", fontSize: "1.5rem", margin: 0 }}>
                Fix Approved & Applied
              </h4>
              <p className="text-muted" style={{ fontSize: "0.95rem", maxWidth: "450px", margin: 0 }}>
                This patch has been integrated. Accessibility score improved from <strong style={{ color: "var(--ink)" }}>82/100</strong> to <strong style={{ color: "var(--success-green)" }}>92/100</strong>.
              </p>
            </>
          ) : (
            <>
              <div style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: "48px",
                height: "48px",
                borderRadius: "50%",
                backgroundColor: "rgba(220, 38, 38, 0.1)",
                color: "var(--critical-red)"
              }}>
                <X size={28} strokeWidth={2.5} />
              </div>
              <h4 style={{ fontFamily: "var(--font-serif)", fontSize: "1.5rem", margin: 0 }}>
                Fix Rejected
              </h4>
              <p className="text-muted" style={{ fontSize: "0.95rem", maxWidth: "450px", margin: 0 }}>
                AI recommendation dismissed. Accessibility AI will re-evaluate local page details and suggest an alternative solution.
              </p>
            </>
          )}

          <button
            onClick={() => handleReset(activeIssue.id)}
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              color: "var(--focus-blue)",
              fontFamily: "var(--font-sans)",
              fontSize: "0.85rem",
              fontWeight: 500,
              display: "flex",
              alignItems: "center",
              gap: "0.375rem",
              marginTop: "0.5rem"
            }}
          >
            <RefreshCw size={14} />
            <span>Reset Demo State</span>
          </button>
        </div>
      )}
    </div>
  );
}
