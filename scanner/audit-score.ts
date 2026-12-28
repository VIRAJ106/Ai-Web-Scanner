type StoredStatus = "scanning" | "complete" | "failed" | undefined;
type Severity = "critical" | "warning" | "passed";

export function resultStatus(status: StoredStatus, hasPage: boolean): "scanning" | "complete" | "failed" {
  if (status === "scanning" || status === "failed") return status;
  return hasPage ? "complete" : "failed";
}

export function auditScore(status: ReturnType<typeof resultStatus>, issues: readonly { severity: Severity }[]): number | null {
  if (status !== "complete") return null;
  const penalty = issues.reduce((sum, issue) => sum + (issue.severity === "critical" ? 10 : issue.severity === "warning" ? 2 : 0), 0);
  return Math.max(0, 100 - penalty);
}
