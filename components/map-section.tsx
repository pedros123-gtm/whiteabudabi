"use client"

import { motion } from "framer-motion"
import { MapPin, Compass, Clock, Phone } from "lucide-react"

/**
 * MapSection Component
 * A stub section for embedding a map later.
 * Currently displays useful visitor tips and contact information.
 */
export function MapSection() {
  const tips = [
    {
      icon: Clock,
      title: "Best Time to Visit",
      description:
        "October to April offers pleasant weather (20-30°C). Avoid summer months when temperatures exceed 40°C.",
    },
    {
      icon: Compass,
      title: "Getting Around",
      description: "Use taxis, ride-sharing apps, or the public bus network. Many attractions offer shuttle services.",
    },
    {
      icon: MapPin,
      title: "Key Areas",
      description: "Yas Island for theme parks, Saadiyat Island for culture, Downtown for landmarks and shopping.",
    },
    {
      icon: Phone,
      title: "Visitor Support",
      description: "Visit Abu Dhabi hotline: +971 2 444 0444. Available 24/7 for tourist assistance.",
    },
  ]

  return (
    <section id="map" className="py-20 px-4 bg-card/50">
      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">Map & Visitor Tips</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Plan your Abu Dhabi adventure with helpful tips and local insights.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Map placeholder */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-secondary border border-border"
          >
            {/* Replace this with an actual map embed (Google Maps, Mapbox, etc.) */}
            <div className="absolute inset-0 flex flex-col items-center justify-center text-muted-foreground">
              <MapPin className="w-12 h-12 mb-4 text-primary" />
              <p className="text-lg font-medium">Interactive Map</p>
              <p className="text-sm">Coming Soon</p>
              <p className="text-xs mt-2 max-w-xs text-center">
                {/* Developer note: Replace with embed code */}
                Replace with Google Maps or Mapbox embed
              </p>
            </div>
          </motion.div>

          {/* Visitor tips grid */}
          <div className="grid gap-4">
            {tips.map((tip, index) => (
              <motion.div
                key={tip.title}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="flex gap-4 p-4 rounded-xl bg-card border border-border hover:border-primary/30 transition-colors"
              >
                <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                  <tip.icon className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-1">{tip.title}</h3>
                  <p className="text-sm text-muted-foreground">{tip.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
