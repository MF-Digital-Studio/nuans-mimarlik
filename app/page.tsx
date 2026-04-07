import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { RoomExperience } from "@/components/room-experience"
import { FurnitureShowcase } from "@/components/furniture-showcase"
import { FeaturedProjects } from "@/components/featured-projects"
import { ServicesPreview } from "@/components/services-preview"
import { BrandManifesto } from "@/components/brand-manifesto"
import { CTASection } from "@/components/cta-section"
import { Footer } from "@/components/footer"

export default function HomePage() {
  return (
    <>
      <Header />
      <main className="relative">
        <HeroSection />
        <RoomExperience />
        <FurnitureShowcase />
        <FeaturedProjects />
        <ServicesPreview />
        <BrandManifesto />
        <CTASection />
      </main>
      <Footer />
    </>
  )
}
