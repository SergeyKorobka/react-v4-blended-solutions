"use server";

import { getUserCurrency } from "@/services/geolocation";

// TODO (крок 5): напиши Server Action exchangeAction(values: unknown):
// перевір дані через exchangeFormSchema.safeParse, перетвори рядок
// "15 USD in UAH" на об'єкт { amount, from, to } функцією parseExchangeQuery
// з utils/parseExchangeQuery.ts, у try виклич convertCurrency і поверни
// { data }, у catch поверни { error } (див. ТЗ)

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
