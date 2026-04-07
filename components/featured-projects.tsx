"use client"

import { useRef } from "react"
import Link from "next/link"
import { motion, useScroll, useTransform } from "framer-motion"
import { ArrowUpRight } from "lucide-react"

const projects = [
  {
    id: 1,
    slug: "villa-istanbul",
    title: "Villa İstanbul",
    category: "Konut",
    year: "2024",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=2953&auto=format&fit=crop",
  },
  {
    id: 2,
    slug: "ofis-levent",
    title: "Levent Ofis",
    category: "Ticari",
    year: "2024",
    image: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?q=80&w=2301&auto=format&fit=crop",
  },
  {
    id: 3,
    slug: "butik-otel",
    title: "Butik Otel Karaköy",
    category: "Konaklama",
    year: "2023",
    image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?q=80&w=2940&auto=format&fit=crop",
  },
  {
    id: 4,
    slug: "penthouse-nisantasi",
    title: "Nişantaşı Penthouse",
    category: "Konut",
    year: "2023",
    image: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?q=80&w=2940&auto=format&fit=crop",
  },
]

export function FeaturedProjects() {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  })

  const y = useTransform(scrollYProgress, [0, 1], [100, -100])

  return (
    <section ref={containerRef} className="relative py-24 lg:py-32 bg-background">
      <div className="max-w-[1800px] mx-auto px-6 lg:px-12">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="flex flex-col lg:flex-row lg:items-end lg:justify-between mb-16 lg:mb-24"
        >
          <div>
            <span className="text-xs tracking-[0.3em] uppercase text-muted-foreground block mb-4">
              Öne Çıkan Projeler
            </span>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif">
              Seçilmiş Çalışmalar
            </h2>
          </div>
          <Link
            href="/projeler"
            className="mt-6 lg:mt-0 inline-flex items-center gap-2 text-sm tracking-[0.15em] uppercase hover:text-accent transition-colors group"
          >
            Tümünü Gör
            <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
          </Link>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Link
                href={`/projeler/${project.slug}`}
                className="group block relative overflow-hidden"
              >
                <div className="aspect-[4/3] overflow-hidden bg-muted relative">
                  <motion.div
                    style={index % 2 === 0 ? { y } : undefined}
                    className="absolute inset-0 w-full h-[120%] bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                  >
                    <div
                      className="w-full h-full bg-cover bg-center"
                      style={{
                        backgroundImage: `url('${project.image}')`,
                      }}
                    />
                  </motion.div>
                </div>

                {/* Overlay */}
                <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/20 transition-colors duration-500" />

                {/* Content */}
                <div className="mt-6 flex items-start justify-between">
                  <div>
                    <h3 className="text-xl lg:text-2xl font-serif mb-1 group-hover:text-accent transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {project.category}
                    </p>
                  </div>
                  <span className="text-sm text-muted-foreground">
                    {project.year}
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
