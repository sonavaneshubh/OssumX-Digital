import { createServerFn } from "@tanstack/react-start";
import { inquirySubmissionSchema } from "./inquiries.schema";

const recentSubmissions: number[] = [];
const RATE_WINDOW_MS = 60_000;
const MAX_SUBMISSIONS_PER_WINDOW = 20;

function allowSubmission(): boolean {
  const now = Date.now();
  while (recentSubmissions.length && now - recentSubmissions[0] > RATE_WINDOW_MS) {
    recentSubmissions.shift();
  }
  if (recentSubmissions.length >= MAX_SUBMISSIONS_PER_WINDOW) return false;
  recentSubmissions.push(now);
  return true;
}

export const submitInquiry = createServerFn({ method: "POST" })
  .validator((data: unknown) => inquirySubmissionSchema.parse(data))
  .handler(async ({ data }) => {
    const { randomUUID } = await import("node:crypto");
    const { appendFile, mkdir } = await import("node:fs/promises");
    const path = await import("node:path");

    if (!allowSubmission()) {
      return {
        ok: false as const,
        error: "Too many inquiries right now. Please try again shortly.",
      };
    }

    const reference = `OX-${randomUUID().slice(0, 8).toUpperCase()}`;
    const record = {
      reference,
      receivedAt: new Date().toISOString(),
      name: data.name,
      email: data.email,
      company: data.company || null,
      serviceRequired: data.serviceRequired,
      projectDetails: data.projectDetails,
    };

    const targetDir = path.resolve(process.cwd(), ".output", "data");
    await mkdir(targetDir, { recursive: true });
    await appendFile(
      path.join(targetDir, "inquiries.jsonl"),
      `${JSON.stringify(record)}\n`,
      "utf8",
    );

    const webhook = process.env.OSSUMX_INQUIRY_WEBHOOK;
    if (webhook) {
      try {
        const response = await fetch(webhook, {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify(record),
          signal: AbortSignal.timeout(5000),
        });
        if (!response.ok) console.error("Inquiry webhook returned", response.status);
      } catch (error) {
        console.error("Inquiry webhook failed", error);
      }
    }

    return { ok: true as const, reference };
  });
