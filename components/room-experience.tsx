"use client"

import { useRef, useState, useEffect, useCallback } from "react"
import { motion, useMotionValueEvent, useScroll, AnimatePresence } from "framer-motion"

const rooms = [
  {
    id: 1,
    name: "Yaşam Alanı",
    subtitle: "Konfor ve Estetiğin Buluşması",
    description: "Minimalist çizgiler ve sıcak tonların uyumlu birlikteliği. Her detay, yaşam kalitenizi yükseltmek için tasarlandı.",
    image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=2900&auto=format&fit=crop",
  },
  {
    id: 2,
    name: "Mutfak",
    subtitle: "İşlevsellik Sanatla Buluşuyor",
    description: "Özel tasarım dolaplar, doğal malzemeler ve akıllı depolama çözümleri. Mutfağınız bir şahesere dönüşüyor.",
    image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?q=80&w=2940&auto=format&fit=crop",
  },
  {
    id: 3,
    name: "Çalışma Odası",
    subtitle: "Üretkenliğin Merkezi",
    description: "Konsantrasyonu artıran sessiz tasarım, ergonomik mobilyalar ve ilham veren atmosfer.",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2869&auto=format&fit=crop",
  },
  {
    id: 4,
    name: "Yatak Odası",
    subtitle: "Huzurun Sığınağı",
    description: "Yumuşak dokular, zarif aydınlatma ve dinlendirici renk paletleri. Gününüze en iyi şekilde başlayın.",
    image: "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?q=80&w=2880&auto=format&fit=crop",
  },
]

export function RoomExperience() {
  const containerRef = useRef<HTMLDivElement>(null)
  const [activeRoom, setActiveRoom] = useState(0)
  const [progressWidth, setProgressWidth] = useState("0%")
  const activeRoomRef = useRef(activeRoom)
  
  // Keep ref in sync with state
  useEffect(() => {
    activeRoomRef.current = activeRoom
  }, [activeRoom])

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  })

  // Use Framer Motion's dedicated hook for listening to motion value changes
  useMotionValueEvent(scrollYProgress, "change", (value) => {
    const newIndex = Math.min(Math.floor(value * rooms.length), rooms.length - 1)
    if (newIndex !== activeRoomRef.current && newIndex >= 0) {
      setActiveRoom(newIndex)
    }
    setProgressWidth(`${value * 100}%`)
  })

  return (
    <section ref={containerRef} className="relative" style={{ height: `${rooms.length * 100}vh` }}>
      {/* Sticky Container */}
      <div className="sticky top-0 h-screen overflow-hidden">
        {/* Background Images */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeRoom}
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0"
          >
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{ backgroundImage: `url('${rooms[activeRoom].image}')` }}
            />
            <div className="absolute inset-0 bg-foreground/30" />
          </motion.div>
        </AnimatePresence>

        {/* Content Overlay */}
        <div className="relative h-full flex items-center">
          <div className="w-full max-w-[1800px] mx-auto px-6 lg:px-12">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              {/* Left Side - Room Info */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeRoom}
                  initial={{ opacity: 0, x: -50 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 50 }}
                  transition={{ duration: 0.6 }}
                  className="text-primary-foreground"
                >
                  <span className="text-xs tracking-[0.3em] uppercase text-primary-foreground/60 block mb-4">
                    {String(activeRoom + 1).padStart(2, "0")} / {String(rooms.length).padStart(2, "0")}
                  </span>
                  <h2 className="text-5xl md:text-7xl font-serif mb-4">
                    {rooms[activeRoom].name}
                  </h2>
                  <p className="text-xl md:text-2xl font-serif italic text-primary-foreground/80 mb-6">
                    {rooms[activeRoom].subtitle}
                  </p>
                  <p className="text-base md:text-lg text-primary-foreground/70 max-w-md leading-relaxed">
                    {rooms[activeRoom].description}
                  </p>
                </motion.div>
              </AnimatePresence>

              {/* Right Side - Room Navigation */}
              <div className="hidden lg:flex flex-col items-end gap-4">
                {rooms.map((room, index) => (
                  <motion.button
                    key={room.id}
                    onClick={() => {
                      const element = containerRef.current
                      if (element) {
                        const scrollHeight = element.scrollHeight - window.innerHeight
                        const targetScroll = element.offsetTop + (scrollHeight * index) / (rooms.length - 1)
                        window.scrollTo({ top: targetScroll, behavior: "smooth" })
                      }
                    }}
                    className={`flex items-center gap-4 text-right group ${
                      index === activeRoom ? "text-primary-foreground" : "text-primary-foreground/40"
                    }`}
                    whileHover={{ x: -10 }}
                    transition={{ duration: 0.3 }}
                  >
                    <span className="text-lg font-serif tracking-wide">
                      {room.name}
                    </span>
                    <motion.span
                      className="w-12 h-px bg-current"
                      animate={{ width: index === activeRoom ? 48 : 24 }}
                      transition={{ duration: 0.3 }}
                    />
                  </motion.button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="absolute bottom-12 left-6 lg:left-12 right-6 lg:right-12">
          <div className="flex items-center gap-4">
            <span className="text-xs text-primary-foreground/60 tracking-[0.2em] uppercase">
              Kaydırarak Keşfet
            </span>
            <div className="flex-1 h-px bg-primary-foreground/20 relative">
              <div
                className="absolute left-0 top-0 h-full bg-primary-foreground transition-all duration-100"
                style={{ width: progressWidth }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
