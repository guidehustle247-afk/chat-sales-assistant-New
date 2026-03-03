import { BusinessInputs, PromoType, BroadcastTone } from "../types";

const promoDescriptions: Record<PromoType, string> = {
  discount: "announcing a price discount or sale",
  new_product: "launching a new product or service",
  limited_stock: "informing customers that stock is limited (only use if seller confirmed limited stock)",
  restock: "a product that was out of stock is now available again",
  seasonal: "a seasonal promotion tied to a time of year, holiday, or event",
};

export function buildBroadcastPrompt(
  inputs: BusinessInputs,
  promoType: PromoType,
  broadcastTone: BroadcastTone
): string {
  const {
    businessName,
    businessType,
    productOrService,
    price,
    offerOrDiscount,
    whatsappNumber,
    instagramHandle,
    targetAudience,
  } = inputs;

  const toneGuide: Record<BroadcastTone, string> = {
    soft: "gentle and inviting, low pressure",
    direct: "punchy and to the point",
    professional: "clear, polished, and credible",
  };

  const contact = [
    whatsappNumber ? `WhatsApp: ${whatsappNumber}` : null,
    instagramHandle ? `Instagram: @${instagramHandle}` : null,
  ]
    .filter(Boolean)
    .join(", ");

  return `Generate 3 WhatsApp broadcast messages for a ${businessType} business.

Business details:
- Name: ${businessName}
- Product/service: ${productOrService}
- Price: ${price || "not specified"}
- Offer/discount: ${offerOrDiscount || "none"}
- Contact: ${contact || "not specified"}
- Target audience: ${targetAudience || "existing customers"}

Promotion type: ${promoDescriptions[promoType]}
Tone: ${toneGuide[broadcastTone]}

Rules:
- Each message must be self-contained (broadcast recipients may not know the sender well)
- No income claims or guaranteed results
- Do not fabricate scarcity or urgency not supported by the details given
- Use straight quotes only
- Max 2 emojis per message
- Each message should be under 300 characters
- Include a clear call to action in each message
- Vary the 3 messages: different openers, different angles, not copies of each other

Return this exact JSON and nothing else:
{
  "promoType": "${promoType}",
  "messages": ["...", "...", "..."]
}`;
}
