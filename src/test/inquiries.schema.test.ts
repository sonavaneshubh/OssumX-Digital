import { describe, expect, it } from "vitest";
import { inquirySubmissionSchema } from "@/lib/inquiries.schema";

describe("project inquiry validation", () => {
  it("accepts a complete inquiry and trims its text fields", () => {
    const result = inquirySubmissionSchema.safeParse({
      name: "  Morgan Lee  ",
      email: "  morgan@example.com  ",
      company: "  Studio North  ",
      serviceRequired: "Web Development",
      projectDetails: "  We need a new business website.  ",
      website: "",
    });

    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.name).toBe("Morgan Lee");
      expect(result.data.email).toBe("morgan@example.com");
    }
  });

  it("rejects malformed email addresses, unknown services, and short descriptions", () => {
    const result = inquirySubmissionSchema.safeParse({
      name: "Morgan Lee",
      email: "not-an-email",
      serviceRequired: "Something else",
      projectDetails: "Short",
      website: "",
    });

    expect(result.success).toBe(false);
  });

  it("enforces the name, company, and project-detail length limits", () => {
    const result = inquirySubmissionSchema.safeParse({
      name: "N".repeat(101),
      email: "morgan@example.com",
      company: "C".repeat(151),
      serviceRequired: "AI & Automation",
      projectDetails: "D".repeat(3001),
      website: "",
    });

    expect(result.success).toBe(false);
  });
});