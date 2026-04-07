"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { ArrowRight } from "lucide-react"

export function CTASection() {
  return (
    <section className="py-24 lg:py-32 bg-secondary">
      <div className="max-w-[1800px] mx-auto px-6 lg:px-12">
        <div className="relative overflow-hidden rounded-lg bg-foreground text-primary-foreground">
          {/* Background Image */}
          <div 
            className="absolute inset-0 opacity-30 bg-cover bg-center"
            style={{
              backgroundImage: `url('https://images.unsplash.com/photo-1618219908412-a29a1bb7b86e?q=80&w=2854&auto=format&fit=crop')`,
            }}
          />
          
          <div className="relative py-20 lg:py-32 px-8 lg:px-16 text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <span className="text-xs tracking-[0.3em] uppercase text-primary-foreground/60 block mb-6">
                Projenizi Konuşalım
              </span>
              <h2 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-serif mb-8 max-w-4xl mx-auto text-balance">
                Hayalinizdeki Mekanı Birlikte Tasarlayalım
              </h2>
              <p className="text-lg text-primary-foreground/70 max-w-xl mx-auto mb-12">
                Projeleriniz için ücretsiz danışmanlık görüşmesi ayarlayın. 
                Fikirlerinizi dinlemek ve sizinle çalışmak için sabırsızlanıyoruz.
              </p>

              <Link
                href="/iletisim"
                className="group inline-flex items-center gap-3 bg-primary-foreground text-foreground px-10 py-5 text-sm tracking-[0.2em] uppercase hover:bg-accent hover:text-accent-foreground transition-all duration-500"
              >
                İletişime Geç
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-2" />
              </Link>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
