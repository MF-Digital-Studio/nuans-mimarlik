"use client"

import { useState, useRef } from "react"
import Link from "next/link"
import { motion, useScroll, useTransform } from "framer-motion"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { projects, categories } from "@/lib/projects-data"

export default function ProjectsPage() {
  const [activeCategory, setActiveCategory] = useState("tumu")
  const heroRef = useRef<HTMLDivElement>(null)
  
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  })

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"])
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0])

  const filteredProjects = activeCategory === "tumu" 
    ? projects 
    : projects.filter(p => p.categorySlug === activeCategory)

  return (
    <>
      <Header />
      <main>
        {/* Hero Section */}
        <section ref={heroRef} className="relative h-[60vh] lg:h-[70vh] overflow-hidden">
          <motion.div style={{ y }} className="absolute inset-0">
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{
                backgroundImage: `url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2940&auto=format&fit=crop')`,
              }}
            />
            <div className="absolute inset-0 bg-foreground/40" />
          </motion.div>

          <motion.div
            style={{ opacity }}
            className="relative h-full flex items-center justify-center text-center px-6"
          >
            <div>
              <motion.span
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="text-xs tracking-[0.3em] uppercase text-primary-foreground/70 block mb-6"
              >
                Portfolyo
              </motion.span>
              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="text-4xl md:text-6xl lg:text-7xl font-serif text-primary-foreground"
              >
                Projelerimiz
              </motion.h1>
            </div>
          </motion.div>
        </section>

        {/* Filter & Projects */}
        <section className="py-16 lg:py-24 bg-background">
          <div className="max-w-[1800px] mx-auto px-6 lg:px-12">
            {/* Category Filter */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="flex flex-wrap justify-center gap-4 mb-16 lg:mb-24"
            >
              {categories.map((category) => (
                <button
                  key={category.slug}
                  onClick={() => setActiveCategory(category.slug)}
                  className={`px-6 py-3 text-sm tracking-[0.15em] uppercase transition-all duration-300 ${
                    activeCategory === category.slug
                      ? "bg-foreground text-primary-foreground"
                      : "bg-secondary text-foreground hover:bg-muted"
                  }`}
                >
                  {category.label}
                </button>
              ))}
            </motion.div>

            {/* Projects Grid */}
            <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
              {filteredProjects.map((project, index) => (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 50 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  layout
                >
                  <Link
                    href={`/projeler/${project.slug}`}
                    className="group block"
                  >
                    <div className="relative aspect-[4/3] overflow-hidden bg-muted">
                      <motion.div
                        className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                        style={{ backgroundImage: `url('${project.heroImage}')` }}
                      />
                      <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/20 transition-colors duration-500" />
                      
                      {/* Hover Overlay */}
                      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                        <span className="bg-primary-foreground text-foreground px-6 py-3 text-sm tracking-[0.15em] uppercase">
                          Projeyi İncele
                        </span>
                      </div>
                    </div>

                    <div className="mt-6 flex items-start justify-between">
                      <div>
                        <h2 className="text-2xl lg:text-3xl font-serif mb-2 group-hover:text-accent transition-colors">
                          {project.title}
                        </h2>
                        <div className="flex items-center gap-4 text-sm text-muted-foreground">
                          <span>{project.category}</span>
                          <span className="w-1 h-1 bg-muted-foreground rounded-full" />
                          <span>{project.location}</span>
                        </div>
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
      </main>
      <Footer />
    </>
  )
}
