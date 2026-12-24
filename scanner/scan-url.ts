/** Normalize a website URL for the local scanner. This is not an SSRF filter. */
export function normalizeScanUrl(input: unknown): string {
  if (typeof input !== "string" || !input.trim()) {
    throw new Error("Enter a website URL");
  }

  const value = input.trim();
  const candidate = /^[a-z][a-z0-9+.-]*:\/\//i.test(value)
    ? value
    : "https://" + value;
  const url = new URL(candidate);

  if (!["http:", "https:"].includes(url.protocol) || !url.hostname ||
      url.username || url.password) {
    throw new Error("Use an HTTP or HTTPS website URL without credentials");
  }
  return url.href;
}
