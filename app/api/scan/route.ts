import { randomUUID } from "node:crypto";
import { NextResponse } from "next/server";
import { db } from "@/database/db";
import { runScan } from "@/scanner/playwright";
import { normalizeScanUrl } from "@/scanner/scan-url";
import { auditScore, resultStatus } from "@/scanner/audit-score";
import { newestScansFirst } from "@/scanner/scan-history";

// POST /api/scan - triggers website scan
export async function POST(request: Request) {
  try {
    let targetUrl: string;
    try {
      const body = await request.json();
      targetUrl = normalizeScanUrl(body?.url);
    } catch {
      return NextResponse.json(
        { error: "Enter a valid HTTP or HTTPS website URL without credentials" },
        { status: 400 }
      );
    }

    // Persist a single ID before starting the background job so polling
    // always refers to the same record as the scanner.
    const scanId = randomUUID();
    db.addWebsite({
      id: scanId,
      url: targetUrl,
      created_at: new Date().toISOString(),
      owner_id: "demo-user",
      status: "scanning",
      mode: process.env.SCAN_DEMO_MODE === "true" ? "demo" : "live",
    });

    void runScan(targetUrl, scanId).then(result => {
      db.updateWebsiteStatus(scanId, "complete");
      console.log("[API] Scan completed:", scanId, result.score);
    }).catch(err => {
      console.error("[API] Scan failed:", scanId, err);
      db.updateWebsiteStatus(scanId, "failed");
    });

    return NextResponse.json({ scanId });
  } catch (error: any) {
    console.error("Scan trigger API failed:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}

// GET /api/scan - lists all scanned websites
export async function GET() {
  try {
    const websites = newestScansFirst(db.getWebsites());
    // Gather statistics for each website
    const pages = db.getPages();
    const issues = db.getIssues();

    const results = websites.map((w) => {
      const sitePages = pages.filter((p) => p.website_id === w.id);
      const pageIds = sitePages.map((p) => p.id);
      const siteIssues = issues.filter((i) => pageIds.includes(i.page_id));
      
      const criticalCount = siteIssues.filter((i) => i.severity === "critical").length;
      const warningCount = siteIssues.filter((i) => i.severity === "warning").length;
      const passedCount = siteIssues.filter((i) => i.severity === "passed").length;

      const status = resultStatus(w.status, sitePages.length > 0);
      const score = auditScore(status, siteIssues);

      return {
        id: w.id,
        url: w.url,
        created_at: w.created_at,
        status,
        mode: w.mode,
        score,
        critical: criticalCount,
        warning: warningCount,
        passed: passedCount
      };
    });

    return NextResponse.json(results);
  } catch (error) {
    return NextResponse.json({ error: "Failed to list scans" }, { status: 500 });
  }
}
