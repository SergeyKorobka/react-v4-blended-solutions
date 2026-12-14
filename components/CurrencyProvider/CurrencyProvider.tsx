"use client";

import { createContext, use } from "react";
import { useIsClient, useLocalStorage } from "usehooks-ts";

type CurrencyContextValue = {
  baseCurrency: string;
  setBaseCurrency: (currency: string) => void;
  hasHydrated: boolean;
};

const CurrencyContext = createContext<CurrencyContextValue | null>(null);

type CurrencyProviderProps = {
  children: React.ReactNode;
};

export function CurrencyProvider({ children }: CurrencyProviderProps) {
  // initializeWithValue: false — значення з localStorage хук читає після
  // гідратації, тому перший рендер у браузері збігається з HTML сервера
  const [baseCurrency, setBaseCurrency] = useLocalStorage("base-currency", "", {
    initializeWithValue: false,
  });
  // true після гідратації: тоді baseCurrency вже прочитано з localStorage
  const hasHydrated = useIsClient();

  return (
    <CurrencyContext value={{ baseCurrency, setBaseCurrency, hasHydrated }}>
      {children}
    </CurrencyContext>
  );
}

export function useCurrency() {
  const context = use(CurrencyContext);

  if (!context) {
    throw new Error("useCurrency must be used inside CurrencyProvider");
  }

  return context;
}
