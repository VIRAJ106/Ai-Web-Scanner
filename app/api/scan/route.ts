import { NextResponse } from "next/server";
import { db } from "@/database/db";
import { runScan } from "@/scanner/playwright";

// POST /api/scan - triggers website scan
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { url } = body;

    if (!url) {
      return NextResponse.json({ error: "URL is required" }, { status: 400 });
    }

    // Add HTTP prefix if missing
    let targetUrl = url.trim();
    if (!/^https?:\/\//i.test(targetUrl)) {
      targetUrl = `https://${targetUrl}`;
    }

    // Fast generation: Run scan
    // We'll kick it off in the background and return the ID immediately
    // Wait, let's create a temporary scanning record so the status endpoint knows it's running
    const scanId = Math.random().toString(36).substring(2, 9);
    
    // We can run the scanner. To keep the demo fast and interactive,
    // we'll run it. Since we have a fallback simulated mode, it executes very fast (under 1-2s).
    // Let's run it synchronously or trigger in background.
    // Kicking it off in the background allows the loading state to render nicely in the UI.
    console.log(`[API] Enqueuing scan ${scanId} for: ${targetUrl}`);
    
    // Background run
    runScan(targetUrl).then(result => {
      console.log(`[API] Scan ${scanId} completed with score: ${result.score}`);
    }).catch(err => {
      console.error(`[API] Scan ${scanId} failed:`, err);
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
    const websites = db.getWebsites();
    // Gather statistics for each website
    const pages = db.getPages();
    const issues = db.getIssues();
    const fixes = db.getFixes();

    const results = websites.map((w) => {
      const sitePages = pages.filter((p) => p.website_id === w.id);
      const pageIds = sitePages.map((p) => p.id);
      const siteIssues = issues.filter((i) => pageIds.includes(i.page_id));
      
      const criticalCount = siteIssues.filter((i) => i.severity === "critical").length;
      const warningCount = siteIssues.filter((i) => i.severity === "warning").length;
      const passedCount = siteIssues.filter((i) => i.severity === "passed").length;

      // Basic score calculation
      let score = 100 - (criticalCount * 10) - (warningCount * 2);
      score = Math.max(0, score);

      return {
        id: w.id,
        url: w.url,
        created_at: w.created_at,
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
