import { z } from "zod";

export const inquiryServiceOptions = [
  "Web Development",
  "App Development",
  "AI & Automation",
  "UI/UX & Graphic Design",
  "Video Editing & Production",
  "Digital Marketing & SEO",
] as const;

export const inquirySubmissionSchema = z.object({
  name: z.string().trim().min(1).max(100),
  email: z.string().trim().email().max(254),
  company: z.string().trim().max(150).optional(),
  serviceRequired: z.enum(inquiryServiceOptions),
  projectDetails: z.string().trim().min(10).max(3000),
  website: z.string().max(300).optional(),
});

export type InquirySubmission = z.infer<typeof inquirySubmissionSchema>;