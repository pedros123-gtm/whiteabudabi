"use client"

import { motion } from "framer-motion"
import { AttractionCard } from "./attraction-card"
import type { Attraction } from "@/data/attractions"

interface AttractionsGridProps {
  attractions: Attraction[]
}

export function AttractionsGrid({ attractions }: AttractionsGridProps) {
  return (
    <section id="attractions" className="py-20 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">Top Attractions</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Explore the best that Abu Dhabi has to offer — from awe-inspiring architecture to adrenaline-pumping
            adventures.
          </p>
        </motion.div>

        {/* Grid with auto-fit for responsive layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {attractions.map((attraction, index) => (
            <AttractionCard key={attraction.id} attraction={attraction} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
