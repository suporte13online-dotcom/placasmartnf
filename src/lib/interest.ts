import { z } from "zod";

export const plaqueModels = [
  "Google Azul",
  "Google Preta",
  "Instagram",
  "Cardápio",
  "Pix",
  "Wi-Fi",
  "WhatsApp",
] as const;

export const GENERAL_INTEREST = "Atendimento geral";
export const smartCardModels = ["Cartão Google", "Cartão Instagram", "Cartão WhatsApp"] as const;
export const interestProducts = [...plaqueModels, ...smartCardModels, GENERAL_INTEREST] as const;
export const interestSources = [
  "catalog",
  "header",
  "hero",
  "purchase",
  "video",
  "faq",
  "contact",
  "footer",
] as const;

export const plaqueInterestSchema = z.object({
  productName: z.enum(interestProducts),
  source: z.enum(interestSources),
});

export type PlaqueModel = (typeof plaqueModels)[number];
export type InterestProduct = (typeof interestProducts)[number];
export type InterestSource = (typeof interestSources)[number];
export type PlaqueInterestInput = z.infer<typeof plaqueInterestSchema>;
