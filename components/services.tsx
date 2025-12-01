import { Palette, Sofa, Ruler, Lightbulb } from "lucide-react"

const services = [
  {
    id: 1,
    icon: Palette,
    title: "Konsultasi Desain",
    description: "Konsultasi mendalam untuk memahami visi dan kebutuhan ruang Anda.",
  },
  {
    id: 2,
    icon: Sofa,
    title: "Pemilihan Furnitur",
    description: "Kurasi furnitur berkualitas yang sesuai dengan konsep desain Anda.",
  },
  {
    id: 3,
    icon: Ruler,
    title: "Perencanaan Ruang",
    description: "Perencanaan layout optimal untuk memaksimalkan fungsi dan estetika.",
  },
  {
    id: 4,
    icon: Lightbulb,
    title: "Pencahayaan",
    description: "Desain sistem pencahayaan yang sempurna untuk suasana ideal.",
  },
]

export default function Services() {
  return (
    <section id="services" className="py-20 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-4 text-balance">Layanan Kami</h2>
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
            Solusi desain interior komprehensif untuk kebutuhan Anda.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service) => {
            const IconComponent = service.icon
            return (
              <div
                key={service.id}
                className="p-8 bg-background rounded-xl border border-border hover:border-primary/50 transition group"
              >
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-primary/20 transition">
                  <IconComponent className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-3">{service.title}</h3>
                <p className="text-foreground/70">{service.description}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
