import { z } from "zod";

const businessInputsSchema = z.object({
  businessName: z.string().min(1).max(80).trim(),
  businessType: z.enum(["salon", "food", "fashion", "home_service", "other"]),
  location: z.string().max(100).trim().optional(),
  productOrService: z.string().min(1).max(200).trim(),
  price: z.string().max(80).trim().optional(),
  deliveryOrBookingInfo: z.string().max(200).trim().optional(),
  offerOrDiscount: z.string().max(150).trim().optional(),
  whatsappNumber: z.string().max(20).trim().optional(),
  instagramHandle: z.string().max(50).trim().optional(),
  tone: z.enum(["friendly", "direct", "professional"]),
  goal: z.enum(["sell_more", "book_appointments", "clear_stock", "repeat_customers"]),
  targetAudience: z.string().max(150).trim().optional(),
});

const statusRequestSchema = z.object({
  action: z.literal("status"),
  inputs: businessInputsSchema,
  options: z.object({}).optional(),
});

const repliesRequestSchema = z.object({
  action: z.literal("replies"),
  inputs: businessInputsSchema,
  options: z.object({
    scenario: z.enum(["how_much", "delivery", "discount_request", "location", "later", "account_details"]),
  }),
});

const followupsRequestSchema = z.object({
  action: z.literal("followups"),
  inputs: businessInputsSchema,
  options: z.object({
    window: z.enum(["24h", "48h", "7d", "30d"]),
  }),
});

const broadcastRequestSchema = z.object({
  action: z.literal("broadcast"),
  inputs: businessInputsSchema,
  options: z.object({
    promoType: z.enum(["discount", "new_product", "limited_stock", "restock", "seasonal"]),
    broadcastTone: z.enum(["soft", "direct", "professional"]),
  }),
});

export const generateRequestSchema = z.discriminatedUnion("action", [
  statusRequestSchema,
  repliesRequestSchema,
  followupsRequestSchema,
  broadcastRequestSchema,
]);

export type ValidatedRequest = z.infer<typeof generateRequestSchema>;
