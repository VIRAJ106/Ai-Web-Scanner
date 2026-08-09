import { RunOptions } from "axe-core";

/**
 * Configure standard accessibility rules for scanning.
 * By default audits WCAG 2.0, 2.1, 2.2 AA rules.
 */
export const axeConfig: RunOptions = {
  runOnly: {
    type: "tag",
    values: ["wcag2a", "wcag2aa", "wcag22aa", "section508"],
  },
  rules: {
    "color-contrast": { enabled: true },
    "image-alt": { enabled: true },
    "button-name": { enabled: true },
    "label": { enabled: true },
    "link-name": { enabled: true },
  },
};

/**
 * Parses Axe results nodes into readable issues context.
 */
export function parseAxeNode(node: any) {
  return {
    selector: node.target.join(" > "),
    html: node.html,
    any: node.any || [],
    all: node.all || [],
    none: node.none || [],
  };
}
