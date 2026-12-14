import { Container } from "@/components/Container/Container";
import { Section } from "@/components/Section/Section";
import { ExchangeForm } from "@/components/ExchangeForm/ExchangeForm";

export default function HomePage() {
  return (
    <Section>
      <Container>
        <ExchangeForm />
      </Container>
    </Section>
  );
}
