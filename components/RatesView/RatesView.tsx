"use client";

import { parseAsString, useQueryState } from "nuqs";
import type { Rate, Rates } from "@/types/currency";
import { useCurrency } from "@/components/CurrencyProvider/CurrencyProvider";
import { Heading } from "@/components/Heading/Heading";
import { Filter } from "@/components/Filter/Filter";
import { RatesList } from "@/components/RatesList/RatesList";
import { Loader } from "@/components/Loader/Loader";

type RatesViewProps = {
  rates: Rates;
};

export function RatesView({ rates }: RatesViewProps) {
  const { baseCurrency, hasHydrated } = useCurrency();
  const [filter] = useQueryState("filter", parseAsString.withDefault(""));

  if (!hasHydrated || !baseCurrency) {
    return <Loader />;
  }

  const baseRate = rates[baseCurrency];

  if (!baseRate) {
    return (
      <Heading
        error
        title={`Something went wrong...😐 We have no rates for ${baseCurrency}!`}
      />
    );
  }

  // Курси приходять відносно однієї валюти бекенда, тому курс
  // 1 code у базовій валюті — це baseRate / value
  const filteredRates: Rate[] = Object.entries(rates)
    .filter(
      ([code]) =>
        code !== baseCurrency &&
        code.toLowerCase().includes(filter.trim().toLowerCase()),
    )
    .map(([code, value]) => ({ code, value: (baseRate / value).toFixed(2) }));

  return (
    <>
      <Heading
        info
        bottom
        title={`$ $ $ Current exchange rate for 1 ${baseCurrency} $ $ $`}
      />
      <Filter />
      {filteredRates.length > 0 ? (
        <RatesList rates={filteredRates} />
      ) : (
        <Heading info title="No currencies match your filter🧐" />
      )}
    </>
  );
}
