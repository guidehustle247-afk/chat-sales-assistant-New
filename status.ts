import { BusinessInputs } from "../types";

export function buildStatusPrompt(inputs: BusinessInputs): string {
  const {
    businessName,
    businessType,
    location,
    productOrService,
    price,
    offerOrDiscount,
    whatsappNumber,
    instagramHandle,
    tone,
    goal,
    targetAudience,
  } = inputs;

  const toneGuide: Record<string, string> = {
    friendly: "warm, conversational, uses first names and casual phrasing",
    direct: "short, clear, no filler words",
    professional: "polished but approachable, no slang",
  };

  const goalGuide: Record<string, string> = {
    sell_more: "encourage purchases",
    book_appointments: "prompt bookings or reservations",
    clear_stock: "move existing inventory fast",
    repeat_customers: "reward loyalty and invite return visits",
  };

  const contact = [
    whatsappNumber ? `WhatsApp: ${whatsappNumber}` : null,
    instagramHandle ? `Instagram: @${instagramHandle}` : null,
  ]
    .filter(Boolean)
    .join(", ");

  return `Generate 7 WhatsApp Status posts for a ${businessType} business.

Business details:
- Name: ${businessName}
- Type: ${businessType}
- Location: ${location || "not specified"}
- Product/service: ${productOrService}
- Price: ${price || "not specified"}
- Current offer: ${offerOrDiscount || "none"}
- Contact: ${contact || "not specified"}
- Target audience: ${targetAudience || "general customers"}

Writing style: ${toneGuide[tone]}
Goal: ${goalGuide[goal]}

Rules:
- Each post must be under 200 characters (WhatsApp Status limit)
- Vary the posts across 7 days (teasers, offers, reminders, social proof prompts, tips, behind-the-scenes)
- No income claims or guaranteed results
- No fake urgency (avoid "only 2 left!" unless explicitly given that info)
- Use minimal emojis (1-2 per post max)
- Include a call to action where natural
- Use straight quotes only

Return this exact JSON shape and nothing else:
{
  "days": [
    { "day": 1, "text": "..." },
    { "day": 2, "text": "..." },
    { "day": 3, "text": "..." },
    { "day": 4, "text": "..." },
    { "day": 5, "text": "..." },
    { "day": 6, "text": "..." },
    { "day": 7, "text": "..." }
  ]
}`;
}
