import { HeroSection } from "@/components/hero-section"
import { CraftsmanshipSection } from "@/components/craftsmanship-section"
import { DiscoverySection } from "@/components/discovery-section"
import { TestimonialsSection } from "@/components/testimonials-section"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen">
      <HeroSection />
      <CraftsmanshipSection />
      <DiscoverySection />
      <TestimonialsSection />
      <Footer />
    </main>
  )
}
