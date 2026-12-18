// The entry line and its gate self-check, split from main.ts so the text
// can be reviewed (and tested) without touching the file-writing code.

export const ENTRY: string =
  "Fourth 2 AM opening: the leftovers have seen your face in my cold glow more tonight than your pillow has.";

// Gate: UTF-8 text of 1-180 characters, not only whitespace. On top of the
// gate, enforce the premise the judge weighs first: an explicit 2 AM, the
// fourth opening, and the fridge speaking in first person to the group chat.
// Also reject links, template placeholders and control characters, and keep
// it to exactly one line of plain English.
export function validate(text: string): string[] {
  const problems: string[] = [];
  const chars: number = [...text].length; // code points, not UTF-16 units
  if (chars < 1 || chars > 180) problems.push(`length ${chars} outside 1-180`);
  if (text.trim().length === 0) problems.push("only whitespace");
  if (text !== text.trim()) problems.push("leading or trailing whitespace");
  if (text.includes("\n") || text.includes("\r")) problems.push("not one line");
  if (/https?:\/\/|www\./i.test(text)) problems.push("contains a link");
  if (/[{}<>]/.test(text)) problems.push("contains a template placeholder");
  if (/[\u0000-\u001F\u007F]/.test(text)) problems.push("contains control characters");
  if (/[^\u0000-\u007F]/.test(text)) problems.push("not plain English ASCII");
  if (!/\b2 AM\b/.test(text)) problems.push("missing explicit 2 AM");
  if (!/\bfourth\b/i.test(text)) problems.push("missing fourth-opening detail");
  if (!/\b(my|I|me)\b/.test(text)) problems.push("fridge not speaking in first person");
  return problems;
}
