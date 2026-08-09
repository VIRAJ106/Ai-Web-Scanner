/**
 * React JSX patch exporter.
 * Translates HTML attributes to React equivalent JSX attributes.
 */
export function translateToReact(htmlCode: string): string {
  let jsx = htmlCode;

  // 1. Replace class with className
  jsx = jsx.replace(/\sclass=/g, " className=");

  // 2. Replace for with htmlFor
  jsx = jsx.replace(/\sfor=/g, " htmlFor=");

  // 3. Translate inline style tags: style="color: red; margin: 10px;" -> style={{color: "red", margin: "10px"}}
  const styleRegex = /style=["']([^"']+)["']/;
  const match = jsx.match(styleRegex);
  if (match) {
    const rawStyle = match[1];
    const styleObj: Record<string, string> = {};
    rawStyle.split(";").forEach((pair) => {
      const parts = pair.split(":");
      if (parts.length === 2) {
        const key = parts[0].trim().replace(/-([a-z])/g, (g) => g[1].toUpperCase()); // camelCase key
        const val = parts[1].trim();
        styleObj[key] = val;
      }
    });

    const jsxStyleStr = `style={{ ${Object.entries(styleObj)
      .map(([k, v]) => `${k}: "${v}"`)
      .join(", ")} }}`;
    jsx = jsx.replace(styleRegex, jsxStyleStr);
  }

  // 4. Ensure self-closing tags like img, input are properly closed in React: <img ...> -> <img ... />
  const selfClosingTags = ["img", "input", "br", "hr"];
  selfClosingTags.forEach((tag) => {
    const regex = new RegExp(`<(${tag}[^>]*)(?<!/)>`, "gi");
    jsx = jsx.replace(regex, `<$1 />`);
  });

  return jsx;
}

/**
 * Generates JSX diff format for React review.
 */
export function generateReactDiff(oldCode: string, newCode: string): string {
  return `- ${translateToReact(oldCode)}\n+ ${translateToReact(newCode)}`;
}
