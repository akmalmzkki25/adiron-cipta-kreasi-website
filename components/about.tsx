"use client"

import React, { useEffect, useState } from "react"

function CountUp({ end, duration = 1600, suffix = '' }: { end: number; duration?: number; suffix?: string }) {
  const [value, setValue] = useState(0)

  useEffect(() => {
    let raf = 0
    const start = performance.now()

    const step = (now: number) => {
      const elapsed = now - start
      const progress = Math.min(elapsed / duration, 1)
      // easeOutCubic
      const eased = 1 - Math.pow(1 - progress, 3)
      const current = Math.floor(eased * end)
      setValue(current)
      if (progress < 1) {
        raf = requestAnimationFrame(step)
      } else {
        setValue(end)
      }
    }

    raf = requestAnimationFrame(step)
    return () => cancelAnimationFrame(raf)
  }, [end, duration])

  return (
    <span className="text-4xl sm:text-5xl font-extrabold text-primary">
      {value}
      {suffix}
    </span>
  )
}

export default function About() {
  const [gridImages, setGridImages] = useState<string[]>([])

  useEffect(() => {
    // candidate images from public/images (pick any aesthetic ones)
    const candidates = [
      "/images/APARTMENT/Apartemen_Ambasador_Kuningan_-_Pak_Hatta_1.jpeg",
      "/images/APARTMENT/Apartemen_Permata_Hijau_1.jpeg",
      "/images/AUDITORIUM/Auditorium_–_Sentul_Bogor_1.jpeg",
      "/images/BEAUTY SALON/CLOU_NAIL_–_MAL_PONDOK_INDAH_3_1.jpeg",
      "/images/COSTUME FURNITURE/MINI_BAR_-_KALIBATA_1.jpeg",
      "/images/KITCHEN SET/PANTRY_APARTEMEN_KUNINGAN_1.jpeg",
      "/images/LIBRARY/Ruang_Perpustakaan_–_STIN_Sentul_1.jpeg",
      "/images/MINI STUDIO/Mini_Studio_–_Sentul_Bogor_1.jpeg",
      "/images/OFFICE/Office_Tradex_–_Kelapa_Gading_1.jpeg",
      "/images/RESIDENTIAL/Rumah_Tinggal_Bapak_Anjar_–_Kota_Wisata_Cibubur_1.jpeg",
    ]

    // pick 4 unique random images
    const pick = () => {
      const copy = [...candidates]
      const picked: string[] = []
      while (picked.length < 4 && copy.length) {
        const i = Math.floor(Math.random() * copy.length)
        picked.push(copy.splice(i, 1)[0])
      }
      return picked
    }

    setGridImages(pick())
  }, [])

  return (
    <section id="about" className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl sm:text-5xl font-extrabold text-foreground mb-6 tracking-tight">
              Tentang Adiron Cipta Kreasi
            </h2>

            <div className="mb-6">
              <div className="rounded-xl border border-border bg-background/60 p-6 shadow-sm max-w-2xl">
                <p className="text-lg text-foreground/70 leading-relaxed">
                  Adiron Cipta Kreasi berdiri sejak <strong>17 Mei 2014</strong>. Kami adalah mitra terpercaya dalam
                  mewujudkan ruang yang fungsional, estetis, dan berkarakter. Dengan tim profesional dan berpengalaman,
                  kami menyediakan layanan desain interior dan produksi furnitur custom berkualitas tinggi.
                </p>
              </div>
            </div>

            <figure className="mb-8">
              <blockquote className="relative rounded-md border border-border bg-background/60 p-6 text-foreground/80">
                <svg
                  className="w-8 h-8 text-primary absolute -top-3 left-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden
                >
                  <path d="M7 7h4v4H7z" fill="currentColor" />
                </svg>

                <p className="italic">“The essence of interior design will always be about people and how they live. It is about the realities of what makes for an attractive, civilized, meaningful environment, not about fashion or what's in or what's out.”</p>

                <figcaption className="mt-4 text-sm font-semibold text-foreground">— Albert Hadley</figcaption>
              </blockquote>
            </figure>

            <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="bg-background/40 border border-border rounded-lg p-5 text-center">
                <CountUp end={10} suffix="+" duration={1400} />
                <div className="mt-1 text-sm font-medium text-foreground/80">Tahun Pengalaman</div>
              </div>

              <div className="bg-background/40 border border-border rounded-lg p-5 text-center">
                <CountUp end={200} suffix="+" duration={1600} />
                <div className="mt-1 text-sm font-medium text-foreground/80">Proyek Selesai</div>
              </div>

              <div className="bg-background/40 border border-border rounded-lg p-5 text-center">
                <CountUp end={150} suffix="+" duration={1600} />
                <div className="mt-1 text-sm font-medium text-foreground/80">Klien</div>
              </div>
            </div>
          </div>

          <div className="relative h-96 sm:h-[520px] rounded-xl overflow-hidden shadow-lg">
            <div className="grid grid-cols-2 grid-rows-2 gap-2 h-full">
              {gridImages.length === 4
                ? gridImages.map((src, idx) => (
                    <div key={idx} className="w-full h-full overflow-hidden rounded-md">
                      <img src={src} alt={`Artwork ${idx + 1}`} className="w-full h-full object-cover" />
                    </div>
                  ))
                : // fallback single image while loading
                  (
                    <div className="w-full h-full overflow-hidden rounded-md">
                      <img src="/interior-designer-team-working-professional.jpg" alt="Tim Adiron Cipta Kreasi" className="w-full h-full object-cover" />
                    </div>
                  )}
            </div>

            <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent" aria-hidden />
          </div>
        </div>
      </div>
    </section>
  )
}
