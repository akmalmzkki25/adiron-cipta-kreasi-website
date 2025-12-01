"use client"

import { useState } from "react"

// Portfolio items generated from `public/images` folders
const rawItems = [
  {
    folder: "APARTMENT",
    files: [
      "Apartemen_Ambasador_Kuningan_-_Pak_Hatta_1.jpeg",
      "Apartemen_Ambasador_Kuningan_-_Pak_Hatta_2.jpeg",
      "Apartemen_Permata_Hijau_1.jpeg",
      "Apartemen_Permata_Hijau_2.jpeg",
      "Apartemen_Springlake_Sumarecon_Type_Studio_1.jpeg",
      "Apartemen_Springlake_Sumarecon_Type_Studio_2.jpeg",
    ],
  },
  {
    folder: "AUDITORIUM",
    files: [
      "Auditorium_–_Sentul_Bogor_1.jpeg",
      "Auditorium_–_Sentul_Bogor_2.jpeg",
      "Auditorium_–_UI_Depok_1.jpeg",
      "Auditorium_–_UI_Depok_2.jpeg",
    ],
  },
  {
    folder: "BEAUTY SALON",
    files: ["CLOU_NAIL_–_MAL_PONDOK_INDAH_3_1.jpeg", "CLOU_NAIL_–_MAL_PONDOK_INDAH_3_2.jpeg"],
  },
  {
    folder: "CLINIC",
    files: ["Klinik_Kecantikan_Derma_Pro-_Tanjung_Duren_1.jpeg", "Klinik_Kecantikan_Derma_Pro-_Tanjung_Duren_2.jpeg"],
  },
  {
    folder: "COSTUME FURNITURE",
    files: [
      "Meja_&_Bangku_Kantin_Victory_School_–_Kemang_Pratama_Bekasi_1.jpeg",
      "Meja_&_Bangku_Kantin_Victory_School_–_Kemang_Pratama_Bekasi_2.jpeg",
      "MEJA_KOMPUTER_STIKES_PERTAMEDIKA-BINTARO.jpeg",
      "MEJA_KOMPUTER_STIKES_PERTAMEDIKA-BINTARO_1.jpeg",
      "MEJA_KOMPUTER_STIKES_PERTAMEDIKA-BINTARO_2.jpeg",
      "MINI_BAR_-_KALIBATA_1.jpeg",
      "MINI_BAR_-_KALIBATA_2.jpeg",
    ],
  },
  {
    folder: "KITCHEN SET",
    files: [
      "PANTRY_APARTEMEN_KUNINGAN_1.jpeg",
      "PANTRY_APARTEMEN_KUNINGAN_2.jpeg",
      "Pantry_Green_Malaka_Residence_-_Cijantung_&_Pantry_Perumahan_Kompas_-_Tambun_1.jpeg",
      "Pantry_Green_Malaka_Residence_-_Cijantung_&_Pantry_Perumahan_Kompas_-_Tambun_2.jpeg",
      "PANTRY_KALIBATA.jpeg",
      "PANTRY_KALIBATA_1.jpeg",
      "PANTRY_KALIBATA_2.jpeg",
      "PANTRY_PAK_WILSON_-_BOGOR_1.jpeg",
      "PANTRY_PAK_WILSON_-_BOGOR_2.jpeg",
      "Rumah_Tinggal_Bapak_Lio_–_Sentul_City_1.jpeg",
      "Rumah_Tinggal_Bapak_Rahmat_–_Cibonong_Bogor_2.jpeg",
      "Rumah_Tinggal_–_Bogor_2.jpeg",
      "Rumah_Tinggal_–_Bogor_3.jpeg",
    ],
  },
  {
    folder: "LIBRARY",
    files: ["Ruang_Perpustakaan_–_STIN_Sentul_1.jpeg", "Ruang_Perpustakaan_–_STIN_Sentul_2.jpeg"],
  },
  {
    folder: "MINI STUDIO",
    files: ["Mini_Studio_–_Sentul_Bogor_1.jpeg", "Mini_Studio_–_Sentul_Bogor_2.jpeg"],
  },
  {
    folder: "OFFICE",
    files: [
      "Office_Beby_Cream_-_Tanjung_Duren_1.jpeg",
      "Office_Beby_Cream_-_Tanjung_Duren_2.jpeg",
      "Office_Ibu_Aichen_–_Ruko_Cempaka_Mas_Cempaka_Putih_Jakarta_1.jpeg",
      "Office_Ibu_Aichen_–_Ruko_Cempaka_Mas_Cempaka_Putih_Jakarta_2.jpeg",
      "Office_Jl._Pandu_Raya_Bogor_1.jpeg",
      "Office_Jl._Pandu_Raya_Bogor_2.jpeg",
      "Office_Tradex_–_Kelapa_Gading_1.jpeg",
      "Office_Tradex_–_Kelapa_Gading_2.jpeg",
      "Office_–_Blok_M_1.jpeg",
      "Office_–_Blok_M_2.jpeg",
      "PANEL_DINDING_RUANG_KERJA_DIREKTUR.jpeg",
      "Ruang_Rapat_1.jpeg",
      "Ruang_Rapat_2.jpeg",
    ],
  },
  {
    folder: "RESIDENTIAL",
    files: [
      "Rumah_Tinggal_Bapak_Anjar_–_Kota_Wisata_Cibubur_1.jpeg",
      "Rumah_Tinggal_Bapak_Anjar_–_Kota_Wisata_Cibubur_2.jpeg",
      "Rumah_Tinggal_Bapak_David_–_Tanjung_Duren_Jakarta_1.jpeg",
      "Rumah_Tinggal_Bapak_David_–_Tanjung_Duren_Jakarta_2.jpeg",
      "Rumah_Tinggal_Bapak_Lio_–_Sentul_City_2.jpeg",
      "Rumah_Tinggal_Bapak_Rahmat_–_Cibonong_Bogor_1.jpeg",
      "Rumah_Tinggal_–_Bogor_1.jpeg",
      "Rumah_Tingga_Bapak_Anjar_–_Kota_Wisata_Cibubur_1.jpeg",
      "Rumah_Tingga_Bapak_Anjar_–_Kota_Wisata_Cibubur_2.jpeg",
    ],
  },
]

