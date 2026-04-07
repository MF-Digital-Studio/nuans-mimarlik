"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"

const services = [
  {
    id: 1,
    number: "01",
    title: "İç Mimari Tasarım",
    description: "Yaşam alanlarınızı hayallerinize uygun şekilde yeniden tasarlıyoruz. Her detay, sizin için özel olarak düşünülüyor.",
    href: "/hizmetler#ic-mimari",
  },
  {
    id: 2,
    number: "02",
    title: "Özel Mobilya Tasarımı",
    description: "El yapımı, benzersiz mobilyalar. Mekanınıza özel tasarlanan parçalar ile fark yaratın.",
    href: "/hizmetler#mobilya",
  },
  {
    id: 3,
    number: "03",
    title: "3D Görselleştirme",
    description: "Projenizi gerçeğe dönüşmeden önce görün. Fotorealistik render ve sanal turlar.",
    href: "/hizmetler#3d",
  },
  {
    id: 4,
    number: "04",
    title: "Anahtar Teslim Projeler",
    description: "Tasarımdan uygulamaya, her aşamada yanınızdayız. Stresten uzak, sorunsuz süreç.",
    href: "/hizmetler#anahtar-teslim",
  },
]

export function ServicesPreview() {
  return (
    <section className="py-24 lg:py-32 bg-primary text-primary-foreground">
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
            <span className="text-xs tracking-[0.3em] uppercase text-primary-foreground/60 block mb-4">
              Hizmetlerimiz
            </span>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif">
              Neler Yapıyoruz?
            </h2>
          </div>
          <Link
            href="/hizmetler"
            className="mt-6 lg:mt-0 inline-flex items-center gap-2 text-sm tracking-[0.15em] uppercase text-primary-foreground/80 hover:text-primary-foreground transition-colors group"
          >
            Tüm Hizmetler
            <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
          </Link>
        </motion.div>

        {/* Services List */}
        <div className="grid gap-0">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Link
                href={service.href}
                className="group block py-8 lg:py-12 border-t border-primary-foreground/20 last:border-b"
              >
                <div className="flex flex-col lg:flex-row lg:items-center gap-4 lg:gap-12">
                  <span className="text-sm text-primary-foreground/40 font-mono">
                    {service.number}
                  </span>
                  <h3 className="text-2xl lg:text-3xl font-serif flex-1 group-hover:translate-x-4 transition-transform duration-500">
                    {service.title}
                  </h3>
                  <p className="text-primary-foreground/60 lg:max-w-md lg:text-right">
                    {service.description}
                  </p>
                  <ArrowUpRight className="w-6 h-6 opacity-0 group-hover:opacity-100 transition-all duration-300 group-hover:translate-x-2 group-hover:-translate-y-2" />
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
