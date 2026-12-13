import { marked } from "marked";
import sanitizeHtml from "sanitize-html";

marked.setOptions({ gfm: true, breaks: false });

// CMS text is authored by signed-in editors, but a compromised editor account
// must not be able to store script tags in the site. Keep the Markdown subset
// the content actually uses and drop everything else.
const sanitizeOptions: sanitizeHtml.IOptions = {
  allowedTags: sanitizeHtml.defaults.allowedTags.concat([
    "details",
    "summary",
    "del",
    "ins",
  ]),
  allowedAttributes: {
    ...sanitizeHtml.defaults.allowedAttributes,
    a: ["href", "name", "target", "rel"],
  },
};

export function markdownToHtml(value?: string | null): string {
  if (!value) return "";
  const html = marked.parse(value, { async: false }) as string;
  return sanitizeHtml(html, sanitizeOptions);
}
