"use client";

import { useEffect } from "react";
import { useCurrency } from "@/components/CurrencyProvider/CurrencyProvider";
import { getBaseCurrencyAction } from "@/actions/currency";

const DEFAULT_CURRENCY = "USD";

export function GeolocationChecker() {
  const { baseCurrency, setBaseCurrency, hasHydrated } = useCurrency();

  useEffect(() => {
    if (!hasHydrated || baseCurrency) return;

    const options = {
      enableHighAccuracy: true,
      timeout: 5000,
      maximumAge: 0,
    };

    const success = async ({ coords }: GeolocationPosition) => {
      const currency = await getBaseCurrencyAction(
        coords.latitude,
        coords.longitude,
      );
      setBaseCurrency(currency ?? DEFAULT_CURRENCY);
    };

    const error = () => {
      setBaseCurrency(DEFAULT_CURRENCY);
    };

    navigator.geolocation.getCurrentPosition(success, error, options);
  }, [hasHydrated, baseCurrency, setBaseCurrency]);

  return null;
}
