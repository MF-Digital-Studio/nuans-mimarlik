"use client"

import { useRef } from "react"
import { motion, useScroll, useTransform } from "framer-motion"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { CTASection } from "@/components/cta-section"
import { Palette, Armchair, Box, KeyRound } from "lucide-react"

const services = [
  {
    id: "ic-mimari",
    icon: Palette,
    title: "İç Mimari Tasarım",
    subtitle: "Mekanınızı Yeniden Tanımlıyoruz",
    description: "Yaşam alanlarınızı, sizin için en uygun şekilde tasarlıyoruz. Ergonomi, estetik ve işlevselliği bir arada sunuyoruz.",
    features: [
      "Konsept geliştirme ve mood board oluşturma",
      "Alan planlaması ve yerleşim optimizasyonu",
      "Malzeme ve renk paletleri seçimi",
      "Aydınlatma tasarımı",
      "Uygulama sürecinde süpervizyon",
    ],
    image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=2900&auto=format&fit=crop",
  },
  {
    id: "mobilya",
    icon: Armchair,
    title: "Özel Mobilya Tasarımı",
    subtitle: "Benzersiz Parçalar, Benzersiz Mekanlar",
    description: "Mekanınıza özel, el yapımı mobilyalar tasarlıyoruz. Her parça, ustalarımız tarafından titizlikle üretiliyor.",
    features: [
      "Kişiye özel tasarım süreci",
      "Yüksek kaliteli malzeme seçimi",
      "El işçiliği üretim",
      "Kurulum ve yerleştirme",
      "Bakım ve destek hizmeti",
    ],
    image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?q=80&w=2940&auto=format&fit=crop",
  },
  {
    id: "3d",
    icon: Box,
    title: "3D Görselleştirme",
    subtitle: "Projenizi Gerçeğe Dönüşmeden Önce Görün",
    description: "Fotorealistik 3D render ve sanal tur hizmetleriyle, mekanınızın tamamlanmış halini önceden deneyimleyin.",
    features: [
      "Fotorealistik iç mekan render",
      "360° sanal turlar",
      "Gündüz ve gece görselleştirme",
      "Malzeme ve mobilya alternatifleri",
      "Animasyon ve video sunumlar",
    ],
    image: "https://images.unsplash.com/photo-1600607687644-aac4c3eac7f4?q=80&w=2940&auto=format&fit=crop",
  },
  {
    id: "anahtar-teslim",
    icon: KeyRound,
    title: "Anahtar Teslim Projeler",
    subtitle: "Baştan Sona Yanınızdayız",
    description: "Tasarımdan uygulamaya, tüm süreçleri sizin için yönetiyoruz. Stresten uzak, sorunsuz bir deneyim.",
    features: [
      "Proje yönetimi ve koordinasyon",
      "Tedarikçi ve usta yönetimi",
      "Zaman ve bütçe kontrolü",
      "Kalite güvencesi",
      "Anahtar teslim teslimat",
    ],
    image: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?q=80&w=2940&auto=format&fit=crop",
  },
]

const process = [
  {
    number: "01",
    title: "Keşif",
    description: "İhtiyaçlarınızı ve hayallerinizi anlıyoruz.",
  },
  {
    number: "02",
    title: "Konsept",
    description: "Benzersiz tasarım konseptleri geliştiriyoruz.",
  },
  {
    number: "03",
    title: "Tasarım",
    description: "Detaylı planlar ve 3D görselleştirmeler hazırlıyoruz.",
  },
  {
    number: "04",
    title: "Uygulama",
    description: "Projeyi hayata geçiriyoruz.",
  },
  {
    number: "05",
    title: "Teslimat",
    description: "Mekanınızı mükemmel haliyle teslim ediyoruz.",
  },
]

export default function ServicesPage() {
  const heroRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  })

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"])
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0])

  return (
    <>
      <Header />
      <main>
        {/* Hero Section */}
        <section ref={heroRef} className="relative h-[70vh] lg:h-[80vh] overflow-hidden">
          <motion.div style={{ y }} className="absolute inset-0">
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{
                backgroundImage: `url('https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?q=80&w=2940&auto=format&fit=crop')`,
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
                Hizmetlerimiz
              </motion.span>
              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="text-4xl md:text-6xl lg:text-7xl font-serif text-primary-foreground text-balance"
              >
                Hayallerinizi
                <br />
                <span className="italic">Gerçeğe Dönüştürüyoruz</span>
              </motion.h1>
            </div>
          </motion.div>
        </section>

        {/* Services List */}
        {services.map((service, index) => (
          <section
            key={service.id}
            id={service.id}
            className={`py-24 lg:py-32 ${index % 2 === 0 ? "bg-background" : "bg-secondary"}`}
          >
            <div className="max-w-[1800px] mx-auto px-6 lg:px-12">
              <div className={`grid lg:grid-cols-2 gap-16 lg:gap-24 items-center ${
                index % 2 === 1 ? "lg:flex-row-reverse" : ""
              }`}>
                {/* Content */}
                <motion.div
                  initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8 }}
                  className={index % 2 === 1 ? "lg:order-2" : ""}
                >
                  <div className="flex items-center gap-4 mb-6">
                    <service.icon className="w-8 h-8 text-accent" />
                    <span className="text-xs tracking-[0.3em] uppercase text-muted-foreground">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif mb-4">
                    {service.title}
                  </h2>
                  <p className="text-xl text-muted-foreground italic mb-6">
                    {service.subtitle}
                  </p>
                  <p className="text-muted-foreground leading-relaxed mb-8">
                    {service.description}
                  </p>

                  <ul className="space-y-3">
                    {service.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-3">
                        <span className="w-1.5 h-1.5 bg-accent rounded-full mt-2 flex-shrink-0" />
                        <span className="text-sm text-muted-foreground">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>

                {/* Image */}
                <motion.div
                  initial={{ opacity: 0, x: index % 2 === 0 ? 50 : -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                  className={index % 2 === 1 ? "lg:order-1" : ""}
                >
                  <div
                    className="aspect-[4/3] bg-cover bg-center"
                    style={{ backgroundImage: `url('${service.image}')` }}
                  />
                </motion.div>
              </div>
            </div>
          </section>
        ))}

        {/* Process Section */}
        <section className="py-24 lg:py-32 bg-primary text-primary-foreground">
          <div className="max-w-[1800px] mx-auto px-6 lg:px-12">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="text-center mb-16 lg:mb-24"
            >
              <span className="text-xs tracking-[0.3em] uppercase text-primary-foreground/60 block mb-4">
                Sürecimiz
              </span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif">
                Nasıl Çalışıyoruz?
              </h2>
            </motion.div>

            <div className="grid md:grid-cols-5 gap-8">
              {process.map((step, index) => (
                <motion.div
                  key={step.number}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="text-center"
                >
                  <span className="text-4xl lg:text-5xl font-serif text-primary-foreground/30 block mb-4">
                    {step.number}
                  </span>
                  <h3 className="text-lg font-serif mb-2">{step.title}</h3>
                  <p className="text-sm text-primary-foreground/60">{step.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <CTASection />
      </main>
      <Footer />
    </>
  )
}
