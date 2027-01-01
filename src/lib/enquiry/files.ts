import "server-only";
import { UPLOAD } from "./options";

export type SafeFile = { name: string; type: string; ext: string; bytes: Uint8Array };
const ascii = (b: Uint8Array, at: number, s: string) => [...s].every((c, i) => b[at + i] === c.charCodeAt(0));

/** Identify the file from its contents. The browser-supplied type and extension are not trusted. */
function sniff(b: Uint8Array): { type: string; ext: string } | null {
  if (ascii(b, 0, "%PDF-")) return { type: "application/pdf", ext: "pdf" };
  if (b[0] === 0x89 && ascii(b, 1, "PNG\r\n\x1a\n")) return { type: "image/png", ext: "png" };
  if (b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff) return { type: "image/jpeg", ext: "jpg" };
  if (ascii(b, 0, "RIFF") && ascii(b, 8, "WEBP")) return { type: "image/webp", ext: "webp" };
  return null;
}

export async function checkFiles(entries: FormDataEntryValue[]): Promise<{ files: SafeFile[] } | { error: string }> {
  const input = entries.filter((e): e is File => typeof e !== "string" && e.size > 0);
  if (input.length > UPLOAD.maxFiles) return { error: `Attach up to ${UPLOAD.maxFiles} files` };
  if (input.reduce((n, f) => n + f.size, 0) > UPLOAD.maxTotal) return { error: "Attachments are over 4 MB in total" };
  const files: SafeFile[] = [];
  for (const f of input) {
    const bytes = new Uint8Array(await f.arrayBuffer());
    const kind = sniff(bytes);
    if (!kind) return { error: `“${f.name.slice(0, 60)}” is not a PDF, PNG, JPG or WebP file` };
    files.push({ ...kind, bytes, name: f.name.replace(/[^\p{L}\p{N}._ -]/gu, "_").slice(0, 120) });
  }
  return { files };
}
