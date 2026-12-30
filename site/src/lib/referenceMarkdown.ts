import MarkdownIt from "markdown-it";

import { anchor } from "./reference";

const markdown = new MarkdownIt({ html: false }).disable("image");
const rules = markdown.renderer.rules;
rules.link_open = (tokens, i, options, env, renderer) => {
  const href = String(tokens[i].attrGet("href") ?? "");
  const local = href.match(/^(?:\.\.\/(?:entries|pack)\/|\.\/)?([\w-]+)\.md(#.*)?$/);
  if (local) tokens[i].attrSet("href", `/reference/${local[1]}${local[2] ?? ""}`);
  else if (href.startsWith("../")) {
    const source = "https://github.com/TinorNoah/Lead-and-Leylines/blob/main/docs/mods/reference/entries/";
    tokens[i].attrSet("href", new URL(href, source).href);
  }
  return renderer.renderToken(tokens, i, options);
};
rules.heading_open = (tokens, i, options, env, renderer) => {
  tokens[i].attrSet("id", anchor(tokens[i + 1].content));
  return renderer.renderToken(tokens, i, options);
};
rules.table_open = () => '<div class="ref-table" tabindex="0" role="region" aria-label="Scrollable reference table"><table>';
rules.table_close = () => "</table></div>";

function highlight(text: string, find: unknown) {
  const escape = markdown.utils.escapeHtml;
  if (typeof find !== "string" || !find) return escape(text);
  const pos = text.toLowerCase().indexOf(find.toLowerCase());
  if (pos < 0) return escape(text);
  const end = pos + find.length;
  return escape(text.slice(0, pos)) + "<mark>" + escape(text.slice(pos, end)) + "</mark>" + escape(text.slice(end));
}
rules.text = (tokens, i, options, env) => highlight(tokens[i].content, env?.find);
rules.code_inline = (tokens, i, options, env) => `<code>${highlight(tokens[i].content, env?.find)}</code>`;

export function renderSection(body: string, find?: string) {
  return markdown.render(body, { find });
}
