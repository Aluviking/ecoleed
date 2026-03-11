import { motion } from 'framer-motion'
import { HiPhone, HiMail, HiArrowRight } from 'react-icons/hi'
import { FaInstagram, FaLinkedin, FaFacebook, FaWhatsapp } from 'react-icons/fa'

const links = {
  Productos: ['Panel Mural de Cristal', 'Kit Fotovoltaico', 'Piso Radiante', 'Accesorios'],
  Empresa:   ['Nosotros', 'Casos de éxito', 'Blog energético', 'Trabaja con nosotros'],
  Soporte:   ['Instalación', 'Garantía', 'Preguntas frecuentes', 'Contacto'],
}

const social = [
  { icon: FaInstagram, href: '#', label: 'Instagram' },
  { icon: FaLinkedin,  href: '#', label: 'LinkedIn' },
  { icon: FaFacebook,  href: '#', label: 'Facebook' },
  { icon: FaWhatsapp,  href: '#', label: 'WhatsApp' },
]

export default function Footer() {
  return (
    <footer>
      {/* ── Dark CTA band (same palette as Stats for visual rhythm) ── */}
      <div className="relative bg-cream-900 overflow-hidden py-20">
        <div
          className="absolute inset-0 pointer-events-none opacity-30"
          style={{
            backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.04) 1px, transparent 1px)',
            backgroundSize: '28px 28px',
          }}
        />
        <div
          className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full pointer-events-none"
          style={{ background: 'radial-gradient(circle, rgba(0,192,98,0.08) 0%, transparent 70%)' }}
        />

        <div className="relative max-w-4xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65 }}
          >
            <span className="inline-block text-eco-400 text-xs font-semibold tracking-widest uppercase mb-5">
              Hablemos hoy
            </span>
            <h3 className="text-3xl md:text-4xl lg:text-5xl font-black text-white mb-5 leading-tight">
              ¿Listo para empezar
              <br />
              <span className="text-eco-400">a ahorrar?</span>
            </h3>
            <p className="text-white/50 text-lg mb-10 max-w-xl mx-auto">
              Nuestros asesores están disponibles de lunes a sábado. Sin compromiso, con respuesta en menos de 24 horas.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="tel:+56223456789"
                className="inline-flex items-center justify-center gap-2.5 bg-eco-500 hover:bg-eco-600 text-white font-semibold px-8 py-4 rounded-2xl text-sm shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl"
              >
                <HiPhone className="w-5 h-5" />
                Llamar ahora
                <HiArrowRight className="w-4 h-4" />
              </a>
              <a
                href="https://wa.me/56912345678"
                className="inline-flex items-center justify-center gap-2.5 bg-white/10 hover:bg-white/15 text-white font-semibold px-8 py-4 rounded-2xl text-sm border border-white/20 transition-all duration-300 hover:-translate-y-0.5"
              >
                <FaWhatsapp className="w-5 h-5 text-eco-400" />
                Escribir por WhatsApp
              </a>
            </div>
          </motion.div>
        </div>
      </div>

      {/* ── Main footer ── */}
      <div className="bg-white border-t border-cream-200 py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-4 gap-10 mb-12">
            {/* Brand */}
            <div>
              <div className="flex items-center gap-3 mb-5">
                <div className="w-9 h-9 rounded-xl bg-eco-500 flex items-center justify-center shadow-sm">
                  <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5">
                    <path d="M12 2L3 7v10l9 5 9-5V7L12 2z" fill="white" opacity="0.25" />
                    <path d="M12 6l-5 3v6l5 3 5-3V9L12 6z" fill="white" opacity="0.6" />
                    <circle cx="12" cy="12" r="2" fill="white" />
                  </svg>
                </div>
                <span className="text-xl font-black">
                  <span className="text-cream-900">eco</span>
                  <span className="text-eco-500">leed</span>
                </span>
              </div>
              <p className="text-cream-400 text-sm leading-relaxed mb-6">
                Líderes en calefacción eficiente y energía solar para Chile desde 2011.
              </p>
              {/* Contact quick links */}
              <div className="space-y-2 mb-6">
                <a href="tel:+56223456789" className="flex items-center gap-2 text-cream-500 hover:text-eco-600 text-sm transition-colors">
                  <HiPhone className="w-4 h-4" />
                  +56 2 2345 6789
                </a>
                <a href="mailto:ventas@ecoleed.cl" className="flex items-center gap-2 text-cream-500 hover:text-eco-600 text-sm transition-colors">
                  <HiMail className="w-4 h-4" />
                  ventas@ecoleed.cl
                </a>
              </div>
              {/* Social */}
              <div className="flex gap-2.5">
                {social.map(s => {
                  const Icon = s.icon
                  return (
                    <a
                      key={s.label}
                      href={s.href}
                      aria-label={s.label}
                      className="w-9 h-9 rounded-xl bg-cream-50 border border-cream-200 flex items-center justify-center text-cream-400 hover:text-eco-500 hover:border-eco-200 hover:bg-eco-50 transition-all duration-200 shadow-sm"
                    >
                      <Icon className="w-4 h-4" />
                    </a>
                  )
                })}
              </div>
            </div>

            {/* Links */}
            {Object.entries(links).map(([section, items]) => (
              <div key={section}>
                <div className="text-cream-900 font-bold text-sm mb-5 tracking-wide">{section}</div>
                <ul className="space-y-3">
                  {items.map(item => (
                    <li key={item}>
                      <a href="#" className="text-cream-400 hover:text-eco-600 text-sm transition-colors duration-200 flex items-center gap-1 group">
                        <HiArrowRight className="w-3 h-3 opacity-0 group-hover:opacity-100 -ml-4 group-hover:ml-0 transition-all duration-200" />
                        {item}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Bottom */}
          <div className="pt-8 border-t border-cream-100 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-cream-300 text-xs">
              © {new Date().getFullYear()} Ecoleed S.A. · Todos los derechos reservados · Santiago, Chile.
            </p>
            <div className="flex gap-6">
              {['Privacidad', 'Términos', 'Cookies'].map(l => (
                <a key={l} href="#" className="text-cream-300 hover:text-eco-500 text-xs transition-colors">{l}</a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
