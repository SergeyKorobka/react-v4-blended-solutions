import type { Metadata } from "next";
import { NuqsAdapter } from "nuqs/adapters/next/app";
import "modern-normalize/modern-normalize.css";
import "./globals.css";
import { CurrencyProvider } from "@/components/CurrencyProvider/CurrencyProvider";
import { GeolocationChecker } from "@/components/GeolocationChecker/GeolocationChecker";
import { Header } from "@/components/Header/Header";

export const metadata: Metadata = {
  title: {
    default: "Currency Exchange",
    template: "%s · Currency Exchange",
  },
  description: "Convert currencies and check current exchange rates",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>
        <NuqsAdapter>
          <CurrencyProvider>
            <GeolocationChecker />
            <Header />
            <main>{children}</main>
          </CurrencyProvider>
        </NuqsAdapter>
      </body>
    </html>
  );
}
