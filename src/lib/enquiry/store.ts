import "server-only";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { createHash, randomBytes } from "node:crypto";
import { appendFile, mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import type { SafeFile } from "./files";
import { splitUrls, type Submission } from "./schema";

const BUCKET = "enquiry-files";
const WINDOW_MIN = 15;
const LIMIT = 5;

let client: SupabaseClient | undefined;
function supabase() {
  const url = process.env.SUPABASE_URL, key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) return null;
  return (client ??= createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } }));
}

/** "supabase" in production, "local" writes to .data/ on this machine, null means not configured. */
export function storageMode(): "supabase" | "local" | null {
  if (supabase()) return "supabase";
  return process.env.ENQUIRY_STORAGE === "local" && !process.env.VERCEL ? "local" : null;
}

export function newReference() {
  const alphabet = "23456789ABCDEFGHJKMNPQRSTVWXYZ";
  const code = Array.from(randomBytes(8), (b) => alphabet[b % alphabet.length]).join("");
  return `HRS-${code.slice(0, 4)}-${code.slice(4)}`;
}

/** Addresses are only ever kept as salted hashes. */
const fingerprint = (ip: string) => createHash("sha256").update(`${process.env.RATE_LIMIT_SALT ?? "hareesha"}:${ip}`).digest("hex");

const memory = new Map<string, number[]>();
export async function allowRequest(ip: string): Promise<boolean> {
  const key = fingerprint(ip), db = supabase();
  if (db) {
    const { data, error } = await db.rpc("check_enquiry_rate", { p_key: key, p_limit: LIMIT, p_window_minutes: WINDOW_MIN });
    if (!error) return data === true;
    console.error("[enquiries] rate limit check failed, using memory:", error.message);
  }
  const now = Date.now(), recent = (memory.get(key) ?? []).filter((t) => now - t < WINDOW_MIN * 60_000);
  if (memory.size > 5000) memory.clear();
  if (recent.length >= LIMIT) { memory.set(key, recent); return false; }
  memory.set(key, [...recent, now]);
  return true;
}

export async function saveEnquiry(reference: string, s: Submission, files: SafeFile[]) {
  const attachments = files.map((f, i) => ({ path: `${reference}/${i + 1}.${f.ext}`, name: f.name, type: f.type, size: f.bytes.length }));
  const row = {
    reference, kind: s.kind, name: s.name, email: s.email, company: s.company || null, country: s.country,
    project_type: s.projectType, description: s.description, features: s.features || null, budget: s.budget, timeline: s.timeline,
    reference_urls: splitUrls(s.urls),
    brief: s.kind === "brief" ? { industry: s.industry, audience: s.audience, platforms: s.platforms, integrations: s.integrations } : null,
    attachments,
  };
  const db = supabase();
  if (!db) {
    const dir = path.join(process.cwd(), ".data");
    await mkdir(path.join(dir, "files", reference), { recursive: true });
    await Promise.all(files.map((f, i) => writeFile(path.join(dir, "files", attachments[i].path), f.bytes)));
    await appendFile(path.join(dir, "enquiries.jsonl"), JSON.stringify({ ...row, created_at: new Date().toISOString() }) + "\n");
    return;
  }
  const done: string[] = [];
  try {
    for (const [i, f] of files.entries()) {
      const { error } = await db.storage.from(BUCKET).upload(attachments[i].path, f.bytes, { contentType: f.type });
      if (error) throw new Error(`upload: ${error.message}`);
      done.push(attachments[i].path);
    }
    const { error } = await db.from("enquiries").insert(row);
    if (error) throw new Error(`insert: ${error.message}`);
  } catch (e) {
    if (done.length) await db.storage.from(BUCKET).remove(done);
    throw e;
  }
}
