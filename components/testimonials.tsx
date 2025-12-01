import { Star } from "lucide-react"

const testimonials = [
  {
    id: 1,
    name: "Anonim",
    role: "-",
    content:
      "Tim Adiron mengubah rumah kami menjadi tempat yang tenang dan fungsional. Sangat profesional dan perhatian terhadap detail.",
    rating: 5,
  },
  {
    id: 2,
    name: "Anonim",
    role: "-",
    content: "Kreatif, tepat waktu, dan hasilnya melebihi ekspektasi. Kolaborasi yang menyenangkan.",
    rating: 5,
  },
  {
    id: 3,
    name: "Anonim",
    role: "-",
    content: "Estetika yang matang dan perhatian terhadap setiap detail—hasilnya sangat memuaskan.",
    rating: 5,
  },
  {
    id: 4,
    name: "Anonim",
    role: "-",
    content:
      "Puas banget dengan hasilnya. Pengerjaan detail, material bagus, dan tampilannya jadi lebih estetik. Recommended!",
    rating: 5,
  },
  {
    id: 5,
    name: "Anonim",
    role: "-",
    content:
      "Timnya profesional dan pengerjaan cepat. Area bawah tangga sekarang jadi cantik dan fungsional. Senang banget lihat hasil akhirnya.",
    rating: 5,
  },
  {
    id: 6,
    name: "Anonim",
    role: "-",
    content:
      "Pelayanan ramah, komunikasi jelas, dan hasilnya memuaskan. Finishing rapi, terlihat premium.",
    rating: 5,
  },
]

export default function Testimonials() {
  return (
    <section className="py-20 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-4 text-balance">Testimonial Klien</h2>
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
            Dengarkan pengalaman klien kami yang puas dengan layanan desain interior kami.
          </p>
        </div>

        <div className="relative">
          <div className="marquee overflow-hidden">
            <div className="marquee-track flex items-stretch gap-6">
              {testimonials.map((testimonial) => (
                <div key={`a-${testimonial.id}`} className="p-8 bg-background rounded-xl border border-border flex-shrink-0 w-80">
                  <div className="flex gap-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, j) => (
                      <Star key={j} size={20} className="fill-accent text-accent" />
                    ))}
                  </div>
                  <p className="text-foreground/80 mb-6 leading-relaxed">{testimonial.content}</p>
                  <div>
                    <p className="font-semibold text-foreground">{testimonial.name}</p>
                    <p className="text-sm text-foreground/70">{testimonial.role}</p>
                  </div>
                </div>
              ))}

              {testimonials.map((testimonial) => (
                <div key={`b-${testimonial.id}`} className="p-8 bg-background rounded-xl border border-border flex-shrink-0 w-80">
                  <div className="flex gap-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, j) => (
                      <Star key={j} size={20} className="fill-accent text-accent" />
                    ))}
                  </div>
                  <p className="text-foreground/80 mb-6 leading-relaxed">{testimonial.content}</p>
                  <div>
                    <p className="font-semibold text-foreground">{testimonial.name}</p>
                    <p className="text-sm text-foreground/70">{testimonial.role}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
