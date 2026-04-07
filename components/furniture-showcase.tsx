"use client"

import { useState } from "react"
import Image, { type StaticImageData } from "next/image"
import { motion, AnimatePresence } from "framer-motion"
import { X, Plus } from "lucide-react"
import camSehpaImage from "@/app/assets/cam_sehpa.webp"
import griSaklamaKovasiImage from "@/app/assets/gri_saklama_kovası.webp"
import lambaImage from "@/app/assets/lamba.webp"
import morDuvarDolabiImage from "@/app/assets/mor_duvar_dolabı.webp"
import odaImage from "@/app/assets/oda.webp"
import sandalyeImage from "@/app/assets/sandalye.webp"
import { BRAND_SHORT_NAME } from "@/lib/brand"

interface FurnitureItem {
  id: number
  name: string
  category: string
  material: string
  designer: string
  story: string
  hotspot: { x: number; y: number }
  overlay: { x: number; y: number; width: number; zIndex?: number }
  image: StaticImageData
}

const furnitureItems: FurnitureItem[] = [
  {
    id: 1,
    name: "Mor Duvar Dolabı",
    category: "Depolama",
    material: "Lake kaplama panel, çelik askı aparatı",
    designer: `${BRAND_SHORT_NAME} Tasarım Ekibi`,
    story: "Çalışma köşesinin üst bölümünü hafifleten bu modül, açık raf düzenini bozmadan küçük objeler için net bir depolama alanı oluşturuyor.",
    hotspot: { x: 20, y: 16 },
    overlay: { x: 20, y: 14, width: 26, zIndex: 2 },
    image: morDuvarDolabiImage,
  },
  {
    id: 2,
    name: "Çalışma Lambası",
    category: "Aydınlatma",
    material: "Mat metal gövde, yönlendirilebilir başlık",
    designer: `${BRAND_SHORT_NAME} Tasarım Ekibi`,
    story: "Esnek boynu sayesinde masa yüzeyine odaklanan bu lamba, çalışma anında kontrollü ve sıcak bir ışık katmanı oluşturuyor.",
    hotspot: { x: 75, y: 38 },
    overlay: { x: 75, y: 37, width: 10, zIndex: 5 },
    image: lambaImage,
  },
  {
    id: 3,
    name: "Döner Sandalye",
    category: "Oturma",
    material: "Toz boyalı metal iskelet, tekstil döşeme",
    designer: `${BRAND_SHORT_NAME} Tasarım Ekibi`,
    story: "Kompakt gövdesi ve açık kollu formu sayesinde dar çalışma alanlarında bile rahat bir oturum ve akıcı hareket sağlıyor.",
    hotspot: { x: 55, y: 58 },
    overlay: { x: 56, y: 61, width: 22, zIndex: 4 },
    image: sandalyeImage,
  },
  {
    id: 4,
    name: "Cam Yan Sehpa",
    category: "Yüzey",
    material: "Temperli cam tabla, metal profil ayak",
    designer: `${BRAND_SHORT_NAME} Tasarım Ekibi`,
    story: "İnce profili ve saydam tablasıyla alanı ağırlaştırmadan ek yüzey ihtiyacını karşılayan hafif bir tamamlayıcı parça.",
    hotspot: { x: 11, y: 88 },
    overlay: { x: 12, y: 88, width: 18, zIndex: 6 },
    image: camSehpaImage,
  },
  {
    id: 5,
    name: "Gri Saklama Kovası",
    category: "Organizasyon",
    material: "Geri dönüştürülebilir polipropilen",
    designer: `${BRAND_SHORT_NAME} Tasarım Ekibi`,
    story: "Açık raf düzeninin alt katmanında dağınıklığı gizlemeden toparlayan, kolay taşınabilir ve modüler bir saklama çözümü.",
    hotspot: { x: 74, y: 76 },
    overlay: { x: 74, y: 79, width: 15, zIndex: 3 },
    image: griSaklamaKovasiImage,
  },
]

