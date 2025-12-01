"use client"

import type React from "react"

import { useState } from "react"
import { Mail, Phone, MapPin, Instagram } from "lucide-react"
import { toast } from '@/hooks/use-toast'

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  })
  const [submitting, setSubmitting] = useState(false)
  const [status, setStatus] = useState<null | { ok: boolean; msg: string }>(null)

  const FORM_ENDPOINT = process.env.NEXT_PUBLIC_FORMSPREE_ENDPOINT

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus(null)
    setSubmitting(true)

    try {
      const form = e.target as HTMLFormElement
      console.debug('Contact form submit - FORM_ENDPOINT =', FORM_ENDPOINT)
      const formDataToSend: any = {
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        message: formData.message,
        _replyto: formData.email,
        _subject: `Pesan dari website: ${formData.name || "Pengunjung"}`,
      }

      const gotcha = (form.querySelector('input[name="_gotcha"]') as HTMLInputElement | null)?.value
      if (gotcha) {
        setStatus({ ok: true, msg: "OK" })
        setSubmitting(false)
        return
      }

      // Ensure the endpoint is configured to satisfy the fetch signature and avoid undefined being passed.
      if (!FORM_ENDPOINT) {
        const msg = 'Form endpoint not configured.'
        console.error(msg)
        toast({
          title: 'Gagal mengirim',
          description: 'Endpoint formulir belum dikonfigurasi.',
          variant: 'destructive',
        })
        setStatus({ ok: false, msg })
        setSubmitting(false)
        return
      }

      const res = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(formDataToSend),
      })

      // Read text once, then try to parse JSON from it. Avoid double-reading the response stream.
      const resText = await res.text()
      console.debug('Contact form response:', { status: res.status, url: res.url, bodyPreview: resText ? resText.slice(0, 400) : '' })
      let resBody: any = null
      try {
        resBody = resText ? JSON.parse(resText) : null
      } catch (parseErr) {
        resBody = null
      }

      if (res.ok) {
        // show modern toast popup on success
        toast({
          title: 'Terkirim',
          description: 'Pesan berhasil dikirim. Terima kasih!',
        })
        setFormData({ name: "", email: "", phone: "", message: "" })
      } else {
        // Formspree often returns JSON like { error: 'Form not found', errors: [...] }
        if (resBody && resBody.error) {
          const details = Array.isArray(resBody.errors) ? resBody.errors.map((e: any) => e.message).join(' | ') : ''
          // show error toast
          toast({
            title: 'Gagal mengirim',
            description: `${resBody.error}${details ? ' — ' + details : ''}`,
            variant: 'destructive',
          })
          setStatus({ ok: false, msg: `Gagal: ${resBody.error}${details ? ' — ' + details : ''}` })
        } else {
          const text = resText || res.statusText
          // detect HTML responses (dev overlay or 404 page) which indicate a wrong/relative endpoint
          const looksLikeHtml = typeof text === 'string' && /<html|<!doctype/i.test(text)
          if (looksLikeHtml) {
            const msg = `Server returned HTML (status ${res.status}). Kemungkinan endpoint salah/404.`
            toast({ title: 'Gagal mengirim', description: msg, variant: 'destructive' })
            setStatus({ ok: false, msg: `Gagal mengirim. ${msg}` })
          } else {
            toast({ title: 'Gagal mengirim', description: String(text), variant: 'destructive' })
            setStatus({ ok: false, msg: `Gagal mengirim. ${text}` })
          }
        }
      }
    } catch (err: any) {
      console.error("Formspree error", err)
      setStatus({ ok: false, msg: "Terjadi kesalahan saat mengirim pesan." })
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <section id="contact" className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-4 text-balance">Hubungi Kami</h2>
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
            Siap mewujudkan desain impian Anda? Hubungi kami untuk konsultasi gratis.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Honeypot field to deter bots */}
            <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" className="hidden" />
            <div>
              <label className="block text-sm font-semibold text-foreground mb-2">Nama Lengkap</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-4 py-3 rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary/50"
                placeholder="Nama Anda"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-foreground mb-2">Email</label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-4 py-3 rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary/50"
                placeholder="email@example.com"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-foreground mb-2">Nomor Telepon</label>
              <input
                type="tel"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="w-full px-4 py-3 rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary/50"
                placeholder="08xx xxxx xxxx"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-foreground mb-2">Pesan</label>
              <textarea
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                rows={5}
                className="w-full px-4 py-3 rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary/50 resize-none"
                placeholder="Ceritakan kebutuhan desain interior Anda..."
                required
              />
            </div>

            <button
              type="submit"
              className="w-full px-6 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition font-semibold text-lg"
              disabled={submitting}
            >
              {submitting ? 'Mengirim...' : 'Kirim Pesan'}
            </button>
            {status && (
              <div
                role="status"
                aria-live="polite"
                className={`mt-3 text-sm ${status.ok ? 'text-green-600' : 'text-red-600'}`}
              >
                {status.msg}
              </div>
            )}
          </form>

          {/* Contact Info */}
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-bold text-foreground mb-8">Informasi Kontak</h3>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                <MapPin className="w-6 h-6 text-primary" />
              </div>
              <div className="flex-1">
                <p className="font-semibold text-foreground">Alamat</p>
                <p className="text-foreground/70">Jl. Pangkalan 2 RT.003/RW.008, Bantargebang — Kec. Bantar Gebang, Kota Bks, Jawa Barat</p>

                <div className="mt-4 rounded-lg overflow-hidden border border-border">
                  <iframe
                    title="Lokasi Adiron Cipta Kreasi"
                    src="https://www.google.com/maps?q=Jl.%20Pangkalan%202%20RT.003%2FRW.008%2C%20Bantargebang%2C%20Bekasi&output=embed"
                    className="w-full h-48 sm:h-40"
                    loading="lazy"
                  />
                </div>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                <Phone className="w-6 h-6 text-primary" />
              </div>
              <div>
                <p className="font-semibold text-foreground">Hubungi (WhatsApp)</p>
                <p className="text-foreground/70">
                  <a href="https://wa.me/6281389862299" target="_blank" rel="noreferrer" className="underline">
                    +62 813 8986 2299
                  </a>{' '}
                  / +62 852 1188 6150
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                <Mail className="w-6 h-6 text-primary" />
              </div>
              <div>
                <p className="font-semibold text-foreground">Email</p>
                <p className="text-foreground/70">adiron22@yahoo.co.id</p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                <Instagram className="w-6 h-6 text-primary" />
              </div>
              <div>
                <p className="font-semibold text-foreground">Instagram</p>
                <p className="text-foreground/70">
                  <a href="https://www.instagram.com/adiron_interior" target="_blank" rel="noreferrer" className="underline">
                    @adiron_interior
                  </a>
                </p>
              </div>
            </div>

            <div className="pt-8 border-t border-border">
              <p className="font-semibold text-foreground mb-4">Jam Operasional</p>
              <p className="text-foreground/70">Senin - Sabtu: 08:00 - 17:00</p>
              <p className="text-foreground/70">Minggu: Tutup</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
