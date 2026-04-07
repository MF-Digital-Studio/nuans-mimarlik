"use client"

import { useRef } from "react"
import { motion, useScroll, useTransform } from "framer-motion"

export function BrandManifesto() {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  })

  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0])
  const y = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [100, 0, 0, -100])

  return (
    <section 
      ref={containerRef} 
      className="relative py-32 lg:py-48 bg-background overflow-hidden"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 w-full h-full">
          {Array.from({ length: 20 }).map((_, i) => (
            <div
              key={i}
              className="absolute h-px bg-foreground"
              style={{
                top: `${i * 5}%`,
                left: 0,
                right: 0,
              }}
            />
          ))}
        </div>
      </div>

      <motion.div
        style={{ opacity, y }}
        className="relative max-w-5xl mx-auto px-6 lg:px-12 text-center"
      >
        <span className="text-xs tracking-[0.3em] uppercase text-muted-foreground block mb-8">
          Manifestomuz
        </span>

        <h2 className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-serif leading-[1.4] text-balance">
          Bir mekan sadece duvarlardan ibaret değildir.{" "}
          <span className="italic text-accent">Bir mekan, yaşanan anların toplamıdır.</span>{" "}
          Biz her projede, o anların güzelliğini tasarlıyoruz.
        </h2>

        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, delay: 0.3 }}
          className="w-24 h-px bg-foreground mx-auto mt-12"
        />

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mt-8 text-lg text-muted-foreground max-w-2xl mx-auto"
        >
          2015&apos;ten bu yana, İstanbul&apos;un kalbinde, mekanları dönüştürüyoruz. 
          Her projeye, hikayesiyle yaklaşıyoruz.
        </motion.p>
      </motion.div>
    </section>
  )
}
