export type BusinessType = "salon" | "food" | "fashion" | "home_service" | "other";
export type Tone = "friendly" | "direct" | "professional";
export type Goal = "sell_more" | "book_appointments" | "clear_stock" | "repeat_customers";
export type EnquiryScenario = "how_much" | "delivery" | "discount_request" | "location" | "later" | "account_details";
export type FollowUpWindow = "24h" | "48h" | "7d" | "30d";
export type PromoType = "discount" | "new_product" | "limited_stock" | "restock" | "seasonal";
export type BroadcastTone = "soft" | "direct" | "professional";

export interface BusinessInputs {
  businessName: string;
  businessType: BusinessType;
  location?: string;
  productOrService: string;
  price?: string;
  deliveryOrBookingInfo?: string;
  offerOrDiscount?: string;
  whatsappNumber?: string;
  instagramHandle?: string;
  tone: Tone;
  goal: Goal;
  targetAudience?: string;
}

export interface GenerateStatusRequest {
  action: "status";
  inputs: BusinessInputs;
  options?: Record<string, never>;
}

export interface GenerateRepliesRequest {
  action: "replies";
  inputs: BusinessInputs;
  options: { scenario: EnquiryScenario };
}

export interface GenerateFollowupsRequest {
  action: "followups";
  inputs: BusinessInputs;
  options: { window: FollowUpWindow };
}

export interface GenerateBroadcastRequest {
  action: "broadcast";
  inputs: BusinessInputs;
  options: { promoType: PromoType; broadcastTone: BroadcastTone };
}

export type GenerateRequest =
  | GenerateStatusRequest
  | GenerateRepliesRequest
  | GenerateFollowupsRequest
  | GenerateBroadcastRequest;

export interface StatusResult {
  days: { day: number; text: string }[];
}

export interface RepliesResult {
  scenario: EnquiryScenario;
  variants: { short: string; detailed: string; closing: string };
}

export interface FollowupsResult {
  window: FollowUpWindow;
  variants: string[];
}

export interface BroadcastResult {
  promoType: PromoType;
  messages: string[];
}

export type GenerateResult = StatusResult | RepliesResult | FollowupsResult | BroadcastResult;

export interface GenerateResponse {
  action: string;
  result: GenerateResult;
}

export interface ApiError {
  error: string;
  code?: string;
}
