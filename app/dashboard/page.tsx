"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Nav from "../components/Nav";
import Footer from "../components/Footer";
import { 
  Play, 
  ShieldAlert, 
  Check, 
  X, 
  Sparkles, 
  ExternalLink,
  Loader2,
  RefreshCw,
  CheckCircle,
  FileCode2
} from "lucide-react";
import { translateToReact } from "../../patches/react";

interface Issue {
  id: string;
  type: string;
  severity: "critical" | "warning" | "passed";
  selector: string;
  html: string;
  context: Record<string, any>;
  status: "open" | "resolved" | "ignored";
  fix: {
    id: string;
    old_code: string;
    new_code: string;
    confidence: number;
    reason: string;
    approved: boolean | null;
  } | null;
}

interface ScanData {
  status: "pending" | "scanning" | "complete" | "failed";
  mode?: "live" | "demo";
  websiteUrl: string;
  pageTitle: string;
  score: number | null;
  issues: Issue[];
}

export default function Dashboard() {
  const [urlInput, setUrlInput] = useState("");
  const [activeScanId, setActiveScanId] = useState<string | null>(null);
  const [scanData, setScanData] = useState<ScanData | null>(null);
  const [loading, setLoading] = useState(false);
  const [startError, setStartError] = useState("");
  const [scanningStatus, setScanningStatus] = useState<string>("");
  const [selectedIssue, setSelectedIssue] = useState<Issue | null>(null);
  const [recentScans, setRecentScans] = useState<any[]>([]);
  const [exportFormat, setExportFormat] = useState<"html" | "react">("html");

  // Fetch recent scans on mount
  useEffect(() => {
    fetchRecentScans();
  }, []);

  const fetchRecentScans = async () => {
    try {
      const res = await fetch("/api/scan");
      if (res.ok) {
        const data = await res.json();
        setRecentScans(data);
        
        // Auto-select the most recent scan if there is one
        if (data.length > 0 && !activeScanId) {
          loadScanDetails(data[0].id);
        }
      }
    } catch (err) {
      console.error("Failed to load recent scans:", err);
    }
  };

  const loadScanDetails = async (scanId: string) => {
    setActiveScanId(scanId);
    setLoading(true);
    try {
      const res = await fetch(`/api/scan/${scanId}`);
      if (res.ok) {
        const data = await res.json();
        setScanData(data);
        
        // Auto-select first issue for convenience
        if (data.issues && data.issues.length > 0) {
          setSelectedIssue(data.issues[0]);
        } else {
          setSelectedIssue(null);
        }
      }
    } catch (err) {
      console.error("Failed to load scan details:", err);
    } finally {
      setLoading(false);
    }
  };

  // Poll for scanning completion
  useEffect(() => {
    if (!activeScanId || scanData?.status === "complete" || scanData?.status === "failed") return;

    let intervalId: NodeJS.Timeout;

    const checkStatus = async () => {
      try {
        const res = await fetch(`/api/scan/${activeScanId}`);
        if (res.ok) {
          const data = await res.json();
          setScanData(data);
          
          if (data.status === "complete" || data.status === "failed") {
            clearInterval(intervalId);
            fetchRecentScans();
            if (data.issues && data.issues.length > 0) {
              setSelectedIssue(data.issues[0]);
            }
          } else {
            // Cycle through status strings for visual feedback
            const statuses = [
              "Initializing crawler...",
              "Loading Playwright head...",
              "Auditing WCAG rules (axe-core)...",
              "Assembling context graph...",
              "Generating AI patches..."
            ];
            const randomStatus = statuses[Math.floor(Math.random() * statuses.length)];
            setScanningStatus(randomStatus);
          }
        }
      } catch (err) {
        console.error("Error polling scan status:", err);
      }
    };

    intervalId = setInterval(checkStatus, 2000);
    return () => clearInterval(intervalId);
  }, [activeScanId, scanData?.status]);

  const handleStartScan = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!urlInput.trim()) return;

    setLoading(true);
    setStartError("");
    setActiveScanId(null);
    setScanData(null);
    setSelectedIssue(null);
    setScanningStatus("Enqueuing website...");

    try {
      const res = await fetch("/api/scan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url: urlInput }),
      });

      if (res.ok) {
        const { scanId } = await res.json();
        setActiveScanId(scanId);
        setScanData({
          status: "scanning",
          websiteUrl: urlInput,
          pageTitle: "Scanning...",
          score: null,
          issues: []
        });
      } else {
        const data = await res.json().catch(() => ({}));
        setStartError(data.error || "Failed to start scan.");
      }
    } catch (err) {
      console.error("Failed to start scan:", err);
      setStartError("Failed to initiate scan.");
    } finally {
      setLoading(false);
    }
  };

  const handleDecision = async (issueId: string, approved: boolean) => {
    if (!scanData || !selectedIssue?.fix) return;
    
    const decisionEndpoint = approved ? "approve" : "reject";
    const fixId = selectedIssue.fix.id;

    try {
      const res = await fetch(`/api/fixes/${fixId}/${decisionEndpoint}`, {
        method: "POST",
      });

      if (res.ok) {
        // Refresh local scan details to reflect changes
        loadScanDetails(activeScanId!);
      }
    } catch (err) {
      console.error(`Failed to ${decisionEndpoint} fix:`, err);
    }
  };

  // Helper counters
  const criticalIssuesCount = scanData?.issues.filter(i => i.severity === "critical" && i.status === "open").length || 0;
  const warningIssuesCount = scanData?.issues.filter(i => i.severity === "warning" && i.status === "open").length || 0;
  const resolvedIssuesCount = scanData?.issues.filter(i => i.status === "resolved").length || 0;

  return (
    <>
      <Nav />

      <main style={{ minHeight: "80vh", backgroundColor: "var(--canvas)", padding: "3rem 0" }}>
        <div className="container">
          
          {/* Header & Trigger Scan Input */}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "2rem", marginBottom: "3rem" }}>
            <div>
              <h2 style={{ fontFamily: "var(--font-serif)", fontSize: "2rem", margin: 0 }}>Compliance Dashboard</h2>
              <p className="text-muted" style={{ fontSize: "0.95rem", margin: "0.25rem 0 0 0" }}>
                Scan, review, and export production-ready accessibility patches.
              </p>
            </div>
            
            <form onSubmit={handleStartScan} style={{ display: "flex", gap: "0.5rem", width: "100%", maxWidth: "480px" }}>
              <input
                type="text"
                placeholder="Enter domain (e.g. bakery.com)"
                value={urlInput}
                onChange={(e) => setUrlInput(e.target.value)}
                style={{
                  flexGrow: 1,
                  padding: "0.75rem 1rem",
                  borderRadius: "var(--border-radius)",
                  border: "1px solid var(--border-color)",
                  fontFamily: "var(--font-sans)",
                  fontSize: "0.95rem"
                }}
              />
              <button 
                type="submit" 
                className="btn btn-primary" 
                style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}
                disabled={loading || scanData?.status === "scanning"}
              >
                {loading || scanData?.status === "scanning" ? (
                  <Loader2 size={16} className="animate-spin" />
                ) : (
                  <Play size={16} fill="white" />
                )}
                <span>Scan URL</span>
              </button>
            </form>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: "2rem" }} className="dashboard-grid">
            
            {/* LEFT COLUMN: Scan selection & issue lists */}
            <div style={{ display: "flex", flexDirection: "column", gap: "2rem" }}>
              
              {/* Recent Scans list */}
              <div className="card-surface" style={{ padding: "1.25rem" }}>
                <span style={{ fontSize: "0.7rem", fontFamily: "var(--font-mono)", textTransform: "uppercase", color: "var(--slate)", display: "block", marginBottom: "0.75rem" }}>
                  Domains Audited
                </span>
                
                {recentScans.length === 0 ? (
                  <p style={{ fontSize: "0.9rem", color: "var(--slate)", margin: 0 }}>No scanned domains yet.</p>
                ) : (
                  <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                    {recentScans.map((site) => (
                      <button
                        key={site.id}
                        onClick={() => loadScanDetails(site.id)}
                        style={{
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "center",
                          width: "100%",
                          padding: "0.6rem 0.8rem",
                          border: "1px solid",
                          borderColor: activeScanId === site.id ? "var(--focus-blue)" : "var(--border-color)",
                          borderRadius: "6px",
                          backgroundColor: activeScanId === site.id ? "var(--canvas)" : "transparent",
                          cursor: "pointer",
                          textAlign: "left"
                        }}
                      >
                        <div>
                          <strong style={{ fontSize: "0.9rem", display: "block" }}>{site.url.replace(/^https?:\/\//i, "")}</strong>
                          <span style={{ fontSize: "0.7rem", color: "var(--slate)" }}>
                            {new Date(site.created_at).toLocaleDateString()}
                            {site.mode === "demo" ? " / Demo" : ""}
                          </span>
                        </div>
                        <span style={{
                          fontFamily: "var(--font-mono)",
                          fontSize: "0.85rem",
                          fontWeight: 600,
                          color: site.status === "failed" || site.score === null
                            ? "var(--slate)"
                            : site.score > 90 ? "var(--success-green)" : "var(--warning-amber)"
                        }}>
                          {site.status === "failed" ? "Failed" :
                            site.status === "scanning" ? "Scanning" : site.score + "/100"}
                        </span>
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Status / Loading details */}
              {scanData?.status === "scanning" && (
                <div className="card" style={{ textAlign: "center", padding: "3rem 1.5rem" }}>
                  <Loader2 size={32} className="animate-spin" style={{ color: "var(--focus-blue)", margin: "0 auto 1rem auto" }} />
                  <h4 style={{ fontFamily: "var(--font-serif)", fontSize: "1.25rem", marginBottom: "0.5rem" }}>Scanning Domain</h4>
                  <p className="code-text" style={{ fontSize: "0.85rem", color: "var(--slate)", margin: 0 }}>
                    {scanningStatus}
                  </p>
                </div>
              )}

              {/* Stats overview */}
              {startError && <p role="alert">{startError}</p>}

              {scanData?.mode === "demo" && (
                <p role="status">Demo mode: synthetic findings, not a real website audit.</p>
              )}

              {scanData?.status === "failed" && (
                <p role="alert">Scan failed. Check the server logs and try again.</p>
              )}

              {scanData?.status === "complete" && (
                <div className="card" style={{ padding: "1.5rem" }}>
                  
                  {/* Title & Score */}
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: "1px solid var(--border-color)", paddingBottom: "1.25rem", marginBottom: "1.25rem" }}>
                    <div>
                      <h3 style={{ margin: 0, fontSize: "1.35rem" }}>{scanData.pageTitle}</h3>
                      <a href={scanData.websiteUrl} target="_blank" rel="noopener noreferrer" style={{ display: "inline-flex", alignItems: "center", gap: "0.25rem", fontSize: "0.85rem", color: "var(--focus-blue)", textDecoration: "none", marginTop: "0.25rem" }}>
                        <span>{scanData.websiteUrl}</span>
                        <ExternalLink size={12} />
                      </a>
                    </div>
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", border: "1px solid var(--border-color)", padding: "0.6rem 1rem", borderRadius: "6px", backgroundColor: "var(--surface)" }}>
                      <span style={{ fontSize: "0.65rem", fontFamily: "var(--font-mono)", color: "var(--slate)", textTransform: "uppercase" }}>WCAG SCORE</span>
                      <span style={{ fontFamily: "var(--font-mono)", fontSize: "1.5rem", fontWeight: 600, color: scanData.score !== null && scanData.score > 90 ? "var(--success-green)" : "var(--warning-amber)" }}>
                        {scanData.score === null ? "Unavailable" : scanData.score + "/100"}
                      </span>
                    </div>
                  </div>

                  {/* Summary Counters */}
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "1rem", marginBottom: "1.5rem" }}>
                    <div className="card-surface" style={{ padding: "0.75rem", textAlign: "center" }}>
                      <span style={{ fontSize: "0.65rem", fontFamily: "var(--font-mono)", textTransform: "uppercase", color: "var(--slate)" }}>CRITICAL</span>
                      <h4 style={{ margin: "0.25rem 0 0 0", color: "var(--critical-red)", fontSize: "1.35rem" }}>{criticalIssuesCount}</h4>
                    </div>
                    <div className="card-surface" style={{ padding: "0.75rem", textAlign: "center" }}>
                      <span style={{ fontSize: "0.65rem", fontFamily: "var(--font-mono)", textTransform: "uppercase", color: "var(--slate)" }}>WARNINGS</span>
                      <h4 style={{ margin: "0.25rem 0 0 0", color: "var(--warning-amber)", fontSize: "1.35rem" }}>{warningIssuesCount}</h4>
                    </div>
                    <div className="card-surface" style={{ padding: "0.75rem", textAlign: "center" }}>
                      <span style={{ fontSize: "0.65rem", fontFamily: "var(--font-mono)", textTransform: "uppercase", color: "var(--slate)" }}>RESOLVED</span>
                      <h4 style={{ margin: "0.25rem 0 0 0", color: "var(--success-green)", fontSize: "1.35rem" }}>{resolvedIssuesCount}</h4>
                    </div>
                  </div>

                  {/* Issues list details */}
                  <span style={{ fontSize: "0.75rem", fontFamily: "var(--font-mono)", textTransform: "uppercase", color: "var(--slate)", display: "block", marginBottom: "0.75rem" }}>
                    Audit Violations ({scanData.issues.length})
                  </span>

                  {scanData.issues.length === 0 ? (
                    <div style={{ textAlign: "center", padding: "2rem", color: "var(--success-green)" }}>
                      <CheckCircle size={32} style={{ margin: "0 auto 0.75rem auto" }} />
                      <h5 style={{ fontFamily: "var(--font-serif)", fontSize: "1.1rem" }}>Perfect compliance!</h5>
                      <p style={{ fontSize: "0.85rem", color: "var(--slate)" }}>No accessibility violations detected on this page.</p>
                    </div>
                  ) : (
                    <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                      {scanData.issues.map((issue) => {
                        const isSelected = selectedIssue?.id === issue.id;
                        return (
                          <button
                            key={issue.id}
                            onClick={() => setSelectedIssue(issue)}
                            style={{
                              display: "flex",
                              flexDirection: "column",
                              gap: "0.375rem",
                              width: "100%",
                              padding: "1rem",
                              border: "1px solid",
                              borderColor: isSelected ? "var(--focus-blue)" : "var(--border-color)",
                              borderRadius: "6px",
                              backgroundColor: isSelected ? "rgba(37,99,235,0.01)" : "var(--canvas)",
                              cursor: "pointer",
                              textAlign: "left"
                            }}
                          >
                            <div style={{ display: "flex", justifyContent: "space-between", width: "100%", alignItems: "center" }}>
                              <span className={`badge ${issue.severity === "critical" ? "badge-critical" : "badge-warning"}`} style={{ fontSize: "0.65rem", padding: "0.15rem 0.5rem" }}>
                                {issue.severity.toUpperCase()}
                              </span>
                              <span style={{ fontSize: "0.75rem", fontFamily: "var(--font-mono)", color: "var(--slate)" }}>
                                {issue.status.toUpperCase()}
                              </span>
                            </div>
                            <h5 style={{ fontSize: "0.95rem", margin: "0.25rem 0 0 0", fontFamily: "var(--font-serif)", color: "var(--ink)" }}>{issue.type}</h5>
                            <span className="code-text" style={{ fontSize: "0.75rem", color: "var(--slate)", textOverflow: "ellipsis", overflow: "hidden", whiteSpace: "nowrap", width: "100%" }}>
                              {issue.selector}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  )}

                </div>
              )}
            </div>

            {/* RIGHT COLUMN: Fix review details */}
            <div>
              {selectedIssue ? (
                <div className="card" style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
                  
                  {/* Issue title info */}
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", borderBottom: "1px solid var(--border-color)", paddingBottom: "1rem" }}>
                    <div>
                      <h4 style={{ margin: 0, fontSize: "1.35rem" }}>Review Patch</h4>
                      <span className="code-text" style={{ fontSize: "0.75rem", color: "var(--slate)" }}>
                        {selectedIssue.selector}
                      </span>
                    </div>
                    {selectedIssue.fix && (
                      <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end" }}>
                        <span style={{ fontSize: "0.65rem", fontFamily: "var(--font-mono)", color: "var(--slate)" }}>Confidence</span>
                        <span style={{ fontFamily: "var(--font-mono)", fontSize: "1.25rem", fontWeight: 600, color: "var(--success-green)" }}>
                          {selectedIssue.fix.confidence}%
                        </span>
                      </div>
                    )}
                  </div>

                  {/* HTML Context description */}
                  <div>
                    <span style={{ fontSize: "0.75rem", fontFamily: "var(--font-mono)", textTransform: "uppercase", color: "var(--slate)", display: "block", marginBottom: "0.5rem" }}>
                      Compiled Context Graph
                    </span>
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))", gap: "0.5rem" }}>
                      {Object.entries(selectedIssue.context).map(([key, val]) => (
                        <div key={key} className="card-surface" style={{ padding: "0.5rem 0.75rem", fontSize: "0.8rem" }}>
                          <span style={{ fontSize: "0.65rem", fontFamily: "var(--font-mono)", color: "var(--slate)", display: "block", textTransform: "uppercase" }}>
                            {key.replace("_", " ")}
                          </span>
                          <span style={{ fontWeight: 500, color: "var(--ink)", wordBreak: "break-all" }}>{String(val)}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* If decision exists */}
                  {selectedIssue.fix && selectedIssue.fix.approved !== null ? (
                    <div style={{
                      backgroundColor: selectedIssue.fix.approved ? "rgba(22, 163, 74, 0.05)" : "rgba(220, 38, 38, 0.05)",
                      border: "1px solid",
                      borderColor: selectedIssue.fix.approved ? "var(--success-green)" : "var(--critical-red)",
                      padding: "1.5rem",
                      borderRadius: "var(--border-radius)",
                      textAlign: "center"
                    }}>
                      <h5 style={{ fontFamily: "var(--font-serif)", fontSize: "1.1rem", color: selectedIssue.fix.approved ? "var(--success-green)" : "var(--critical-red)", margin: "0 0 0.5rem 0" }}>
                        {selectedIssue.fix.approved ? "✓ Fix Approved & Resolved" : "✗ Recommendation Ignored"}
                      </h5>
                      <p style={{ fontSize: "0.85rem", color: "var(--slate)", margin: 0 }}>
                        {selectedIssue.fix.approved 
                          ? "This code patch has been applied. Ready to be exported." 
                          : "This recommendation was rejected. AI reasoner will evaluate next sibling context."}
                      </p>
                      
                      {selectedIssue.fix.approved && (
                        <div style={{ marginTop: "1rem", borderTop: "1px solid rgba(22, 163, 74, 0.15)", paddingTop: "1rem" }}>
                          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.5rem" }}>
                            <span style={{ fontSize: "0.75rem", fontWeight: 600, color: "var(--success-green)" }}>
                              Production Export
                            </span>
                            <div style={{ display: "flex", gap: "0.5rem" }}>
                              <button 
                                onClick={() => setExportFormat("html")}
                                style={{
                                  background: "none",
                                  border: "none",
                                  cursor: "pointer",
                                  fontSize: "0.75rem",
                                  fontWeight: exportFormat === "html" ? 600 : 400,
                                  color: exportFormat === "html" ? "var(--focus-blue)" : "var(--slate)"
                                }}
                              >
                                HTML
                              </button>
                              <button 
                                onClick={() => setExportFormat("react")}
                                style={{
                                  background: "none",
                                  border: "none",
                                  cursor: "pointer",
                                  fontSize: "0.75rem",
                                  fontWeight: exportFormat === "react" ? 600 : 400,
                                  color: exportFormat === "react" ? "var(--focus-blue)" : "var(--slate)"
                                }}
                              >
                                React JSX
                              </button>
                            </div>
                          </div>
                          
                          <div className="code-block" style={{ fontSize: "0.8rem", textAlign: "left" }}>
                            <code>
                              {exportFormat === "html" 
                                ? selectedIssue.fix.new_code 
                                : translateToReact(selectedIssue.fix.new_code)}
                            </code>
                          </div>
                        </div>
                      )}
                    </div>
                  ) : (
                    /* Pending approval flow */
                    selectedIssue.fix && (
                      <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
                        {/* Diff blocks */}
                        <div>
                          <span style={{ fontSize: "0.75rem", fontFamily: "var(--font-mono)", textTransform: "uppercase", color: "var(--slate)", display: "block", marginBottom: "0.375rem" }}>
                            Original Code
                          </span>
                          <div className="code-block" style={{ fontSize: "0.8rem" }}>
                            <span className="diff-removed" style={{ display: "block" }}>- {selectedIssue.fix.old_code}</span>
                          </div>
                        </div>
                        <div>
                          <span style={{ fontSize: "0.75rem", fontFamily: "var(--font-mono)", textTransform: "uppercase", color: "var(--slate)", display: "block", marginBottom: "0.375rem" }}>
                            Suggested Patch
                          </span>
                          <div className="code-block" style={{ fontSize: "0.8rem" }}>
                            <span className="diff-added" style={{ display: "block" }}>+ {selectedIssue.fix.new_code}</span>
                          </div>
                        </div>

                        {/* Explanation Reason */}
                        <div className="card-surface" style={{ display: "flex", gap: "0.75rem", alignItems: "flex-start" }}>
                          <Sparkles size={16} style={{ color: "var(--focus-blue)", flexShrink: 0, marginTop: "0.25rem" }} />
                          <div>
                            <h6 style={{ margin: 0, fontSize: "0.85rem", fontWeight: 600 }}>Patch Reason</h6>
                            <p style={{ fontSize: "0.85rem", color: "var(--slate)", margin: "0.25rem 0 0 0" }}>
                              {selectedIssue.fix.reason}
                            </p>
                          </div>
                        </div>

                        {/* Decision Actions */}
                        <div style={{ display: "flex", justifyContent: "flex-end", gap: "1rem", marginTop: "0.5rem" }}>
                          <button
                            onClick={() => handleDecision(selectedIssue.id, false)}
                            className="btn btn-secondary"
                            style={{ display: "flex", alignItems: "center", gap: "0.5rem", padding: "0.6rem 1.25rem" }}
                          >
                            <X size={16} />
                            <span>Ignore Fix</span>
                          </button>
                          <button
                            onClick={() => handleDecision(selectedIssue.id, true)}
                            className="btn btn-primary"
                            style={{ display: "flex", alignItems: "center", gap: "0.5rem", padding: "0.6rem 1.25rem", backgroundColor: "var(--success-green)" }}
                          >
                            <Check size={16} />
                            <span>Approve Fix</span>
                          </button>
                        </div>
                      </div>
                    )
                  )}

                </div>
              ) : (
                <div className="card" style={{ textAlign: "center", padding: "6rem 2rem", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
                  <FileCode2 size={40} style={{ color: "var(--slate)", marginBottom: "1rem" }} />
                  <h4 style={{ fontFamily: "var(--font-serif)", fontSize: "1.25rem", marginBottom: "0.5rem" }}>No Issue Selected</h4>
                  <p className="text-muted" style={{ fontSize: "0.9rem", maxWidth: "300px", margin: 0 }}>
                    Select an audit violation from the list to inspect context graphs and apply accessibility fixes.
                  </p>
                </div>
              )}
            </div>

          </div>

        </div>
      </main>

      <Footer />
    </>
  );
}
