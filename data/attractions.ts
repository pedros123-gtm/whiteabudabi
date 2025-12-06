export interface Attraction {
  id: string
  title: string
  description: string
  image: string
  officialSite: string
  visitorInfo: string
  category: "cultural" | "theme-park" | "nature" | "landmark"
}

export interface OfferConfig {
  text: string
  enabled: boolean
  ctaText: string
  ctaLink: string
}

// Toggle offer text easily here
export const offerConfig: OfferConfig = {
  text: "Limited time: 20% off Yas Island Combo",
  enabled: true,
  ctaText: "Claim Offer",
  ctaLink: "#offer",
}

// All Abu Dhabi attractions - replace image URLs with official images
export const attractions: Attraction[] = [
  {
    id: "sheikh-zayed-mosque",
    title: "Sheikh Zayed Grand Mosque",
    description:
      "One of the world's largest mosques, featuring 82 domes, over 1,000 columns, and stunning white marble architecture.",
    image: "/sheikh-zayed-grand-mosque-abu-dhabi-white-marble-d.jpg",
    officialSite: "https://www.szgmc.gov.ae/",
    visitorInfo: "https://visitabudhabi.ae/en/where-to-go/sheikh-zayed-grand-mosque",
    category: "cultural",
  },
  {
    id: "louvre-abu-dhabi",
    title: "Louvre Abu Dhabi",
    description:
      "A universal museum showcasing art and artifacts from around the world under an iconic dome designed by Jean Nouvel.",
    image: "/louvre-abu-dhabi-museum-dome-architecture-water.jpg",
    officialSite: "https://www.louvreabudhabi.ae/",
    visitorInfo: "https://visitabudhabi.ae/en/where-to-go/louvre-abu-dhabi",
    category: "cultural",
  },
  {
    id: "ferrari-world",
    title: "Ferrari World Abu Dhabi",
    description:
      "The world's first Ferrari-branded theme park featuring Formula Rossa, the fastest roller coaster on Earth.",
    image: "/ferrari-world-abu-dhabi-red-theme-park-roller-coas.jpg",
    officialSite: "https://www.ferrariworldabudhabi.com/",
    visitorInfo: "https://visitabudhabi.ae/en/where-to-go/ferrari-world-abu-dhabi",
    category: "theme-park",
  },
  {
    id: "yas-waterworld",
    title: "Yas Waterworld",
    description:
      "A water park with over 40 rides, slides, and attractions themed around the Emirati pearl diving heritage.",
    image: "/yas-waterworld-abu-dhabi-water-park-slides-pools.jpg",
    officialSite: "https://www.yaswaterworld.com/",
    visitorInfo: "https://visitabudhabi.ae/en/where-to-go/yas-waterworld",
    category: "theme-park",
  },
  {
    id: "warner-bros-world",
    title: "Warner Bros. World Abu Dhabi",
    description:
      "An immersive indoor theme park featuring iconic characters from DC Comics, Looney Tunes, and Hanna-Barbera.",
    image: "/warner-bros-world-abu-dhabi-theme-park-indoor-ente.jpg",
    officialSite: "https://www.wbworldabudhabi.com/",
    visitorInfo: "https://visitabudhabi.ae/en/where-to-go/warner-bros-world-abu-dhabi",
    category: "theme-park",
  },
  {
    id: "qasr-al-watan",
    title: "Qasr Al Watan",
    description:
      "A majestic palace offering insights into Arabian heritage, culture, and governance with stunning interiors.",
    image: "/qasr-al-watan-palace-abu-dhabi-white-architecture-.jpg",
    officialSite: "https://www.qasralwatan.ae/",
    visitorInfo: "https://visitabudhabi.ae/en/where-to-go/qasr-al-watan",
    category: "landmark",
  },
  {
    id: "observation-deck-300",
    title: "Observation Deck at 300",
    description: "Experience breathtaking 360° views of Abu Dhabi from the 74th floor of the Etihad Towers.",
    image: "/observation-deck-at-300-abu-dhabi-skyline-panorami.jpg",
    officialSite: "https://www.jumeirah.com/",
    visitorInfo: "https://visitabudhabi.ae/en/where-to-go/observation-deck-at-300",
    category: "landmark",
  },
  {
    id: "corniche",
    title: "Abu Dhabi Corniche",
    description: "An iconic 8km waterfront promenade perfect for walking, cycling, and enjoying pristine beaches.",
    image: "/abu-dhabi-corniche-beach-waterfront-palm-trees-sky.jpg",
    officialSite: "https://visitabudhabi.ae/",
    visitorInfo: "https://visitabudhabi.ae/en/where-to-go/corniche-beach",
    category: "nature",
  },
  {
    id: "seaworld-yas-island",
    title: "SeaWorld Yas Island",
    description:
      "The region's first SeaWorld featuring marine life encounters, immersive rides, and educational experiences.",
    image: "/seaworld-yas-island-abu-dhabi-marine-park-aquarium.jpg",
    officialSite: "https://www.seaworldabudhabi.com/",
    visitorInfo: "https://visitabudhabi.ae/en/where-to-go/seaworld-yas-island",
    category: "theme-park",
  },
]

export const quickPicks = [
  { label: "Theme Parks", icon: "🎢", anchor: "#attractions" },
  { label: "Cultural Sites", icon: "🕌", anchor: "#attractions" },
  { label: "Nature & Beaches", icon: "🏖️", anchor: "#attractions" },
  { label: "Landmarks", icon: "🏛️", anchor: "#attractions" },
]
