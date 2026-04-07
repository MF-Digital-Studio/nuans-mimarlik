export interface Project {
  id: number
  slug: string
  title: string
  category: string
  categorySlug: string
  year: string
  location: string
  area: string
  duration: string
  heroImage: string
  images: string[]
  overview: string
  concept: string
  process: string
  furniture: {
    name: string
    description: string
    image: string
  }[]
  beforeAfter?: {
    before: string
    after: string
  }
}

export const projects: Project[] = [
  {
    id: 1,
    slug: "villa-istanbul",
    title: "Villa İstanbul",
    category: "Konut",
    categorySlug: "konut",
    year: "2024",
    location: "Bebek, İstanbul",
    area: "450 m²",
    duration: "8 Ay",
    heroImage: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=2953&auto=format&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=2874&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600607687644-aac4c3eac7f4?q=80&w=2940&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?q=80&w=2940&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600585154526-990dced4db0d?q=80&w=2787&auto=format&fit=crop",
    ],
    overview: "Boğaz manzaralı bu muhteşem villa, modern lüksü doğayla buluşturuyor. Açık plan yaşam alanları, doğal malzemeler ve özel tasarım mobilyalarla, zamansız bir yaşam deneyimi sunuyor.",
    concept: "İlhamımız, Boğaz'ın huzur veren maviliği ve çevredeki yeşillikti. Doğanın renklerini ve dokularını iç mekana taşırken, minimalist bir yaklaşımla modern konforu sağladık. Her detay, manzarayla bütünleşecek şekilde düşünüldü.",
    process: "Proje, kapsamlı bir analiz süreciyle başladı. Müşterimizin yaşam tarzını ve ihtiyaçlarını anladıktan sonra, birden fazla konsept geliştirdik. Seçilen tasarım, altı ay süren titiz bir uygulama süreciyle hayata geçirildi.",
    furniture: [
      {
        name: "Boğaz Koltuk",
        description: "Denizin maviliğinden ilham alan, el yapımı kadife koltuk. Meşe ahşap ayaklar.",
        image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?q=80&w=2940&auto=format&fit=crop",
      },
      {
        name: "Dalga Sehpa",
        description: "Dalgaların hareketini yansıtan mermer sehpa. Her parça benzersiz.",
        image: "https://images.unsplash.com/photo-1611269154421-4e27233ac5c7?q=80&w=2765&auto=format&fit=crop",
      },
    ],
    beforeAfter: {
      before: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?q=80&w=2880&auto=format&fit=crop",
      after: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=2874&auto=format&fit=crop",
    },
  },
  {
    id: 2,
    slug: "ofis-levent",
    title: "Levent Ofis",
    category: "Ticari",
    categorySlug: "ticari",
    year: "2024",
    location: "Levent, İstanbul",
    area: "1200 m²",
    duration: "6 Ay",
    heroImage: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?q=80&w=2301&auto=format&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2869&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?q=80&w=2869&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1604328698692-f76ea9498e76?q=80&w=2940&auto=format&fit=crop",
    ],
    overview: "Teknoloji şirketi için tasarlanan bu ofis, işbirliğini ve yaratıcılığı teşvik eden dinamik bir çalışma ortamı sunuyor. Açık ofis alanları, odaklanma kabinleri ve toplantı odaları harmonik bir denge içinde.",
    concept: "Geleceğin çalışma ortamını bugünden yaratmak istedik. Esneklik, sürdürülebilirlik ve çalışan sağlığı önceliklerimizdi. Biyofilik tasarım ilkeleriyle, doğayı ofise davet ettik.",
    process: "Çalışan anketleri ve alan analizleriyle başladık. Farklı çalışma stillerini destekleyen zonlar oluşturduk. Akustik çözümler ve aydınlatma tasarımına özel önem verdik.",
    furniture: [
      {
        name: "Modüler Çalışma İstasyonu",
        description: "Esnek konfigürasyon imkanı sunan, ergonomik iş istasyonları.",
        image: "https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?q=80&w=2938&auto=format&fit=crop",
      },
    ],
  },
  {
    id: 3,
    slug: "butik-otel",
    title: "Butik Otel Karaköy",
    category: "Konaklama",
    categorySlug: "konaklama",
    year: "2023",
    location: "Karaköy, İstanbul",
    area: "800 m²",
    duration: "10 Ay",
    heroImage: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?q=80&w=2940&auto=format&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1590490360182-c33d57733427?q=80&w=2874&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?q=80&w=2940&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1611892440504-42a792e24d32?q=80&w=2940&auto=format&fit=crop",
    ],
    overview: "Tarihi bir binanın butik otele dönüşümü. Osmanlı mirasını modern konforla buluşturan 12 oda, her biri benzersiz bir hikaye anlatıyor.",
    concept: "Karaköy'ün kozmopolit ruhunu yakalamak istedik. Binanın tarihi karakterini korurken, çağdaş lüks dokunuşlar ekledik. Her oda, İstanbul'un farklı bir döneminden ilham alıyor.",
    process: "Restorasyon çalışmaları, koruma uzmanlarıyla yakın işbirliği içinde yürütüldü. Orijinal mimari detaylar özenle korundu. Modern sistemler, görünmez şekilde entegre edildi.",
    furniture: [
      {
        name: "Sultan Yatak Başlığı",
        description: "Osmanlı motiflerinden esinlenen, el işlemeli yatak başlıkları.",
        image: "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?q=80&w=2880&auto=format&fit=crop",
      },
    ],
  },
  {
    id: 4,
    slug: "penthouse-nisantasi",
    title: "Nişantaşı Penthouse",
    category: "Konut",
    categorySlug: "konut",
    year: "2023",
    location: "Nişantaşı, İstanbul",
    area: "320 m²",
    duration: "7 Ay",
    heroImage: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?q=80&w=2940&auto=format&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?q=80&w=2940&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600566752355-35792bedcfea?q=80&w=2787&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600121848594-d8644e57abab?q=80&w=2940&auto=format&fit=crop",
    ],
    overview: "Nişantaşı'nın kalbinde, teras manzaralı penthouse. Sanatsever ev sahipleri için tasarlanan mekan, bir galeri atmosferi taşıyor.",
    concept: "Sanat ve yaşamı iç içe geçirmek istedik. Duvarlar galeri gibi düşünüldü, aydınlatma sanat eserlerini ön plana çıkaracak şekilde tasarlandı. Mobilyalar, sanat eserleriyle diyalog kuruyor.",
    process: "Ev sahiplerinin koleksiyonunu detaylı inceledik. Her eserin en iyi şekilde sergileneceği konumları belirledik. Esnek aydınlatma sistemiyle, mekan ihtiyaca göre dönüşebiliyor.",
    furniture: [
      {
        name: "Galeri Koltuğu",
        description: "Minimalist çizgileriyle sanat eserlerini gölgede bırakmayan oturma grubu.",
        image: "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?q=80&w=2787&auto=format&fit=crop",
      },
    ],
  },
  {
    id: 5,
    slug: "restoran-besiktas",
    title: "Gastronomi Merkezi",
    category: "Ticari",
    categorySlug: "ticari",
    year: "2023",
    location: "Beşiktaş, İstanbul",
    area: "600 m²",
    duration: "5 Ay",
    heroImage: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=2940&auto=format&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1552566626-52f8b828add9?q=80&w=2940&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1559329007-40df8a9345d8?q=80&w=2787&auto=format&fit=crop",
    ],
    overview: "Fine dining restoran için tasarlanan bu mekan, gastronomi deneyimini görsel bir şölene dönüştürüyor. Açık mutfak konsepti, yemeğin sahnesini misafirlere açıyor.",
    concept: "Yemeğin bir performans olduğu fikriyle yola çıktık. Şeflerin sanatını izleyebileceğiniz bir arena yarattık. Akustik ve aydınlatma, samimi sohbetleri destekliyor.",
    process: "Şef ve restoran sahibiyle yoğun işbirliği yaptık. Mutfak iş akışını optimize ettik. Her masanın eşit deneyim yaşaması için dikkatli yerleşim planı oluşturduk.",
    furniture: [
      {
        name: "Ziyafet Sandalyesi",
        description: "Uzun oturumlar için tasarlanmış, ergonomik ve şık sandalyeler.",
        image: "https://images.unsplash.com/photo-1503602642458-232111445657?q=80&w=2787&auto=format&fit=crop",
      },
    ],
  },
  {
    id: 6,
    slug: "yazlik-ev",
    title: "Ege Yazlık Evi",
    category: "Konut",
    categorySlug: "konut",
    year: "2022",
    location: "Bodrum",
    area: "280 m²",
    duration: "6 Ay",
    heroImage: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=2875&auto=format&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?q=80&w=2884&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600566753151-384129cf4e3e?q=80&w=2940&auto=format&fit=crop",
    ],
    overview: "Ege'nin mavisi ve beyazı bu yazlık evde hayat buluyor. İç-dış mekan sınırları belirsizleşiyor, doğayla bütünleşik bir yaşam sunuluyor.",
    concept: "Akdeniz yaşam tarzını modern yorumladık. Doğal taş, ahşap ve beyaz sıva harmonisi. Her odadan deniz görünsün istedik.",
    process: "Yerel ustalarla çalıştık. Geleneksel teknikleri modern malzemelerle birleştirdik. Sürdürülebilirlik odaklı çözümler uyguladık.",
    furniture: [
      {
        name: "Ege Daybed",
        description: "Teras için tasarlanmış, hava koşullarına dayanıklı daybed.",
        image: "https://images.unsplash.com/photo-1540518614846-7eded433c457?q=80&w=2857&auto=format&fit=crop",
      },
    ],
  },
]

export const categories = [
  { slug: "tumu", label: "Tümü" },
  { slug: "konut", label: "Konut" },
  { slug: "ticari", label: "Ticari" },
  { slug: "konaklama", label: "Konaklama" },
]

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug)
}

export function getProjectsByCategory(categorySlug: string): Project[] {
  if (categorySlug === "tumu") return projects
  return projects.filter((p) => p.categorySlug === categorySlug)
}
