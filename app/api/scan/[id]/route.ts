import { NextResponse } from "next/server";
import { db } from "@/database/db";
import { auditScore, resultStatus } from "@/scanner/audit-score";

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
      return NextResponse.json({ error: "Scan not found" }, { status: 404 });
    }

    const pages = db.getPagesByWebsite(id);
    const status = resultStatus(website.status, pages.length > 0);
    if (status !== "complete") {
      return NextResponse.json({
        status,
        mode: website.mode,
        websiteUrl: website.url,
        pageTitle: "",
        score: null,
        issues: [],
      });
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

    const score = auditScore(status, issues);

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
