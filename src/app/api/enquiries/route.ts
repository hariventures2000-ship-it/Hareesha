import { NextResponse, type NextRequest } from "next/server";
import { sendEmails } from "@/lib/enquiry/email";
import { checkFiles } from "@/lib/enquiry/files";
import { guardSchema, submissionSchema, type ApiResult } from "@/lib/enquiry/schema";
import { allowRequest, newReference, saveEnquiry, storageMode } from "@/lib/enquiry/store";

export const runtime = "nodejs";

const MAX_BODY = 4.4 * 1024 * 1024; // Vercel rejects request bodies above 4.5 MB
const MIN_SECONDS = 3;
const reply = (body: ApiResult, status = 200) => NextResponse.json(body, { status, headers: { "Cache-Control": "no-store" } });
const parse = (v: FormDataEntryValue | null): unknown => { try { return JSON.parse(String(v)); } catch { return null; } };

export async function POST(req: NextRequest) {
  const origin = req.headers.get("origin");
  const host = req.headers.get("x-forwarded-host") ?? req.headers.get("host");
  let sameSite = false;
  try { sameSite = !!origin && new URL(origin).host === host; } catch { /* malformed origin */ }
  if (!sameSite) return reply({ ok: false, message: "Please send enquiries from our website." }, 403);

  const length = Number(req.headers.get("content-length"));
  if (!length) return reply({ ok: false, message: "The request was incomplete. Please try again." }, 411);
  if (length > MAX_BODY) return reply({ ok: false, message: "Attachments are over 4 MB in total." }, 413);

  const ip = (req.headers.get("x-forwarded-for")?.split(",")[0] ?? req.headers.get("x-real-ip") ?? "unknown").trim();
  if (!(await allowRequest(ip))) return reply({ ok: false, message: "You have sent several enquiries in a short time. Please try again in 15 minutes." }, 429);

  let form: FormData;
  try { form = await req.formData(); } catch { return reply({ ok: false, message: "The request could not be read. Please try again." }, 400); }

  const guard = guardSchema.safeParse(parse(form.get("guard")));
  if (!guard.success) return reply({ ok: false, message: "The request could not be read. Please reload the page and try again." }, 400);
  if (guard.data.website || guard.data.elapsed < MIN_SECONDS) return reply({ ok: false, message: "That looked automated. Please wait a moment and send it again." }, 400);

  const data = submissionSchema.safeParse(parse(form.get("payload")));
  if (!data.success) {
    const fields: Record<string, string> = {};
    for (const i of data.error.issues) fields[String(i.path[0] ?? "form")] ??= i.message;
    return reply({ ok: false, message: "Some answers need attention.", fields }, 422);
  }
  const checked = await checkFiles(form.getAll("files"));
  if ("error" in checked) return reply({ ok: false, message: checked.error, fields: { files: checked.error } }, 422);

  if (!storageMode()) {
    console.error("[enquiries] No storage configured. Set SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY.");
    return reply({ ok: false, message: "Our enquiry form is not available right now. Nothing was sent. Please try again later." }, 503);
  }
  const reference = newReference();
  try {
    await saveEnquiry(reference, data.data, checked.files);
  } catch (e) {
    console.error(`[enquiries] ${reference}: save failed:`, e instanceof Error ? e.message : e);
    return reply({ ok: false, message: "We could not save your enquiry. Nothing was sent. Please try again in a few minutes." }, 500);
  }
  const emailSent = await sendEmails(reference, data.data, checked.files.length);
  return reply({ ok: true, reference, emailSent }, 201);
}
