import { useState } from 'react'
import { motion } from 'framer-motion'
import { HiMail, HiPhone, HiLocationMarker, HiPaperAirplane, HiCheckCircle } from 'react-icons/hi'

const contactInfo = [
  { icon: HiPhone,          label: 'Teléfono', value: '+56 2 2345 6789',   href: 'tel:+56223456789' },
  { icon: HiMail,           label: 'Email',    value: 'ventas@ecoleed.cl', href: 'mailto:ventas@ecoleed.cl' },
  { icon: HiLocationMarker, label: 'Cobertura', value: 'Todo Chile',       href: null },
]

const products = ['Panel Mural de Cristal', 'Kit Fotovoltaico', 'Piso Radiante', 'Otro / Consulta general']

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', product: '', message: '' })
  const [sent, setSent] = useState(false)

  const handleChange = e => setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
  const handleSubmit = e => { e.preventDefault(); setSent(true) }

  return (
    <section id="contacto" className="relative py-28 bg-cream-50 overflow-hidden">
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-cream-200 to-transparent" />

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <span className="inline-block text-eco-600 text-sm font-semibold tracking-widest uppercase mb-4">
              Hablemos
            </span>
            <h2 className="text-4xl md:text-5xl font-black text-cream-900 leading-tight mb-6">
              ¿Listo para
              <br />
              <span className="text-gradient">empezar a ahorrar?</span>
            </h2>
            <p className="text-cream-600 text-lg leading-relaxed mb-10">
              Cuéntanos sobre tu proyecto y nuestro equipo técnico te contactará
              con una propuesta personalizada sin costo.
            </p>

            <div className="space-y-3">
              {contactInfo.map((info, i) => {
                const Icon = info.icon
                const inner = (
                  <div className="flex items-center gap-4 bg-white border border-cream-200 rounded-2xl px-5 py-4 card-hover group shadow-sm">
                    <div className="w-10 h-10 rounded-xl bg-eco-50 border border-eco-200 flex items-center justify-center">
                      <Icon className="w-5 h-5 text-eco-500 group-hover:scale-110 transition-transform" />
                    </div>
                    <div>
                      <div className="text-cream-400 text-xs font-medium uppercase tracking-wider">{info.label}</div>
                      <div className="text-cream-900 font-semibold text-sm">{info.value}</div>
                    </div>
                  </div>
                )
                return info.href
                  ? <a key={i} href={info.href}>{inner}</a>
                  : <div key={i}>{inner}</div>
              })}
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.15 }}
          >
            {sent ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-white border border-cream-200 rounded-3xl p-12 flex flex-col items-center justify-center text-center min-h-[500px] shadow-sm"
              >
                <div className="w-20 h-20 rounded-full bg-eco-50 border border-eco-200 flex items-center justify-center mb-6 shadow-sm">
                  <HiCheckCircle className="w-10 h-10 text-eco-500" />
                </div>
                <h3 className="text-2xl font-black text-cream-900 mb-3">¡Mensaje enviado!</h3>
                <p className="text-cream-500 text-base">
                  Nuestro equipo te contactará dentro de las próximas 24 horas hábiles con tu propuesta personalizada.
                </p>
              </motion.div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="bg-white border border-cream-200 rounded-3xl p-8 space-y-5 shadow-sm"
              >
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-cream-500 text-xs font-semibold uppercase tracking-wider mb-2">Nombre *</label>
                    <input
                      type="text" name="name" required value={form.name} onChange={handleChange}
                      placeholder="Tu nombre"
                      className="w-full bg-cream-50 border border-cream-200 rounded-xl px-4 py-3 text-cream-900 placeholder-cream-300 text-sm focus:outline-none focus:border-eco-400 focus:bg-white transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-cream-500 text-xs font-semibold uppercase tracking-wider mb-2">Email *</label>
                    <input
                      type="email" name="email" required value={form.email} onChange={handleChange}
                      placeholder="tu@email.com"
                      className="w-full bg-cream-50 border border-cream-200 rounded-xl px-4 py-3 text-cream-900 placeholder-cream-300 text-sm focus:outline-none focus:border-eco-400 focus:bg-white transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-cream-500 text-xs font-semibold uppercase tracking-wider mb-2">Teléfono</label>
                  <input
                    type="tel" name="phone" value={form.phone} onChange={handleChange}
                    placeholder="+56 9 XXXX XXXX"
                    className="w-full bg-cream-50 border border-cream-200 rounded-xl px-4 py-3 text-cream-900 placeholder-cream-300 text-sm focus:outline-none focus:border-eco-400 focus:bg-white transition-all"
                  />
                </div>

                <div>
                  <label className="block text-cream-500 text-xs font-semibold uppercase tracking-wider mb-2">Producto de interés *</label>
                  <select
                    name="product" required value={form.product} onChange={handleChange}
                    className="w-full bg-cream-50 border border-cream-200 rounded-xl px-4 py-3 text-cream-900 text-sm focus:outline-none focus:border-eco-400 focus:bg-white transition-all appearance-none cursor-pointer"
                  >
                    <option value="" disabled>Selecciona un producto</option>
                    {products.map(p => <option key={p} value={p}>{p}</option>)}
                  </select>
                </div>

                <div>
                  <label className="block text-cream-500 text-xs font-semibold uppercase tracking-wider mb-2">Mensaje</label>
                  <textarea
                    name="message" value={form.message} onChange={handleChange} rows={4}
                    placeholder="Cuéntanos sobre tu proyecto, m² a cubrir, tipo de propiedad..."
                    className="w-full bg-cream-50 border border-cream-200 rounded-xl px-4 py-3 text-cream-900 placeholder-cream-300 text-sm focus:outline-none focus:border-eco-400 focus:bg-white transition-all resize-none"
                  />
                </div>

                <button type="submit" className="btn-primary w-full justify-center text-base py-4 rounded-2xl">
                  <HiPaperAirplane className="w-5 h-5 -rotate-45" />
                  <span>Enviar solicitud gratuita</span>
                </button>

                <p className="text-cream-400 text-xs text-center">Sin compromiso · Respuesta en menos de 24h hábiles.</p>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
