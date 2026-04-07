"use client"

import { useState, useRef } from "react"
import { motion, useScroll, useTransform } from "framer-motion"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { MapPin, Phone, Mail, Clock, Instagram, Linkedin, ArrowRight } from "lucide-react"
import { BRAND_EMAIL, BRAND_LOCATION_LABEL, BRAND_SHORT_NAME } from "@/lib/brand"

const contactInfo = [
  {
    icon: MapPin,
    label: "Adres",
    value: "Nişantaşı, Abdi İpekçi Cd. No:42\n34367 Şişli/İstanbul",
    href: "https://maps.google.com",
  },
  {
    icon: Phone,
    label: "Telefon",
    value: "+90 212 234 56 78",
    href: "tel:+902122345678",
  },
  {
    icon: Mail,
    label: "E-posta",
    value: BRAND_EMAIL,
    href: `mailto:${BRAND_EMAIL}`,
  },
  {
    icon: Clock,
    label: "Çalışma Saatleri",
    value: "Pazartesi - Cuma: 09:00 - 18:00\nCumartesi: Randevu ile",
    href: null,
  },
]

const socialLinks = [
  { icon: Instagram, label: "Instagram", href: "https://instagram.com" },
  { icon: Linkedin, label: "LinkedIn", href: "https://linkedin.com" },
]

