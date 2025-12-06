"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import { ExternalLink, Info } from "lucide-react"
import type { Attraction } from "@/data/attractions"

interface AttractionCardProps {
  attraction: Attraction
  index: number
}

/**
 * AttractionCard Component
 * Displays an individual attraction with image, description, and action buttons.
 * Includes hover animations and proper accessibility support.
 */
export function AttractionCard({ attraction, index }: AttractionCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -4 }}
      className="group relative bg-card rounded-2xl overflow-hidden border border-border hover:border-primary/50 transition-all duration-300 hover:shadow-xl hover:shadow-primary/5"
    >
      {/* Image container with lazy loading */}
      <div className="relative aspect-[3/2] overflow-hidden">
        <Image
          src={attraction.image || "/placeholder.svg"}
          alt={`${attraction.title} - Abu Dhabi attraction`}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
        {/* Category badge */}
        <div className="absolute top-3 left-3">
          <span className="px-3 py-1 text-xs font-medium rounded-full bg-background/80 backdrop-blur-sm text-foreground capitalize">
            {attraction.category.replace("-", " ")}
          </span>
        </div>
        {/* Gradient overlay for better text readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent opacity-60" />
      </div>

      {/* Content */}
      <div className="p-5">
        <h3 className="text-lg font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
          {attraction.title}
        </h3>
        <p className="text-sm text-muted-foreground mb-4 line-clamp-2">{attraction.description}</p>

        {/* Action buttons */}
        <div className="flex gap-3">
          <a
            href={attraction.officialSite}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-primary text-primary-foreground text-sm font-medium hover:scale-[1.02] hover:shadow-md transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-card"
            aria-label={`Visit official site for ${attraction.title}`}
          >
            <ExternalLink className="w-4 h-4" />
            Official Site
          </a>
          <a
            href={attraction.visitorInfo}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-secondary text-secondary-foreground text-sm font-medium hover:bg-secondary/80 hover:scale-[1.02] transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-card"
            aria-label={`View visitor info for ${attraction.title}`}
          >
            <Info className="w-4 h-4" />
            Visitor Info
          </a>
        </div>
      </div>
    </motion.article>
  )
}
