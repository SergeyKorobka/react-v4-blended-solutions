import { cacheLife } from "next/cache";
import type {
  ConvertResponse,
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

export async function convertCurrency({ amount, from, to }: ExchangeQuery) {
  const params = new URLSearchParams({ from, to, amount: String(amount) });

  const res = await fetch(`${API_URL}/convert?${params}`, {
    headers: { apikey: process.env.API_LAYER_API_KEY ?? "" },
  });

  if (!res.ok) {
    throw new Error("Failed to convert currency");
  }

  const data: ConvertResponse = await res.json();

  const exchangeInfo: ExchangeInfo = {
    ...data.query,
    rate: data.info.rate,
    result: data.result,
  };

  return exchangeInfo;
}
