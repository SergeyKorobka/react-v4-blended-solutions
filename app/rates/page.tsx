import { Suspense } from "react";
import type { Metadata } from "next";
import { getLatestRates } from "@/services/exchange";
import { Container } from "@/components/Container/Container";
import { Section } from "@/components/Section/Section";
import { Loader } from "@/components/Loader/Loader";
import { RatesView } from "@/components/RatesView/RatesView";

export const metadata: Metadata = {
  title: "Rates",
};

export default function RatesPage() {
  return (
    <Section>
      <Container>
        <Suspense fallback={<Loader />}>
          <RatesContent />
        </Suspense>
      </Container>
    </Section>
  );
}

async function RatesContent() {
  const rates = await getLatestRates();

  return <RatesView rates={rates} />;
}
