import { Container } from "@/components/layout/Container";
import { FeatureStrip } from "@/components/home/FeatureStrip";
import { Hero } from "@/components/home/Hero";
import { homePageMetadata } from "@/lib/seo";

export const metadata = homePageMetadata;

export default function HomePage() {
  return (
    <>
      <Hero />
      <Container>
        <FeatureStrip />
      </Container>
    </>
  );
}
