#!/usr/bin/env node
/**
 * Formats and splits app/globals.css into readable partials without changing cascade order.
 */
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, "..");
const inputPath = path.join(root, "app/globals.css");
const stylesDir = path.join(root, "app/styles");

const PROP_ORDER = [
  "content",
  "position",
  "inset",
  "top",
  "right",
  "bottom",
  "left",
  "z-index",
  "display",
  "grid-column",
  "grid-row",
  "grid-template-columns",
  "grid-template-rows",
  "grid-template-areas",
  "flex",
  "flex-direction",
  "flex-wrap",
  "flex-flow",
  "flex-grow",
  "flex-shrink",
  "flex-basis",
  "align-content",
  "align-items",
  "align-self",
  "justify-content",
  "justify-items",
  "justify-self",
  "gap",
  "row-gap",
  "column-gap",
  "place-items",
  "place-content",
  "order",
  "float",
  "clear",
  "width",
  "min-width",
  "max-width",
  "height",
  "min-height",
  "max-height",
  "margin",
  "margin-top",
  "margin-right",
  "margin-bottom",
  "margin-left",
  "margin-inline",
  "margin-block",
  "padding",
  "padding-top",
  "padding-right",
  "padding-bottom",
  "padding-left",
  "padding-inline",
  "padding-block",
  "box-sizing",
  "overflow",
  "overflow-x",
  "overflow-y",
  "border",
  "border-width",
  "border-style",
  "border-color",
  "border-top",
  "border-right",
  "border-bottom",
  "border-left",
  "border-radius",
  "border-collapse",
  "background",
  "background-color",
  "background-image",
  "background-size",
  "background-position",
  "background-repeat",
  "color",
  "font",
  "font-family",
  "font-size",
  "font-weight",
  "font-style",
  "font-variant-numeric",
  "line-height",
  "letter-spacing",
  "text-align",
  "text-decoration",
  "text-transform",
  "text-wrap",
  "white-space",
  "word-break",
  "overflow-wrap",
  "hyphens",
  "-webkit-hyphens",
  "list-style",
  "cursor",
  "opacity",
  "visibility",
  "transform",
  "transform-origin",
  "transition",
  "transition-property",
  "transition-duration",
  "transition-timing-function",
  "transition-delay",
  "animation",
  "animation-name",
  "animation-duration",
  "animation-timing-function",
  "animation-delay",
  "animation-fill-mode",
  "box-shadow",
  "filter",
  "backdrop-filter",
  "outline",
  "outline-offset",
  "object-fit",
  "object-position",
  "pointer-events",
  "user-select",
  "isolation",
  "container-type",
  "scroll-behavior",
  "scroll-snap-type",
  "scroll-padding-inline",
  "-webkit-overflow-scrolling",
  "scrollbar-width",
  "-webkit-appearance",
  "appearance",
  "grid-area",
  "columns",
  "break-inside",
  "page-break-inside",
  "will-change",
];

const propOrder = new Map(PROP_ORDER.map((prop, index) => [prop, index]));

const SECTIONS = [
  { file: "01-tokens.css", banner: "Design tokens", start: 0, end: 0 },
  { file: "02-base.css", banner: "Base / reset / typography / buttons", start: 1, end: 27 },
  { file: "03-header.css", banner: "Header", start: 28, end: 43 },
  { file: "04-hero.css", banner: "Hero + mobile menu trigger", start: 44, end: 61 },
  { file: "05-layout.css", banner: "Layout — sections, services, about, process, works", start: 62, end: 110 },
  { file: "06-components.css", banner: "Components — FAQ, nav dropdown, info blocks, pricing", start: 111, end: 222 },
  { file: "07-gallery.css", banner: "Gallery + lightbox", start: 223, end: 262 },
  { file: "08-site-chrome.css", banner: "CTA band, footer, messengers, quick contact", start: 263, end: 301 },
  { file: "09-pages.css", banner: "Page blocks — heroes, catalog intro, palettes", start: 302, end: 359 },
  { file: "10-forms.css", banner: "Forms — lead, cooperation, uploads, selects", start: 360, end: 399 },
  { file: "11-calculator.css", banner: "Calculator + service layouts", start: 400, end: 518 },
  { file: "12-cta-overrides.css", banner: "Hero/header CTA overrides + motion hooks", start: 519, end: 529 },
  { file: "13-responsive.css", banner: "Responsive breakpoints (max/min-width)", start: 530, end: 549 },
  { file: "14-modals.css", banner: "Callback modal + form errors", start: 550, end: 565 },
  { file: "15-utilities.css", banner: "Reduced motion + accessibility utilities", start: 566, end: 566 },
];

function parseTopLevel(css) {
  const chunks = [];
  let i = 0;

  while (i < css.length) {
    while (i < css.length && /\s/.test(css[i])) i += 1;
    if (i >= css.length) break;

    const start = i;

    if (css[i] === "@") {
      const brace = css.indexOf("{", i);
      const prelude = css.slice(i, brace).trim();
      let depth = 0;
      let j = brace;

      for (; j < css.length; j += 1) {
        if (css[j] === "{") depth += 1;
        else if (css[j] === "}") {
          depth -= 1;
          if (depth === 0) {
            j += 1;
            break;
          }
        }
      }

      chunks.push({
        type: "at",
        prelude,
        body: css.slice(brace + 1, j - 1),
        raw: css.slice(start, j),
      });
      i = j;
      continue;
    }

    const brace = css.indexOf("{", i);
    const selector = css.slice(i, brace).trim();
    let depth = 0;
    let j = brace;

    for (; j < css.length; j += 1) {
      if (css[j] === "{") depth += 1;
      else if (css[j] === "}") {
        depth -= 1;
        if (depth === 0) {
          j += 1;
          break;
        }
      }
    }

    chunks.push({
      type: "rule",
      selector,
      body: css.slice(brace + 1, j - 1),
      raw: css.slice(start, j),
    });
    i = j;
  }

  return chunks;
}