export function FurnitureShowcase() {
  const [selectedItem, setSelectedItem] = useState<FurnitureItem | null>(null)
  const [hoveredItem, setHoveredItem] = useState<number | null>(null)

  return (
    <section className="py-24 lg:py-32 bg-secondary">
      <div className="max-w-[1800px] mx-auto px-6 lg:px-12">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16 lg:mb-24"
        >
          <span className="text-xs tracking-[0.3em] uppercase text-muted-foreground block mb-4">
            Özel Tasarım
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif mb-6">
            Mobilyalarımızı Keşfedin
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Her parça, hikayesiyle birlikte tasarlandı. Detayları görmek için mobilyalara tıklayın.
          </p>
        </motion.div>

        {/* Interactive Showcase */}
        <div className="relative aspect-video rounded-lg overflow-hidden bg-muted/40">
          <Image
            src={odaImage}
            alt="Mobilya yerleşimi için oda görünümü"
            fill
            priority
            sizes="(min-width: 1024px) 100vw, 100vw"
            className="object-contain"
          />
          <div className="absolute inset-0 bg-foreground/8" />

          {/* Hotspots */}
          {furnitureItems.map((item) => (
            <motion.button
              key={item.id}
              onClick={() => setSelectedItem(item)}
              onMouseEnter={() => setHoveredItem(item.id)}
              onMouseLeave={() => setHoveredItem(null)}
              className="absolute z-10 group"
              style={{
                left: `${item.hotspot.x}%`,
                top: `${item.hotspot.y}%`,
                transform: "translate(-50%, -50%)",
              }}
              whileHover={{ scale: 1.2 }}
              animate={{
                scale: hoveredItem === item.id ? 1.2 : 1,
              }}
            >
              <span className="absolute inset-0 animate-ping rounded-full bg-primary-foreground/30" />
              <span className="relative flex h-10 w-10 items-center justify-center rounded-full bg-primary-foreground shadow-lg lg:h-12 lg:w-12">
                <Plus className="h-5 w-5 text-foreground lg:h-6 lg:w-6" />
              </span>

              <AnimatePresence>
                {hoveredItem === item.id && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute left-1/2 bottom-full mb-3 -translate-x-1/2 whitespace-nowrap rounded bg-foreground px-4 py-2 text-sm text-primary-foreground"
                  >
                    {item.name}
                    <span className="absolute left-1/2 top-full -translate-x-1/2 border-4 border-transparent border-t-foreground" />
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.button>
          ))}
        </div>

        {/* Furniture List (Mobile) */}
        <div className="lg:hidden mt-8 grid gap-4">
          {furnitureItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setSelectedItem(item)}
              className="flex items-center gap-4 p-4 bg-card rounded-lg text-left hover:bg-muted transition-colors"
            >
              <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-lg border border-border bg-white">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  sizes="64px"
                  className="object-contain p-1.5"
                />
              </div>
              <div>
                <h3 className="font-serif text-lg">{item.name}</h3>
                <p className="text-sm text-muted-foreground">{item.category}</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Furniture Detail Modal */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 lg:p-8"
            onClick={() => setSelectedItem(null)}
          >
            {/* Backdrop */}
            <div className="absolute inset-0 bg-foreground/80 backdrop-blur-sm" />

            {/* Modal Content */}
            <motion.div
              initial={{ opacity: 0, y: 50, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 50, scale: 0.95 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl bg-card rounded-lg overflow-hidden"
            >
              <button
                onClick={() => setSelectedItem(null)}
                className="absolute top-6 right-6 z-10 p-2 bg-background/80 rounded-full hover:bg-background transition-colors"
                aria-label="Kapat"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="grid lg:grid-cols-2">
                {/* Image */}
                <div className="relative aspect-square lg:aspect-auto lg:min-h-[520px] bg-muted/40">
                  <Image
                    src={selectedItem.image}
                    alt={selectedItem.name}
                    fill
                    sizes="(min-width: 1024px) 50vw, 100vw"
                    className="object-contain p-8 lg:p-12"
                  />
                </div>

                {/* Content */}
                <div className="p-8 lg:p-12 flex flex-col justify-center">
                  <span className="text-xs tracking-[0.3em] uppercase text-muted-foreground block mb-3">
                    {selectedItem.category}
                  </span>
                  <h3 className="text-3xl lg:text-4xl font-serif mb-4">
                    {selectedItem.name}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed mb-8">
                    {selectedItem.story}
                  </p>

                  <div className="space-y-4">
                    <div className="flex justify-between py-3 border-b border-border">
                      <span className="text-sm text-muted-foreground">Malzeme</span>
                      <span className="text-sm">{selectedItem.material}</span>
                    </div>
                    <div className="flex justify-between py-3 border-b border-border">
                      <span className="text-sm text-muted-foreground">Tasarımcı</span>
                      <span className="text-sm">{selectedItem.designer}</span>
                    </div>
                  </div>

                  <button className="mt-8 inline-flex items-center gap-2 text-sm tracking-[0.15em] uppercase hover:text-accent transition-colors">
                    Detaylı Bilgi Al
                    <span>→</span>
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
