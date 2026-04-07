"use client"

import { useRef, useState } from "react"
import { useParams, notFound } from "next/navigation"
import Link from "next/link"
import { motion, useScroll, useTransform } from "framer-motion"
import { ArrowLeft, ArrowRight, X } from "lucide-react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { getProjectBySlug, projects } from "@/lib/projects-data"

export default function ProjectDetailPage() {
  const params = useParams()
  const slug = params.slug as string
  const project = getProjectBySlug(slug)
  
  const [lightboxImage, setLightboxImage] = useState<string | null>(null)
  const [comparePosition, setComparePosition] = useState(50)
  
  const heroRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  })

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"])
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0])

  if (!project) {
    notFound()
  }

  const currentIndex = projects.findIndex(p => p.slug === slug)
  const prevProject = currentIndex > 0 ? projects[currentIndex - 1] : null
  const nextProject = currentIndex < projects.length - 1 ? projects[currentIndex + 1] : null

  return (
    <>
      <Header />
      <main>
        {/* Hero Section */}
        <section ref={heroRef} className="relative h-[80vh] lg:h-screen overflow-hidden">
          <motion.div style={{ y }} className="absolute inset-0">
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{ backgroundImage: `url('${project.heroImage}')` }}
            />
            <div className="absolute inset-0 bg-foreground/30" />
          </motion.div>

          <motion.div
            style={{ opacity }}
            className="relative h-full flex items-end pb-16 lg:pb-24 px-6"
          >
            <div className="max-w-[1800px] mx-auto w-full lg:px-6">
              <motion.span
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="text-xs tracking-[0.3em] uppercase text-primary-foreground/70 block mb-4"
              >
                {project.category} — {project.year}
              </motion.span>
              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="text-5xl md:text-7xl lg:text-8xl font-serif text-primary-foreground"
              >
                {project.title}
              </motion.h1>
            </div>
          </motion.div>
        </section>

        {/* Project Info */}
        <section className="py-16 lg:py-24 bg-background">
          <div className="max-w-[1800px] mx-auto px-6 lg:px-12">
            <div className="grid lg:grid-cols-3 gap-12 lg:gap-24">
              {/* Overview */}
              <div className="lg:col-span-2">
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8 }}
                >
                  <span className="text-xs tracking-[0.3em] uppercase text-muted-foreground block mb-4">
                    Proje Özeti
                  </span>
                  <p className="text-2xl lg:text-3xl font-serif leading-relaxed">
                    {project.overview}
                  </p>
                </motion.div>
              </div>

              {/* Details */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="space-y-6"
              >
                <div className="py-4 border-b border-border">
                  <span className="text-xs tracking-[0.2em] uppercase text-muted-foreground block mb-2">
                    Konum
                  </span>
                  <span className="text-lg">{project.location}</span>
                </div>
                <div className="py-4 border-b border-border">
                  <span className="text-xs tracking-[0.2em] uppercase text-muted-foreground block mb-2">
                    Alan
                  </span>
                  <span className="text-lg">{project.area}</span>
                </div>
                <div className="py-4 border-b border-border">
                  <span className="text-xs tracking-[0.2em] uppercase text-muted-foreground block mb-2">
                    Süre
                  </span>
                  <span className="text-lg">{project.duration}</span>
                </div>
                <div className="py-4 border-b border-border">
                  <span className="text-xs tracking-[0.2em] uppercase text-muted-foreground block mb-2">
                    Yıl
                  </span>
                  <span className="text-lg">{project.year}</span>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Image Gallery */}
        <section className="py-8 bg-background">
          <div className="max-w-[1800px] mx-auto px-6 lg:px-12">
            <div className="grid md:grid-cols-2 gap-4 lg:gap-8">
              {project.images.map((image, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className={`cursor-pointer ${index === 0 ? "md:col-span-2" : ""}`}
                  onClick={() => setLightboxImage(image)}
                >
                  <div
                    className={`${index === 0 ? "aspect-[21/9]" : "aspect-[4/3]"} bg-cover bg-center hover:opacity-90 transition-opacity`}
                    style={{ backgroundImage: `url('${image}')` }}
                  />
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Concept Section */}
        <section className="py-24 lg:py-32 bg-secondary">
          <div className="max-w-[1800px] mx-auto px-6 lg:px-12">
            <div className="grid lg:grid-cols-2 gap-16 lg:gap-24">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
              >
                <span className="text-xs tracking-[0.3em] uppercase text-muted-foreground block mb-4">
                  Konsept & İlham
                </span>
                <h2 className="text-3xl lg:text-4xl font-serif mb-6">Tasarım Hikayesi</h2>
                <p className="text-muted-foreground leading-relaxed">{project.concept}</p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                <span className="text-xs tracking-[0.3em] uppercase text-muted-foreground block mb-4">
                  Süreç
                </span>
                <h2 className="text-3xl lg:text-4xl font-serif mb-6">Tasarım Süreci</h2>
                <p className="text-muted-foreground leading-relaxed">{project.process}</p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Custom Furniture */}
        {project.furniture.length > 0 && (
          <section className="py-24 lg:py-32 bg-background">
            <div className="max-w-[1800px] mx-auto px-6 lg:px-12">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="text-center mb-16"
              >
                <span className="text-xs tracking-[0.3em] uppercase text-muted-foreground block mb-4">
                  Özel Tasarım
                </span>
                <h2 className="text-3xl lg:text-4xl font-serif">Proje İçin Tasarlanan Mobilyalar</h2>
              </motion.div>

              <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
                {project.furniture.map((item, index) => (
                  <motion.div
                    key={item.name}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    className="group"
                  >
                    <div
                      className="aspect-square bg-cover bg-center mb-6 group-hover:opacity-90 transition-opacity cursor-pointer"
                      style={{ backgroundImage: `url('${item.image}')` }}
                      onClick={() => setLightboxImage(item.image)}
                    />
                    <h3 className="text-xl font-serif mb-2">{item.name}</h3>
                    <p className="text-sm text-muted-foreground">{item.description}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Before/After Comparison */}
        {project.beforeAfter && (
          <section className="py-24 lg:py-32 bg-secondary">
            <div className="max-w-[1800px] mx-auto px-6 lg:px-12">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="text-center mb-16"
              >
                <span className="text-xs tracking-[0.3em] uppercase text-muted-foreground block mb-4">
                  Dönüşüm
                </span>
                <h2 className="text-3xl lg:text-4xl font-serif">Önce & Sonra</h2>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="relative aspect-[16/9] overflow-hidden cursor-ew-resize"
                onMouseMove={(e) => {
                  const rect = e.currentTarget.getBoundingClientRect()
                  const x = ((e.clientX - rect.left) / rect.width) * 100
                  setComparePosition(Math.min(Math.max(x, 0), 100))
                }}
                onTouchMove={(e) => {
                  const rect = e.currentTarget.getBoundingClientRect()
                  const x = ((e.touches[0].clientX - rect.left) / rect.width) * 100
                  setComparePosition(Math.min(Math.max(x, 0), 100))
                }}
              >
                {/* After Image (Full) */}
                <div
                  className="absolute inset-0 bg-cover bg-center"
                  style={{ backgroundImage: `url('${project.beforeAfter.after}')` }}
                />
                
                {/* Before Image (Clipped) */}
                <div
                  className="absolute inset-0 bg-cover bg-center"
                  style={{
                    backgroundImage: `url('${project.beforeAfter.before}')`,
                    clipPath: `inset(0 ${100 - comparePosition}% 0 0)`,
                  }}
                />

                {/* Slider Line */}
                <div
                  className="absolute top-0 bottom-0 w-1 bg-primary-foreground"
                  style={{ left: `${comparePosition}%`, transform: "translateX(-50%)" }}
                >
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-primary-foreground rounded-full flex items-center justify-center">
                    <ArrowLeft className="w-3 h-3 text-foreground" />
                    <ArrowRight className="w-3 h-3 text-foreground" />
                  </div>
                </div>

                {/* Labels */}
                <div className="absolute bottom-6 left-6 bg-foreground/80 text-primary-foreground px-4 py-2 text-sm">
                  Önce
                </div>
                <div className="absolute bottom-6 right-6 bg-foreground/80 text-primary-foreground px-4 py-2 text-sm">
                  Sonra
                </div>
              </motion.div>
            </div>
          </section>
        )}

        {/* Project Navigation */}
        <section className="py-16 lg:py-24 bg-primary text-primary-foreground">
          <div className="max-w-[1800px] mx-auto px-6 lg:px-12">
            <div className="grid md:grid-cols-2 gap-8">
              {prevProject ? (
                <Link
                  href={`/projeler/${prevProject.slug}`}
                  className="group flex items-center gap-4"
                >
                  <ArrowLeft className="w-6 h-6 transition-transform group-hover:-translate-x-2" />
                  <div>
                    <span className="text-xs tracking-[0.2em] uppercase text-primary-foreground/60 block mb-1">
                      Önceki Proje
                    </span>
                    <span className="text-xl lg:text-2xl font-serif">{prevProject.title}</span>
                  </div>
                </Link>
              ) : (
                <div />
              )}

              {nextProject && (
                <Link
                  href={`/projeler/${nextProject.slug}`}
                  className="group flex items-center justify-end gap-4 text-right"
                >
                  <div>
                    <span className="text-xs tracking-[0.2em] uppercase text-primary-foreground/60 block mb-1">
                      Sonraki Proje
                    </span>
                    <span className="text-xl lg:text-2xl font-serif">{nextProject.title}</span>
                  </div>
                  <ArrowRight className="w-6 h-6 transition-transform group-hover:translate-x-2" />
                </Link>
              )}
            </div>
          </div>
        </section>
      </main>
      <Footer />

      {/* Lightbox */}
      {lightboxImage && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] bg-foreground/95 flex items-center justify-center p-4"
          onClick={() => setLightboxImage(null)}
        >
          <button
            className="absolute top-6 right-6 p-2 text-primary-foreground hover:text-accent transition-colors"
            onClick={() => setLightboxImage(null)}
            aria-label="Kapat"
          >
            <X className="w-8 h-8" />
          </button>
          <img
            src={lightboxImage}
            alt="Project image"
            className="max-w-full max-h-[90vh] object-contain"
          />
        </motion.div>
      )}
    </>
  )
}