const projectTypes = [
  "Konut Projesi",
  "Ticari Proje",
  "Otel & Konaklama",
  "Özel Mobilya",
  "Diğer",
]

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    projectType: "",
    message: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const heroRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  })

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"])
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1500))

    setIsSubmitting(false)
    setIsSubmitted(true)
    setFormData({ name: "", email: "", phone: "", projectType: "", message: "" })
  }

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
                backgroundImage: `url('https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=2953&auto=format&fit=crop')`,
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
                İletişim
              </motion.span>
              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="text-4xl md:text-6xl lg:text-7xl font-serif text-primary-foreground text-balance"
              >
                Projenizi
                <br />
                <span className="italic">Konuşalım</span>
              </motion.h1>
            </div>
          </motion.div>
        </section>

        {/* Contact Section */}
        <section className="py-24 lg:py-32 bg-background">
          <div className="max-w-[1800px] mx-auto px-6 lg:px-12">
            <div className="grid lg:grid-cols-2 gap-16 lg:gap-24">
              {/* Contact Info */}
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
              >
                <span className="text-xs tracking-[0.3em] uppercase text-muted-foreground block mb-4">
                  Bize Ulaşın
                </span>
                <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif mb-8">
                  Hayalinizdeki mekanı birlikte tasarlayalım
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-12">
                  Projeleriniz için ücretsiz danışmanlık görüşmesi ayarlayın.
                  Ekibimiz, fikirlerinizi dinlemek ve sizinle çalışmak için sabırsızlanıyor.
                </p>

                {/* Contact Details */}
                <div className="space-y-8 mb-12">
                  {contactInfo.map((item) => (
                    <div key={item.label} className="flex gap-4">
                      <div className="flex-shrink-0 w-12 h-12 bg-secondary flex items-center justify-center">
                        <item.icon className="w-5 h-5 text-muted-foreground" />
                      </div>
                      <div>
                        <span className="text-xs tracking-[0.2em] uppercase text-muted-foreground block mb-1">
                          {item.label}
                        </span>
                        {item.href ? (
                          <a
                            href={item.href}
                            target={item.href.startsWith("http") ? "_blank" : undefined}
                            rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                            className="text-foreground hover:text-accent transition-colors whitespace-pre-line"
                          >
                            {item.value}
                          </a>
                        ) : (
                          <span className="text-foreground whitespace-pre-line">{item.value}</span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Social Links */}
                <div>
                  <span className="text-xs tracking-[0.2em] uppercase text-muted-foreground block mb-4">
                    Sosyal Medya
                  </span>
                  <div className="flex gap-4">
                    {socialLinks.map((social) => (
                      <a
                        key={social.label}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-4 border border-border hover:bg-secondary transition-colors"
                        aria-label={social.label}
                      >
                        <social.icon className="w-5 h-5" />
                      </a>
                    ))}
                  </div>
                </div>
              </motion.div>

              {/* Contact Form */}
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="bg-secondary p-8 lg:p-12"
              >
                {isSubmitted ? (
                  <div className="h-full flex flex-col items-center justify-center text-center py-12">
                    <div className="w-16 h-16 bg-accent/20 rounded-full flex items-center justify-center mb-6">
                      <svg className="w-8 h-8 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <h3 className="text-2xl font-serif mb-4">Mesajınız Alındı</h3>
                    <p className="text-muted-foreground mb-8">
                      En kısa sürede size dönüş yapacağız.
                    </p>
                    <button
                      onClick={() => setIsSubmitted(false)}
                      className="text-sm tracking-[0.15em] uppercase hover:text-accent transition-colors"
                    >
                      Yeni Mesaj Gönder
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                      <label htmlFor="name" className="text-xs tracking-[0.2em] uppercase text-muted-foreground block mb-2">
                        Adınız Soyadınız *
                      </label>
                      <input
                        type="text"
                        id="name"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full bg-background border-0 px-4 py-4 text-foreground placeholder:text-muted-foreground focus:ring-2 focus:ring-accent focus:outline-none"
                        placeholder="Adınızı girin"
                      />
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <label htmlFor="email" className="text-xs tracking-[0.2em] uppercase text-muted-foreground block mb-2">
                          E-posta *
                        </label>
                        <input
                          type="email"
                          id="email"
                          required
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          className="w-full bg-background border-0 px-4 py-4 text-foreground placeholder:text-muted-foreground focus:ring-2 focus:ring-accent focus:outline-none"
                          placeholder="E-posta adresiniz"
                        />
                      </div>
                      <div>
                        <label htmlFor="phone" className="text-xs tracking-[0.2em] uppercase text-muted-foreground block mb-2">
                          Telefon
                        </label>
                        <input
                          type="tel"
                          id="phone"
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          className="w-full bg-background border-0 px-4 py-4 text-foreground placeholder:text-muted-foreground focus:ring-2 focus:ring-accent focus:outline-none"
                          placeholder="Telefon numaranız"
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="projectType" className="text-xs tracking-[0.2em] uppercase text-muted-foreground block mb-2">
                        Proje Türü *
                      </label>
                      <select
                        id="projectType"
                        required
                        value={formData.projectType}
                        onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
                        className="w-full bg-background border-0 px-4 py-4 text-foreground focus:ring-2 focus:ring-accent focus:outline-none appearance-none cursor-pointer"
                      >
                        <option value="">Seçiniz</option>
                        {projectTypes.map((type) => (
                          <option key={type} value={type}>{type}</option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label htmlFor="message" className="text-xs tracking-[0.2em] uppercase text-muted-foreground block mb-2">
                        Mesajınız *
                      </label>
                      <textarea
                        id="message"
                        required
                        rows={5}
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        className="w-full bg-background border-0 px-4 py-4 text-foreground placeholder:text-muted-foreground focus:ring-2 focus:ring-accent focus:outline-none resize-none"
                        placeholder="Projeniz hakkında bilgi verin..."
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full flex items-center justify-center gap-3 bg-foreground text-primary-foreground px-8 py-5 text-sm tracking-[0.2em] uppercase hover:bg-accent hover:text-accent-foreground transition-all duration-500 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {isSubmitting ? (
                        "Gönderiliyor..."
                      ) : (
                        <>
                          Mesaj Gönder
                          <ArrowRight className="w-4 h-4" />
                        </>
                      )}
                    </button>
                  </form>
                )}
              </motion.div>
            </div>
          </div>
        </section>

        {/* Map Section */}
        <section className="h-[50vh] lg:h-[60vh] bg-muted relative">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3008.7837277099896!2d28.98731!3d41.05033!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDHCsDAzJzAxLjIiTiAyOMKwNTknMTQuMyJF!5e0!3m2!1str!2str!4v1234567890123!5m2!1str!2str"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title={`${BRAND_SHORT_NAME} Konum`}
            className="grayscale"
          />
          <div className="absolute bottom-8 left-8 bg-background p-6 shadow-lg max-w-xs">
            <h3 className="font-serif text-lg mb-2">{BRAND_LOCATION_LABEL}</h3>
            <p className="text-sm text-muted-foreground">
              Nişantaşı, Abdi İpekçi Cd. No:42
              <br />
              34367 Şişli/İstanbul
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
