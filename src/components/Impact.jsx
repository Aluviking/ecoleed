import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { HiCheckCircle, HiArrowRight } from 'react-icons/hi'
import { MdCo2, MdElectricalServices } from 'react-icons/md'
import { HiSun } from 'react-icons/hi'

const metrics = [
  { icon: MdCo2,              label: 'CO₂ evitado/año',   value: '4.2 ton',  sub: 'por instalación promedio' },
  { icon: HiSun,              label: 'kWh generados',     value: '8,760',    sub: 'sistema fotovoltaico típico' },
  { icon: MdElectricalServices, label: 'Ahorro mensual',  value: '$40.000',  sub: 'en calefacción eléctrica' },
]

const points = [
  'Operación 100% libre de emisiones directas',
  'Compatible con energías renovables',
  'Sin combustión, sin gases, sin riesgo',
  'Certificación energética en cada proyecto',
]

export default function Impact() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 })

  return (
    <section id="impacto" className="relative py-28 bg-white overflow-hidden">
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-cream-200 to-transparent" />

      <div className="max-w-7xl mx-auto px-6">
        <div ref={ref} className="grid lg:grid-cols-2 gap-12 xl:gap-20 items-center">

          {/* ── LEFT: image with overlaid metrics ── */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            {/* Main image */}
            <div className="relative rounded-3xl overflow-hidden shadow-xl aspect-[4/3]">
              <img
                src="https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=900&q=80"
                alt="Energía solar y sostenibilidad"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-cream-900/60 via-transparent to-transparent" />

              {/* Overlay label */}
              <div className="absolute top-5 left-5">
                <div className="inline-flex items-center gap-2 bg-eco-500 text-white text-xs font-bold px-3 py-1.5 rounded-full shadow">
                  <div className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                  Impacto medible
                </div>
              </div>
            </div>

            {/* Metrics row below image */}
            <div className="grid grid-cols-3 gap-3 mt-4">
              {metrics.map((m, i) => {
                const Icon = m.icon
                return (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: 0.3 + i * 0.12, duration: 0.55 }}
                    className="bg-cream-50 border border-cream-200 rounded-2xl p-4 text-center"
                  >
                    <Icon className="w-5 h-5 text-eco-500 mx-auto mb-2" />
                    <div className="text-cream-900 font-black text-lg leading-none mb-1">{m.value}</div>
                    <div className="text-eco-600 text-[10px] font-semibold uppercase tracking-wider">{m.label}</div>
                    <div className="text-cream-400 text-[10px] mt-0.5 leading-tight hidden sm:block">{m.sub}</div>
                  </motion.div>
                )
              })}
            </div>
          </motion.div>

          {/* ── RIGHT: content ── */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.75, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="inline-block text-eco-600 text-sm font-semibold tracking-widest uppercase mb-4">
              Sostenibilidad
            </span>
            <h2 className="text-4xl md:text-5xl font-black text-cream-900 leading-tight mb-5">
              Ahorro real.
              <br />
              <span className="text-gradient">Planeta real.</span>
            </h2>
            <p className="text-cream-500 text-lg leading-relaxed mb-8">
              Cada instalación Ecoleed representa cifras concretas de reducción de CO₂ y ahorro económico.
              No es un compromiso ambiental en papel — es tecnología que lo demuestra en tu factura y en el medioambiente.
            </p>

            {/* Point list */}
            <ul className="space-y-3 mb-10">
              {points.map((p, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: 20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.4 + i * 0.1, duration: 0.5 }}
                  className="flex items-start gap-3 text-cream-700 text-sm"
                >
                  <HiCheckCircle className="w-5 h-5 text-eco-500 shrink-0 mt-0.5" />
                  {p}
                </motion.li>
              ))}
            </ul>

            {/* Progress bars */}
            <div className="space-y-4">
              {[
                { label: 'Reducción consumo eléctrico', value: 70 },
                { label: 'Satisfacción del cliente',    value: 96 },
                { label: 'Proyectos en tiempo y forma', value: 98 },
              ].map((bar, i) => (
                <div key={i}>
                  <div className="flex justify-between text-sm mb-1.5">
                    <span className="text-cream-700 font-medium">{bar.label}</span>
                    <span className="text-eco-600 font-bold">{bar.value}%</span>
                  </div>
                  <div className="h-1.5 bg-cream-200 rounded-full overflow-hidden">
                    <motion.div
                      className="h-full rounded-full"
                      style={{ background: 'linear-gradient(90deg, #00c062, #00a0aa)' }}
                      initial={{ width: 0 }}
                      animate={inView ? { width: `${bar.value}%` } : {}}
                      transition={{ duration: 1.1, delay: 0.6 + i * 0.18, ease: [0.22, 1, 0.36, 1] }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <a href="#contacto" className="inline-flex items-center gap-2 mt-8 text-eco-600 font-semibold text-sm hover:text-eco-700 transition-colors group">
              Ver propuesta para mi empresa
              <HiArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
