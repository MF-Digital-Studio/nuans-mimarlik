"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { Instagram, Linkedin, ArrowUpRight } from "lucide-react"
import { BRAND_EMAIL, BRAND_LOCATION_LABEL, BRAND_NAME } from "@/lib/brand"

const footerLinks = {
  navigation: [
    { href: "/", label: "Ana Sayfa" },
    { href: "/hakkimizda", label: "Hakkımızda" },
    { href: "/projeler", label: "Projeler" },
    { href: "/hizmetler", label: "Hizmetler" },
    { href: "/iletisim", label: "İletişim" },
  ],
  services: [
    { href: "/hizmetler#ic-mimari", label: "İç Mimari" },
    { href: "/hizmetler#mobilya", label: "Mobilya Tasarımı" },
    { href: "/hizmetler#3d", label: "3D Görselleştirme" },
    { href: "/hizmetler#anahtar-teslim", label: "Anahtar Teslim" },
  ],
}

const socialLinks = [
  { href: "https://instagram.com", label: "Instagram", icon: Instagram },
  { href: "https://linkedin.com", label: "LinkedIn", icon: Linkedin },
]

export function Footer() {
  return (
    <footer className="bg-foreground text-primary-foreground py-16 lg:py-24">
      <div className="max-w-[1800px] mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-4 gap-12 lg:gap-8">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="inline-block">
              <span className="text-2xl font-serif tracking-[0.12em]">{BRAND_NAME}</span>
            </Link>
            <p className="mt-6 text-sm text-primary-foreground/60 max-w-xs leading-relaxed">
              Premium iç mimari ve özel mobilya tasarımı.
              2015&apos;ten bu yana mekanları dönüştürüyoruz.
            </p>

            {/* Social Links */}
            <div className="flex gap-4 mt-8">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 border border-primary-foreground/20 hover:bg-primary-foreground/10 transition-colors"
                  aria-label={social.label}
                >
                  <social.icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-xs tracking-[0.3em] uppercase text-primary-foreground/40 mb-6">
              Navigasyon
            </h3>
            <ul className="space-y-4">
              {footerLinks.navigation.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-primary-foreground/80 hover:text-primary-foreground transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-xs tracking-[0.3em] uppercase text-primary-foreground/40 mb-6">
              Hizmetler
            </h3>
            <ul className="space-y-4">
              {footerLinks.services.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-primary-foreground/80 hover:text-primary-foreground transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-xs tracking-[0.3em] uppercase text-primary-foreground/40 mb-6">
              İletişim
            </h3>
            <address className="not-italic space-y-4 text-sm text-primary-foreground/80">
              <p>
                Nişantaşı, Abdi İpekçi Cd. No:42
                <br />
                34367 Şişli/İstanbul
              </p>
              <p>
                <a href="tel:+902122345678" className="hover:text-primary-foreground transition-colors">
                  +90 212 234 56 78
                </a>
              </p>
              <p>
                <a href={`mailto:${BRAND_EMAIL}`} className="hover:text-primary-foreground transition-colors">
                  {BRAND_EMAIL}
                </a>
              </p>
            </address>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 lg:mt-24 pt-8 border-t border-primary-foreground/10">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <p className="text-xs text-primary-foreground/40">
              © 2024 {BRAND_LOCATION_LABEL}. Tüm hakları saklıdır.
            </p>
            <div className="flex gap-6">
              <Link
                href="/gizlilik"
                className="text-xs text-primary-foreground/40 hover:text-primary-foreground transition-colors"
              >
                Gizlilik Politikası
              </Link>
              <Link
                href="/kullanim-kosullari"
                className="text-xs text-primary-foreground/40 hover:text-primary-foreground transition-colors"
              >
                Kullanım Koşulları
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
