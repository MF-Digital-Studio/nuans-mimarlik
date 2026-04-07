"use client"

import { useRef } from "react"
import { motion, useScroll, useTransform } from "framer-motion"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { CTASection } from "@/components/cta-section"
import { BRAND_SHORT_NAME } from "@/lib/brand"

const team = [
  {
    name: "Elif Yılmaz",
    role: "Kurucu & Baş Tasarımcı",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=1961&auto=format&fit=crop",
    bio: "20 yıllık deneyim. Milano ve İstanbul&apos;da eğitim.",
  },
  {
    name: "Can Özdemir",
    role: "Proje Direktörü",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=2070&auto=format&fit=crop",
    bio: "Ticari ve konut projelerinde uzman.",
  },
  {
    name: "Zeynep Kaya",
    role: "İç Mimar",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=1964&auto=format&fit=crop",
    bio: "Sürdürülebilir tasarım odaklı yaklaşım.",
  },
  {
    name: "Mert Aydın",
    role: "Mobilya Tasarımcısı",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1974&auto=format&fit=crop",
    bio: "Özel tasarım mobilya koleksiyonları.",
  },
]

const values = [
  {
    title: "Mükemmellik",
    description: "Her detayda en iyisini hedefliyoruz. Kaliteden asla ödün vermiyoruz.",
  },
  {
    title: "İnovasyon",
    description: "Geleneksel zanaatı modern tekniklerle birleştiriyoruz.",
  },
  {
    title: "İşbirliği",
    description: "Müşterilerimizle birlikte, onların vizyonunu gerçeğe dönüştürüyoruz.",
  },
  {
    title: "Sürdürülebilirlik",
    description: "Doğaya saygılı malzemeler ve üretim süreçleri tercih ediyoruz.",
  },
]

export default function AboutPage() {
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
                backgroundImage: `url('https://images.unsplash.com/photo-1600585154526-990dced4db0d?q=80&w=2787&auto=format&fit=crop')`,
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
                Hakkımızda
              </motion.span>
              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="text-4xl md:text-6xl lg:text-7xl font-serif text-primary-foreground text-balance"
              >
                Tasarımın Gücüne
                <br />
                <span className="italic">İnananlar</span>
              </motion.h1>
            </div>
          </motion.div>
        </section>

        {/* Story Section */}
        <section className="py-24 lg:py-32 bg-background">
          <div className="max-w-[1800px] mx-auto px-6 lg:px-12">
            <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
              >
                <span className="text-xs tracking-[0.3em] uppercase text-muted-foreground block mb-4">
                  Hikayemiz
                </span>
                <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif mb-8">
                  2015&apos;ten Bu Yana Mekanları Dönüştürüyoruz
                </h2>
                <div className="space-y-6 text-muted-foreground leading-relaxed">
                  <p>
                    {BRAND_SHORT_NAME}, İstanbul&apos;un kalbinde, Nişantaşı&apos;nda doğdu. Kurucu tasarımcımız
                    Elif Yılmaz&apos;ın vizyonuyla, geleneksel Türk zanaatını çağdaş tasarım
                    anlayışıyla buluşturmayı hedefledik.
                  </p>
                  <p>
                    Bugün, 30&apos;dan fazla tamamlanmış proje ve ödüllü tasarımlarımızla,
                    Türkiye&apos;nin önde gelen iç mimari stüdyolarından biri olmaktan gurur duyuyoruz.
                  </p>
                  <p>
                    Her projemizde, müşterilerimizin yaşam tarzını ve hayallerini anlayarak,
                    onlara özel, zamansız mekanlar yaratıyoruz.
                  </p>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="relative"
              >
                <div
                  className="aspect-[4/5] bg-cover bg-center"
                  style={{
                    backgroundImage: `url('https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?q=80&w=2940&auto=format&fit=crop')`,
                  }}
                />
                <div className="absolute -bottom-8 -left-8 bg-primary text-primary-foreground p-8 lg:p-12">
                  <div className="text-5xl lg:text-6xl font-serif mb-2">30+</div>
                  <div className="text-sm tracking-wide text-primary-foreground/70">
                    Tamamlanan Proje
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Philosophy Section */}
        <section className="py-24 lg:py-32 bg-secondary">
          <div className="max-w-[1800px] mx-auto px-6 lg:px-12">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="text-center mb-16 lg:mb-24"
            >
              <span className="text-xs tracking-[0.3em] uppercase text-muted-foreground block mb-4">
                Felsefemiz
              </span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif mb-6">
                Tasarım Yaklaşımımız
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Her mekanın bir ruhu olduğuna inanıyoruz. Bizim işimiz,
                o ruhu ortaya çıkarmak ve yaşanabilir kılmak.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {values.map((value, index) => (
                <motion.div
                  key={value.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="bg-card p-8 text-center"
                >
                  <span className="text-xs text-muted-foreground mb-4 block">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="text-xl font-serif mb-4">{value.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {value.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section className="py-24 lg:py-32 bg-background">
          <div className="max-w-[1800px] mx-auto px-6 lg:px-12">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="text-center mb-16 lg:mb-24"
            >
              <span className="text-xs tracking-[0.3em] uppercase text-muted-foreground block mb-4">
                Ekibimiz
              </span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif">
                Tasarımın Arkasındaki İsimler
              </h2>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {team.map((member, index) => (
                <motion.div
                  key={member.name}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="group"
                >
                  <div className="relative aspect-[3/4] overflow-hidden mb-6">
                    <div
                      className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                      style={{ backgroundImage: `url('${member.image}')` }}
                    />
                    <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/20 transition-colors duration-500" />
                  </div>
                  <h3 className="text-xl font-serif mb-1">{member.name}</h3>
                  <p className="text-sm text-muted-foreground mb-2">{member.role}</p>
                  <p className="text-xs text-muted-foreground/70">{member.bio}</p>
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
