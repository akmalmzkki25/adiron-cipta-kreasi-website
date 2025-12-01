import Link from "next/link"
import { Facebook, Instagram, Linkedin, Twitter } from "lucide-react"

export default function Footer() {
  return (
    <footer className="bg-foreground text-background py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <img
                src="/logo-adiron.jpg"
                alt="Adiron Cipta Kreasi"
                className="w-10 h-10 rounded-full border-2 border-primary object-cover"
              />
              <span className="text-xl font-bold">Adiron Cipta Kreasi</span>
            </div>
            <p className="text-background/70 text-sm">
              Menciptakan ruangan impian Anda dengan desain interior yang elegan dan fungsional.
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-background mb-4">Navigasi</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="#portfolio" className="text-background/70 hover:text-background transition">
                  Portfolio
                </Link>
              </li>
              <li>
                <Link href="#services" className="text-background/70 hover:text-background transition">
                  Layanan
                </Link>
              </li>
              <li>
                <Link href="#about" className="text-background/70 hover:text-background transition">
                  Tentang
                </Link>
              </li>
              <li>
                <Link href="#contact" className="text-background/70 hover:text-background transition">
                  Kontak
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-background mb-4">Layanan</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#" className="text-background/70 hover:text-background transition">
                  Konsultasi Desain
                </a>
              </li>
              <li>
                <a href="#" className="text-background/70 hover:text-background transition">
                  Pemilihan Furnitur
                </a>
              </li>
              <li>
                <a href="#" className="text-background/70 hover:text-background transition">
                  Perencanaan Ruang
                </a>
              </li>
              <li>
                <a href="#" className="text-background/70 hover:text-background transition">
                  Pencahayaan
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-background mb-4">Ikuti Kami</h4>
            <div className="flex gap-4">
              <a
                href="#"
                aria-disabled="true"
                title="Disabled"
                className="w-10 h-10 bg-background/20 rounded-lg flex items-center justify-center opacity-40 pointer-events-none transition"
              >
                <Facebook size={20} />
              </a>
              <a
                href="https://www.instagram.com/adiron_interior"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram Adiron"
                className="w-10 h-10 bg-background/20 rounded-lg flex items-center justify-center hover:bg-background/30 transition"
              >
                <Instagram size={20} />
              </a>
              <a
                href="#"
                aria-disabled="true"
                title="Disabled"
                className="w-10 h-10 bg-background/20 rounded-lg flex items-center justify-center opacity-40 pointer-events-none transition"
              >
                <Linkedin size={20} />
              </a>
              <a
                href="#"
                aria-disabled="true"
                title="Disabled"
                className="w-10 h-10 bg-background/20 rounded-lg flex items-center justify-center opacity-40 pointer-events-none transition"
              >
                <Twitter size={20} />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-background/20 pt-8 flex flex-col sm:flex-row justify-between items-center text-sm text-background/70">
          <p>&copy; 2025 Adiron Cipta Kreasi. Semua hak dilindungi.</p>
          <div className="flex gap-6 mt-4 sm:mt-0">
            <a href="#" className="hover:text-background transition">
              Kebijakan Privasi
            </a>
            <a href="#" className="hover:text-background transition">
              Syarat & Ketentuan
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
