"use client"

import { useState } from "react"
import Link from "next/link"
import { Menu, X } from "lucide-react"

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-background/95 backdrop-blur border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <Link href="/" className="flex items-center gap-2">
            <img src="/logo-adiron.jpg" alt="Adiron Cipta Kreasi" className="w-10 h-10 rounded-full border-2 border-primary object-cover" />
            <span className="text-xl font-bold text-foreground hidden sm:inline">Adiron Cipta Kreasi</span>
          </Link>

          {/* Desktop Menu */}
          <nav className="hidden md:flex gap-8">
            <Link href="#portfolio" className="text-foreground/70 hover:text-foreground transition">
              Portfolio
            </Link>
            <Link href="#services" className="text-foreground/70 hover:text-foreground transition">
              Layanan
            </Link>
            <Link href="#about" className="text-foreground/70 hover:text-foreground transition">
              Tentang
            </Link>
            <Link href="#contact" className="text-foreground/70 hover:text-foreground transition">
              Kontak
            </Link>
          </nav>

          <div className="flex items-center gap-4">
            <Link href="#contact" className="hidden sm:block px-6 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition font-medium">
              Konsultasi Gratis
            </Link>
            <button className="md:hidden p-2 hover:bg-muted rounded-lg transition" onClick={() => setIsOpen(!isOpen)}>
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <nav className="md:hidden pb-4 flex flex-col gap-3">
            <Link href="#portfolio" className="text-foreground/70 hover:text-foreground transition py-2">
              Portfolio
            </Link>
            <Link href="#services" className="text-foreground/70 hover:text-foreground transition py-2">
              Layanan
            </Link>
            <Link href="#about" className="text-foreground/70 hover:text-foreground transition py-2">
              Tentang
            </Link>
            <Link href="#contact" className="text-foreground/70 hover:text-foreground transition py-2">
              Kontak
            </Link>
            <Link href="#contact" onClick={() => setIsOpen(false)} className="w-full px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition font-medium">
              Konsultasi Gratis
            </Link>
          </nav>
        )}
      </div>
    </header>
  )
}
