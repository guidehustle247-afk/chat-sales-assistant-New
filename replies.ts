import { BusinessInputs, EnquiryScenario } from "../types";

const scenarioDescriptions: Record<EnquiryScenario, string> = {
  how_much: 'customer asks "how much?" or "what is the price?"',
  delivery: 'customer asks about delivery, pickup, or how to get the product',
  discount_request: 'customer asks for a discount, lower price, or better deal',
  location: 'customer asks where the business is located or how to find it',
  later: 'customer says they will come back later or are not ready to buy yet',
  account_details: 'customer asks for bank account or payment details',
};

export function buildRepliesPrompt(inputs: BusinessInputs, scenario: EnquiryScenario): string {
  const {
    businessName,
    businessType,
    productOrService,
    price,
    deliveryOrBookingInfo,
    offerOrDiscount,
    whatsappNumber,
    instagramHandle,
    tone,
  } = inputs;

  const toneGuide: Record<string, string> = {
    friendly: "warm, conversational, like a helpful friend",
    direct: "short and clear, no filler",
    professional: "polished but approachable",
  };

  const contact = [
    whatsappNumber ? `WhatsApp: ${whatsappNumber}` : null,
    instagramHandle ? `Instagram: @${instagramHandle}` : null,
  ]
    .filter(Boolean)
    .join(", ");

  return `Generate 3 WhatsApp reply variants for a ${businessType} business responding to a customer enquiry.

Business details:
- Name: ${businessName}
- Product/service: ${productOrService}
- Price: ${price || "not specified"}
- Delivery/booking info: ${deliveryOrBookingInfo || "not specified"}
- Current offer: ${offerOrDiscount || "none"}
- Contact: ${contact || "not specified"}

Customer scenario: ${scenarioDescriptions[scenario]}

Writing style: ${toneGuide[tone]}

Produce 3 variants:
1. short: 1-2 sentences. Answer the question directly. Include a call to action.
2. detailed: 3-5 sentences. Answer fully, add relevant context (price, delivery, offer if applicable), include call to action.
3. closing: 2-3 sentences. Gently follow up if they go quiet after this reply. Polite, not pushy.

Rules:
- No fake urgency
- No guaranteed results or income claims
- Use straight quotes only
- 1-2 emojis max per message
- Make it sound like a real human wrote it

Return this exact JSON and nothing else:
{
  "scenario": "${scenario}",
  "variants": {
    "short": "...",
    "detailed": "...",
    "closing": "..."
  }
}`;
}
