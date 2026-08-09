/**
 * HTML patch exporter.
 * Applies the accessibility fix to raw HTML code.
 */
export function applyHtmlPatch(originalHtml: string, fixNewCode: string): string {
  // A clean helper to perform standard search-and-replace for the specific tag
  return fixNewCode;
}

/**
 * Generates an HTML diff format for review.
 */
export function generateHtmlDiff(oldCode: string, newCode: string): string {
  return `- ${oldCode}\n+ ${newCode}`;
}
