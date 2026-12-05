import { describe, expect, it } from "vitest";
import { GOOGLE_REVIEW_URL, instagramUrl, whatsappCardUrl, whatsappUrl } from "./contact";

describe("Official WhatsApp contact", () => {
  it("sends enquiries to the supplied (22) 98160-5225 number", () => {
    expect(new URL(whatsappUrl()).pathname).toBe("/5522981605225");
  });
  it.each(["Google Azul", "Google Preta", "Instagram", "Cardápio", "Pix", "Wi-Fi", "WhatsApp"])("keeps the existing enquiry message for %s", (model) => {
    const url = new URL(whatsappUrl(model));
    expect(url.pathname).toBe("/5522981605225");
    expect(url.searchParams.get("text")).toBe(`Olá, Cássio! Tenho interesse na plaquinha ${model} da PlacaSmartNF.`);
  });
});

describe("Official Instagram contact", () => {
  it("opens the supplied @consultorgoogle_ profile directly", () => {
    expect(instagramUrl()).toBe("https://www.instagram.com/consultorgoogle_/");
  });
});

describe("Official Google reviews", () => {
  it("opens the supplied direct review page", () => {
    expect(GOOGLE_REVIEW_URL).toBe("https://g.page/r/CW0guWAmU5-9EAE/review");
  });
});

describe("Smart card enquiries", () => {
  it.each(["Google", "Instagram", "WhatsApp"])("identifies the %s card at the same official contact", (model) => {
    const url = new URL(whatsappCardUrl(model));
    expect(url.pathname).toBe("/5522981605225");
    expect(url.searchParams.get("text")).toBe(`Olá, Cássio! Tenho interesse no cartão inteligente ${model} da PlacaSmartNF.`);
  });
});