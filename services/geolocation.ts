import type { GeocodeResponse } from "@/types/currency";

export async function getUserCurrency(latitude: number, longitude: number) {
  const params = new URLSearchParams({
    q: `${latitude},${longitude}`,
    key: process.env.OPENCAGE_API_KEY ?? "",
    language: "en",
  });

  const res = await fetch(
    `https://api.opencagedata.com/geocode/v1/json?${params}`,
  );

  if (!res.ok) {
    throw new Error("Failed to detect your location");
  }

  const data: GeocodeResponse = await res.json();
  return data.results[0].annotations.currency.iso_code;
}
