import { Hero } from "@/components/hero"
import { QuickPicks } from "@/components/quick-picks"
import { AttractionsGrid } from "@/components/attractions-grid"
import { MapSection } from "@/components/map-section"
import { Footer } from "@/components/footer"
import { attractions } from "@/data/attractions"

// JSON-LD Structured Data for SEO
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      name: "Discover Abu Dhabi",
      url: "https://visitabudhabi.ae",
      logo: "https://visitabudhabi.ae/logo.png",
      description: "Official tourism guide for Abu Dhabi, UAE",
    },
    {
      "@type": "TouristDestination",
      name: "Abu Dhabi",
      description:
        "The capital of the United Arab Emirates, known for its cultural landmarks, theme parks, and stunning architecture.",
      touristType: ["Cultural", "Adventure", "Family"],
    },
    ...attractions.map((attraction) => ({
      "@type": "TouristAttraction",
      name: attraction.title,
      description: attraction.description,
      url: attraction.officialSite,
    })),
  ],
}

export default function HomePage() {
  return (
    <>
      {/* Structured Data for SEO */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <main className="min-h-screen">
        <Hero />
        <QuickPicks />
        <AttractionsGrid attractions={attractions} />
        <MapSection />
      </main>
      <Footer />
    </>
  )
}
