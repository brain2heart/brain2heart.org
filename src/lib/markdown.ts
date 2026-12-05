import { marked } from "marked";

marked.setOptions({ gfm: true, breaks: false });

export function markdownToHtml(value?: string | null): string {
  if (!value) return "";
  return marked.parse(value, { async: false }) as string;
}
