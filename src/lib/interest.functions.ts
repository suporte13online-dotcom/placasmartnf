import { createServerFn } from "@tanstack/react-start";
import { plaqueInterestSchema } from "./interest";

export const savePlaqueInterest = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => plaqueInterestSchema.parse(input))
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { data: interest, error } = await supabaseAdmin
      .from("plaque_interests")
      .insert({ product_name: data.productName, source: data.source })
      .select("id")
      .single();

    if (error) {
      console.error("[Plaque interest] Could not save enquiry:", error.message);
      throw new Error("Não foi possível registrar o interesse.");
    }

    return { id: interest.id };
  });
