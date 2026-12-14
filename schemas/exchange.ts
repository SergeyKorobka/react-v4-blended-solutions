import { z } from "zod";

const EXCHANGE_QUERY_REGEX = /^\d+(\.\d{1,2})?\s[a-zA-Z]{3}\sin\s[a-zA-Z]{3}$/;

export const exchangeFormSchema = z.object({
  query: z
    .string()
    .trim()
    .regex(EXCHANGE_QUERY_REGEX, { error: "Use the format 15 USD in UAH" }),
});

export type ExchangeFormValues = z.infer<typeof exchangeFormSchema>;
