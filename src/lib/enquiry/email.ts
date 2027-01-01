import "server-only";
import { Resend } from "resend";
import { company } from "@/content/site";
import type { Submission } from "./schema";

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const shell = (body: string) => `<div style="background:#F4F5F0;padding:32px 16px;font-family:Arial,sans-serif;color:#182B28;font-size:16px;line-height:1.55"><div style="max-width:560px;margin:auto;background:#fff;border:1px solid #DCE3DC;border-radius:16px;padding:32px"><p style="font-weight:700;letter-spacing:.03em;color:#17675D;margin:0 0 24px">${company.name}</p>${body}</div></div>`;

/** Returns true only when the acknowledgement was accepted for delivery. */
export async function sendEmails(reference: string, s: Submission, attachments: number): Promise<boolean> {
  const key = process.env.RESEND_API_KEY, from = process.env.EMAIL_FROM, to = process.env.ENQUIRY_NOTIFY_EMAIL;
  if (!key || !from) { console.info(`[enquiries] ${reference}: email is not configured, nothing sent`); return false; }
  const resend = new Resend(key);

  // The visitor's own text is left out, so the form cannot be used to send messages to strangers.
  const ack = resend.emails.send({
    from, to: s.email, ...(to ? { replyTo: to } : {}), subject: `We have your enquiry (${reference})`,
    html: shell(`<h1 style="font-size:24px;margin:0 0 16px">Thank you for getting in touch.</h1><p>Your enquiry has reached us. Someone will read it and reply to this address.</p><p>Your reference is <strong>${reference}</strong>. Please quote it if you write to us.</p><p style="color:#52625C">If you did not contact us, you can ignore this message.</p>`),
    text: `Thank you for getting in touch.\n\nYour enquiry has reached us. Someone will read it and reply to this address.\n\nReference: ${reference}\n\nIf you did not contact us, you can ignore this message.`,
  });
  const rows = Object.entries(s).filter(([, v]) => (Array.isArray(v) ? v.length : v)).map(([k, v]) => [k, Array.isArray(v) ? v.join(", ") : String(v)]);
  const notify = to ? resend.emails.send({
    from, to, replyTo: s.email, subject: `${s.kind === "brief" ? "Project brief" : "Enquiry"} ${reference}: ${s.projectType}`,
    html: shell(`<h1 style="font-size:22px;margin:0 0 16px">${reference}</h1>${rows.map(([k, v]) => `<p style="margin:0 0 12px"><span style="color:#52625C">${esc(k)}</span><br>${esc(v).replace(/\n/g, "<br>")}</p>`).join("")}<p>Attachments: ${attachments}</p>`),
    text: rows.map(([k, v]) => `${k}: ${v}`).join("\n") + `\nattachments: ${attachments}`,
  }) : null;

  const [a, n] = await Promise.allSettled([ack, notify]);
  const failed = (r: typeof a | typeof n) => (r.status === "rejected" ? String(r.reason) : r.value?.error?.message);
  if (failed(a)) console.error(`[enquiries] ${reference}: acknowledgement failed:`, failed(a));
  if (failed(n)) console.error(`[enquiries] ${reference}: notification failed:`, failed(n));
  return !failed(a);
}