function parseDecls(body) {
  const decls = [];
  let i = 0;

  while (i < body.length) {
    while (i < body.length && /\s/.test(body[i])) i += 1;
    if (i >= body.length) break;

    if (body[i] === "/" && body[i + 1] === "*") {
      i = body.indexOf("*/", i) + 2;
      continue;
    }

    const colon = body.indexOf(":", i);
    if (colon === -1) break;

    const prop = body.slice(i, colon).trim();
    let j = colon + 1;

    for (; j < body.length; j += 1) {
      const ch = body[j];
      if (ch === "(" || ch === "[" || ch === '"' || ch === "'") {
        const close = ch === "(" ? ")" : ch === "[" ? "]" : ch;
        if (ch === '"' || ch === "'") {
          j += 1;
          while (j < body.length && body[j] !== close) {
            if (body[j] === "\\") j += 1;
            j += 1;
          }
        } else {
          let depth = 1;
          j += 1;
          while (j < body.length && depth > 0) {
            if (body[j] === "(") depth += 1;
            else if (body[j] === ")") depth -= 1;
            j += 1;
          }
          j -= 1;
        }
      } else if (ch === ";") {
        break;
      }
    }

    const value = body.slice(colon + 1, j).trim();
    if (prop) decls.push({ prop, value });
    i = j + 1;
  }

  return decls;
}

function sortDecls(decls) {
  return [...decls].sort((a, b) => {
    const ai = propOrder.has(a.prop) ? propOrder.get(a.prop) : 999;
    const bi = propOrder.has(b.prop) ? propOrder.get(b.prop) : 999;
    if (ai !== bi) return ai - bi;
    return a.prop.localeCompare(b.prop);
  });
}

function formatDeclBlock(body, indent) {
  if (body.trim().startsWith("@") || body.includes("{")) {
    return formatCSS(body, indent);
  }

  const decls = sortDecls(parseDecls(body));
  if (!decls.length) return "";
  return decls.map((d) => `${indent}${d.prop}: ${d.value};`).join("\n");
}

function formatSelector(selector, indent) {
  return selector
    .split(",")
    .map((part) => part.trim())
    .join(`,\n${indent}`);
}

function formatRoot(body) {
  const decls = parseDecls(body).sort((a, b) => a.prop.localeCompare(b.prop));
  return decls.map((d) => `  ${d.prop}: ${d.value};`).join("\n");
}

function formatChunk(chunk, indent = "") {
  if (chunk.type === "at") {
    const inner = formatCSS(chunk.body, `${indent}  `);
    return `${indent}${chunk.prelude} {\n${inner}${inner ? "\n" : ""}${indent}}`;
  }

  if (chunk.selector === ":root") {
    const decls = formatRoot(chunk.body);
    return `${indent}:root {\n${decls}\n${indent}}`;
  }

  const selector = formatSelector(chunk.selector, indent);
  const decls = formatDeclBlock(chunk.body, `${indent}  `);

  if (!decls) return `${indent}${selector} {}`;
  return `${indent}${selector} {\n${decls}\n${indent}}`;
}

function formatCSS(css, indent = "") {
  const chunks = parseTopLevel(css);
  return chunks.map((chunk) => formatChunk(chunk, indent)).join("\n\n");
}

function banner(title) {
  const line = "=".repeat(Math.max(24, title.length + 4));
  return `/* ${line}\n   ${title}\n   ${line} */`;
}

function main() {
  const original = fs.readFileSync(inputPath, "utf8");
  const chunks = parseTopLevel(original);
  const beforeLines = original.split("\n").length;
  const beforeBytes = original.length;

  fs.mkdirSync(stylesDir, { recursive: true });

  const imports = [];

  for (const section of SECTIONS) {
    const slice = chunks.slice(section.start, section.end + 1);
    if (!slice.length) continue;

    const formatted = slice.map((chunk) => formatChunk(chunk)).join("\n\n");
    const content = `${banner(section.banner)}\n\n${formatted}\n`;
    const outPath = path.join(stylesDir, section.file);
    fs.writeFileSync(outPath, content);
    imports.push(`@import "./styles/${section.file}";`);
  }

  const globals = `/* ==========================================================================
   Global stylesheet entry point
   Polimernye Pokrytiya — import order preserves cascade (do not reorder).
   ========================================================================== */

${imports.join("\n")}
`;

  fs.writeFileSync(inputPath, globals);

  const afterLines = globals.split("\n").length
    + SECTIONS.reduce((sum, section) => {
      const file = path.join(stylesDir, section.file);
      return sum + fs.readFileSync(file, "utf8").split("\n").length;
    }, 0);

  const afterBytes = globals.length
    + SECTIONS.reduce((sum, section) => {
      const file = path.join(stylesDir, section.file);
      return sum + fs.readFileSync(file, "utf8").length;
    }, 0);

  console.log(JSON.stringify({
    chunks: chunks.length,
    sections: SECTIONS.length,
    beforeLines,
    afterLines,
    beforeBytes,
    afterBytes,
    stylesDir: "app/styles/",
  }, null, 2));
}

main();