function humanizeFilename(filename: string) {
  // remove extension
  const name = filename.replace(/\.[^.]+$/, '')
  // replace underscores with spaces and collapse multiple spaces
  const replaced = name.replace(/_/g, ' ').replace(/\s+/g, ' ').trim()
  // ensure spaces around hyphens/en-dashes
  const normalized = replaced.replace(/\u2013|\u2014|–|—/g, ' - ')
  // split into words and title-case each word
  return normalized
    .split(' ')
    .map((w) => {
      // keep single-character like '&' as is
      if (w.length === 0) return w
      if (/^[^a-zA-Z0-9]+$/.test(w)) return w
      return w.charAt(0).toUpperCase() + w.slice(1).toLowerCase()
    })
    .join(' ')
}

function humanizeFolder(name: string) {
  return name
    .split(/\s+/)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase())
    .join(' ')
}

let idCounter = 1
const portfolioItems = rawItems.flatMap((group) =>
  group.files.map((file) => {
    const item = {
      id: idCounter++,
      title: humanizeFilename(file),
      category: humanizeFolder(group.folder),
      image: `/images/${group.folder}/${file}`,
    }
    return item
  }),
)

export default function Portfolio() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)
  const [currentPage, setCurrentPage] = useState(1)
  const itemsPerPage = 6

  const categories = ["Semua", ...new Set(portfolioItems.map((item) => item.category))]

  const filtered =
    selectedCategory === "Semua" || !selectedCategory
      ? portfolioItems
      : portfolioItems.filter((item) => item.category === selectedCategory)

  // reset page when category changes
  const onSelectCategory = (category: string) => {
    setSelectedCategory(category === "Semua" ? null : category)
    setCurrentPage(1)
  }

  const totalPages = Math.max(1, Math.ceil(filtered.length / itemsPerPage))
  const startIndex = (currentPage - 1) * itemsPerPage
  const paginatedItems = filtered.slice(startIndex, startIndex + itemsPerPage)

  return (
    <section id="portfolio" className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-4 text-balance">Portfolio Proyek Kami</h2>
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
            Jelajahi koleksi proyek desain interior kami yang telah mengubah ruangan menjadi lingkungan yang
            menginspirasi.
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap gap-3 justify-center mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => onSelectCategory(category)}
              className={`px-6 py-2 rounded-full font-medium transition ${
                (category === "Semua" && !selectedCategory) || selectedCategory === category
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-foreground/70 hover:bg-muted/80"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Portfolio Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {paginatedItems.map((item) => (
            <div key={item.id} className="group cursor-pointer overflow-hidden rounded-xl">
              <div className="relative h-80 overflow-hidden rounded-xl bg-muted">
                <img
                  src={item.image || "/placeholder.svg"}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                />

                {/* Overlay: category + title inside image */}
                <div className="absolute inset-0 flex items-end">
                  <div className="w-full bg-gradient-to-t from-black/70 via-black/40 to-transparent p-4">
                    <p className="text-sm text-white font-semibold mb-1">{item.category}</p>
                    <h3 className="text-lg font-bold text-white leading-tight">{item.title}</h3>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

          {/* Pagination controls */}
          <div className="flex items-center justify-center gap-3 mt-12">
            <button
              aria-label="Previous page"
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              className="px-4 py-2 rounded-md border bg-background/50 hover:bg-muted disabled:opacity-50"
            >
              Prev
            </button>

            <div className="flex items-center gap-2">
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                <button
                  key={p}
                  onClick={() => setCurrentPage(p)}
                  aria-current={currentPage === p ? 'page' : undefined}
                  className={`px-3 py-1 rounded-md ${currentPage === p ? 'bg-primary text-primary-foreground' : 'bg-muted text-foreground/70 hover:bg-muted/80'}`}
                >
                  {p}
                </button>
              ))}
            </div>

            <button
              aria-label="Next page"
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
              className="px-4 py-2 rounded-md border bg-background/50 hover:bg-muted disabled:opacity-50"
            >
              Next
            </button>
          </div>
      </div>
    </section>
  )
}
