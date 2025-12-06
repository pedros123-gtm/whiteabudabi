"use client"

import { motion } from "framer-motion"
import { quickPicks } from "@/data/attractions"

export function QuickPicks() {
  return (
    <section className="py-12 px-4 border-y border-border/50">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex flex-wrap items-center justify-center gap-4 md:gap-8"
        >
          <span className="text-muted-foreground text-sm font-medium uppercase tracking-wider">Quick Picks</span>
          {quickPicks.map((pick, index) => (
            <motion.a
              key={pick.label}
              href={pick.anchor}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="flex items-center gap-2 px-4 py-2 rounded-lg bg-card border border-border hover:border-primary/50 hover:bg-card/80 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <span className="text-xl" role="img" aria-label={pick.label}>
                {pick.icon}
              </span>
              <span className="text-sm font-medium text-foreground">{pick.label}</span>
            </motion.a>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
