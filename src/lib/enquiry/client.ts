import type { ApiResult, Submission } from "./schema";

export async function sendEnquiry(data: Submission, files: File[], guard: { website: string; elapsed: number }): Promise<ApiResult> {
  const body = new FormData();
  body.set("payload", JSON.stringify(data));
  body.set("guard", JSON.stringify(guard));
  files.forEach((f) => body.append("files", f));
  try {
    const res = await fetch("/api/enquiries", { method: "POST", body });
    return (await res.json()) as ApiResult;
  } catch {
    return { ok: false, message: "We could not reach the server. Check your connection and try again. Your answers are still here." };
  }
}
