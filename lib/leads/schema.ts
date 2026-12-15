import { z } from "zod";

/**
 * Lead form schemas (CLAUDE.md §8, plan §7). Shared by the client (React Hook Form) and the
 * server actions, so both validate the same way. Error messages say what to fix.
 */

export const PHONE_ERROR = "Enter a 10-digit mobile number.";

/** Accepts "98200 41234", "+91 98200-41234" or "098200 41234"; outputs "+919820041234". */
export const indianMobile = z
  .string({ error: PHONE_ERROR })
  .trim()
  .transform((v) =>
    v
      .replace(/[\s\-().]/g, "")
      .replace(/^\+?91(?=\d{10}$)/, "")
      .replace(/^0(?=\d{10}$)/, ""),
  )
  .pipe(z.string().regex(/^[6-9]\d{9}$/, PHONE_ERROR))
  .transform((v) => `+91${v}`);

const name = z
  .string({ error: "Enter your name." })
  .trim()
  .min(2, "Enter your name.")
  .max(80, "Keep your name under 80 characters.");

const email = z
  .string({ error: "Enter your email address." })
  .trim()
  .toLowerCase()
  .min(1, "Enter your email address.")
  .pipe(z.email("Enter an email address like name@yourgym.in."));

const optionalMessage = z
  .string()
  .trim()
  .max(1000, "Keep the message under 1,000 characters.")
  .optional()
  .transform((v) => (v ? v : undefined));

export const branchOptions = [
  { value: "1", label: "1 branch" },
  { value: "2-3", label: "2 to 3 branches" },
  { value: "4-10", label: "4 to 10 branches" },
  { value: "10+", label: "More than 10" },
] as const;

export const memberOptions = [
  { value: "under-100", label: "Under 100" },
  { value: "100-300", label: "100 to 300" },
  { value: "300-1000", label: "300 to 1,000" },
  { value: "1000+", label: "More than 1,000" },
] as const;

export const slotOptions = [
  { value: "morning", label: "Morning, 9:00 am to 12:00 pm" },
  { value: "afternoon", label: "Afternoon, 12:00 pm to 4:00 pm" },
  { value: "evening", label: "Evening, 4:00 pm to 8:00 pm" },
] as const;

const values = <T extends readonly { value: string }[]>(opts: T) =>
  opts.map((o) => o.value) as unknown as [T[number]["value"], ...T[number]["value"][]];

export const demoSchema = z.object({
  name,
  phone: indianMobile,
  email,
  gymName: z
    .string({ error: "Enter your gym's name." })
    .trim()
    .min(2, "Enter your gym's name.")
    .max(120, "Keep the gym name under 120 characters."),
  city: z
    .string({ error: "Enter your city." })
    .trim()
    .min(2, "Enter your city.")
    .max(80, "Keep the city under 80 characters."),
  branches: z.enum(values(branchOptions), { error: "Choose how many branches you have." }),
  approxMembers: z.enum(values(memberOptions), { error: "Choose roughly how many members you have." }),
  preferredSlot: z.enum(values(slotOptions), { error: "Choose a time that suits you for the call." }),
  message: optionalMessage,
});
export type DemoInput = z.input<typeof demoSchema>;
export type DemoValues = z.output<typeof demoSchema>;

export const contactSchema = z.object({
  topic: z.enum(["sales", "support"], { error: "Choose sales or support." }),
  name,
  phone: indianMobile,
  email,
  message: z
    .string({ error: "Write a short message so we know how to help." })
    .trim()
    .min(10, "Write a short message so we know how to help.")
    .max(1000, "Keep the message under 1,000 characters."),
});
export type ContactInput = z.input<typeof contactSchema>;
export type ContactValues = z.output<typeof contactSchema>;

export const notifySchema = z.object({ email });
export type NotifyInput = z.input<typeof notifySchema>;
export type NotifyValues = z.output<typeof notifySchema>;

/** Hidden fields sent with every form. Bad values fall back instead of failing the form. */
export const INTEREST_PATTERN = /^(demo|founding|chain|contact:(sales|support)|notify:[a-z-]{2,40})$/;

export const formMetaSchema = z.object({
  sourcePage: z
    .string()
    .max(200)
    .regex(/^\/[A-Za-z0-9\-_/]*$/)
    .catch("/"),
  interest: z.string().regex(INTEREST_PATTERN).optional().catch(undefined),
  plan: z
    .string()
    .regex(/^[a-z0-9-]{1,40}$/)
    .optional()
    .catch(undefined),
});
export type FormMeta = z.infer<typeof formMetaSchema>;

/** What the platform lead API receives (plan §7). Also the body of the interim email. */
export const leadPayloadSchema = z.object({
  interest: z.string().regex(INTEREST_PATTERN),
  name: z.string().optional(),
  phone: z
    .string()
    .regex(/^\+91[6-9]\d{9}$/)
    .optional(),
  email: z.email(),
  gymName: z.string().optional(),
  city: z.string().optional(),
  branches: z.string().optional(),
  approxMembers: z.string().optional(),
  preferredSlot: z.string().optional(),
  topic: z.string().optional(),
  plan: z.string().optional(),
  message: z.string().optional(),
  consent: z.object({ text: z.string().min(1), at: z.iso.datetime() }),
  sourcePage: z.string(),
  utm: z.object({
    source: z.string().optional(),
    medium: z.string().optional(),
    campaign: z.string().optional(),
    term: z.string().optional(),
    content: z.string().optional(),
  }),
  landingPage: z.string().optional(),
  referrer: z.string().optional(),
});
export type LeadPayload = z.infer<typeof leadPayloadSchema>;
