import { cacheLife } from "next/cache";
import type {
  ExchangeInfo,
  ExchangeQuery,
  LatestRatesResponse,
} from "@/types/currency";

const API_URL = "https://api.apilayer.com/exchangerates_data";

export async function getLatestRates() {
  "use cache";
  cacheLife("hours");

  const res = await fetch(`${API_URL}/latest`, {
    headers: { apikey: process.env.API_LAYER_API_KEY ?? "" },
  });

  if (!res.ok) {
    throw new Error("Failed to load exchange rates");
  }

  const data: LatestRatesResponse = await res.json();
  return data.rates;
}

// Ендпоінт /convert на безкоштовному тарифі apilayer недоступний, тому
// конвертуємо за курсами з getLatestRates. Курси приходять відносно однієї
// валюти бекенда, тож курс from → to — це rates[to] / rates[from].
// Курси кешовані, тому конвертація не витрачає запитів до API.
export async function convertCurrency({
  amount,
  from,
  to,
}: ExchangeQuery): Promise<ExchangeInfo> {
  const rates = await getLatestRates();
  const fromRate = rates[from];
  const toRate = rates[to];

  if (!fromRate || !toRate) {
    throw new Error("Unknown currency code");
  }

  const rate = toRate / fromRate;

  return { amount, from, to, rate, result: amount * rate };
}
