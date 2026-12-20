import { notifyOwner } from "@lovable.dev/email-js";
import { createServerFn } from "@tanstack/react-start";
import { inquirySubmissionSchema } from "./inquiries.schema";

export const submitInquiry = createServerFn({ method: "POST" })
  .inputValidator((data) => inquirySubmissionSchema.parse(data))
  .handler(async ({ data }) => {
    const id = crypto.randomUUID();
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin.from("project_inquiries").insert({
      id,
      name: data.name,
      email: data.email,
      company: data.company?.trim() || null,
      service_required: data.serviceRequired,
      project_details: data.projectDetails,
    });

    if (error) {
      console.error("Could not save a project inquiry.");
      return { ok: false, notificationSent: false };
    }

    if (data.website) {
      return { ok: true, notificationSent: false };
    }

    const notification = await notifyOwner(
      {
        subject: `New OSSUMX DIGITAL project inquiry — ${data.serviceRequired}`,
        text: [
          "A new project inquiry was submitted on the OSSUMX DIGITAL website.",
          "",
          `Name: ${data.name}`,
          `Email: ${data.email}`,
          `Company: ${data.company?.trim() || "Not provided"}`,
          `Service required: ${data.serviceRequired}`,
          "",
          "Project details:",
          data.projectDetails,
        ].join("\n"),
        replyTo: data.email,
      },
      {
        apiKey: process.env["LOVABLE_API_KEY"],
        idempotencyKey: `project-inquiry-${id}`,
      },
    );

    console.log("owner notification", JSON.stringify(notification));
    return { ok: true, notificationSent: notification.sent };
  });