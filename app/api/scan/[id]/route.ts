import { NextResponse } from "next/server";
import { db } from "@/database/db";

// GET /api/scan/[id] - retrieves scan status and results
export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    // We mapped scanId as the website.id
    const website = db.getWebsite(id);

    if (!website) {
      return NextResponse.json({ status: "pending", score: 100, issues: [] });
    }

    if (website.status === "scanning" || website.status === "failed") {
      return NextResponse.json({
        status: website.status,
        mode: website.mode,
        websiteUrl: website.url,
        pageTitle: "",
        score: 100,
        issues: [],
      });
    }

    const pages = db.getPagesByWebsite(id);
    if (pages.length === 0) {
      return NextResponse.json({ status: "scanning", score: 100, issues: [] });
    }

    const page = pages[0];
    const issues = db.getIssuesByPage(page.id);
    const fixes = db.getFixes();

    // Map issues to include their generated fixes
    const issuesWithFixes = issues.map((issue) => {
      const fix = fixes.find((f) => f.issue_id === issue.id);
      return {
        ...issue,
        fix: fix || null,
      };
    });

    // Calculate score
    const criticalCount = issues.filter((i) => i.severity === "critical").length;
    const warningCount = issues.filter((i) => i.severity === "warning").length;
    
    let score = 100 - (criticalCount * 10) - (warningCount * 2);
    score = Math.max(0, score);

    return NextResponse.json({
      status: "complete",
      mode: website.mode,
      websiteUrl: website.url,
      pageTitle: page.title,
      score,
      issues: issuesWithFixes,
    });
  } catch (error) {
    return NextResponse.json({ error: "Failed to retrieve scan results" }, { status: 500 });
  }
}
