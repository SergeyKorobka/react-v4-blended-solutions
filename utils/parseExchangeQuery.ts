import type { ExchangeQuery } from "@/types/currency";

// "15 USD in UAH" → { amount: 15, from: "USD", to: "UAH" }
export function parseExchangeQuery(query: string): ExchangeQuery {
  const [amount, from, , to] = query.trim().split(/\s+/);

  return {
    amount: Number(amount),
    from: from.toUpperCase(),
    to: to.toUpperCase(),
  };
}
