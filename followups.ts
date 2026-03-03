import { BusinessInputs, FollowUpWindow } from "../types";

const windowDescriptions: Record<FollowUpWindow, string> = {
  "24h": "customer has not responded in 24 hours",
  "48h": "customer has not responded in 48 hours",
  "7d": "customer has not responded in 7 days",
  "30d": "customer has been dormant for 30 days or more",
};

export function buildFollowupsPrompt(inputs: BusinessInputs, window: FollowUpWindow): string {
  const {
    businessName,
    businessType,
    productOrService,
    price,
    offerOrDiscount,
    whatsappNumber,
    tone,
    goal,
  } = inputs;

  const toneGuide: Record<string, string> = {
    friendly: "warm and casual, like checking in on a friend",
    direct: "brief and clear",
    professional: "polished and courteous",
  };

  const goalGuide: Record<string, string> = {
    sell_more: "encourage them to complete a purchase",
    book_appointments: "encourage them to book a slot",
    clear_stock: "remind them stock is available",
    repeat_customers: "invite them back and reference their previous interest",
  };

  return `Generate 2 WhatsApp follow-up message variants for a ${businessType} business.

Business details:
- Name: ${businessName}
- Product/service: ${productOrService}
- Price: ${price || "not specified"}
- Current offer: ${offerOrDiscount || "none"}
- WhatsApp: ${whatsappNumber || "not specified"}

Situation: ${windowDescriptions[window]}
Writing style: ${toneGuide[tone]}
Goal: ${goalGuide[goal]}

Rules:
- Do not guilt-trip or pressure the customer
- No fake urgency
- Keep each message under 160 characters where possible
- 1 emoji max per message
- Make it sound human and natural
- Include a soft call to action

Return this exact JSON and nothing else:
{
  "window": "${window}",
  "variants": ["...", "..."]
}`;
}
