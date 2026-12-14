"use server";

import { convertCurrency } from "@/services/exchange";
import { getUserCurrency } from "@/services/geolocation";
import { exchangeFormSchema } from "@/schemas/exchange";
import { parseExchangeQuery } from "@/utils/parseExchangeQuery";

export async function exchangeAction(values: unknown) {
  const result = exchangeFormSchema.safeParse(values);

  if (!result.success) {
    return { error: "Use the format 15 USD in UAH" };
  }

  try {
    const exchangeInfo = await convertCurrency(
      parseExchangeQuery(result.data.query),
    );
    return { data: exchangeInfo };
  } catch {
    return {
      error: "Something went wrong...😐 Check the data validity and try again!",
    };
  }
}

export async function getBaseCurrencyAction(
  latitude: number,
  longitude: number,
) {
  try {
    return await getUserCurrency(latitude, longitude);
  } catch {
    return null;
  }
}
