import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import {
  HiClipboardList,
  HiPresentationChartBar,
  HiAdjustments,
  HiTrendingUp,
} from 'react-icons/hi'

const steps = [
  {
    icon: HiClipboardList,
    title: 'Diagnóstico energético',
    desc: 'Evaluamos tus m², zonas térmicas y consumo real. Sin costo, sin compromiso.',
    detail: 'Visita técnica gratuita',
  },
  {
    icon: HiPresentationChartBar,
    title: 'Propuesta a medida',
    desc: 'Simulamos tu ahorro real y te entregamos un presupuesto detallado con opciones.',
    detail: 'En menos de 48 horas',
  },
  {
    icon: HiAdjustments,
    title: 'Instalación limpia',
    desc: 'Técnicos certificados instalan todo en pocas horas. Sin obra, sin polvo.',
    detail: 'Desde 30 min por equipo',
  },
  {
    icon: HiTrendingUp,
    title: 'Ahorro desde el día 1',
    desc: 'Ve la diferencia en tu próxima factura y monitorea tu consumo en tiempo real.',
    detail: 'App de monitoreo incluida',
  },
]

export default function HowItWorks() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 })

  return (
    <section id="como-funciona" className="relative py-28 bg-cream-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header — left-aligned for variety */}
        <div className="grid lg:grid-cols-2 gap-10 items-end mb-20">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65 }}
          >
            <span className="inline-block text-eco-600 text-sm font-semibold tracking-widest uppercase mb-4">
              Proceso
            </span>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-cream-900 leading-tight">
              Simple como
              <br />
              <span className="text-gradient">debe ser.</span>
            </h2>
          </motion.div>
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65, delay: 0.15 }}
            className="text-cream-500 text-lg leading-relaxed pb-1"
          >
            De la primera consulta al ahorro real en tu bolsillo, en cuatro pasos que no te complican la vida.
          </motion.p>
        </div>

        {/* Steps grid */}
        <div ref={ref} className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {steps.map((step, i) => {
            const Icon = step.icon
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 36 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.65, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
                className="relative bg-white rounded-3xl p-7 border border-cream-200 shadow-sm card-hover group overflow-hidden"
              >
                {/* Large background number */}
                <div
                  className="absolute -right-2 -top-3 text-[100px] font-black leading-none select-none pointer-events-none transition-all duration-500 group-hover:opacity-10"
                  style={{ color: 'rgba(0,192,98,0.06)' }}
                >
                  {String(i + 1).padStart(2, '0')}
                </div>

                {/* Step number pill */}
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-8 h-8 rounded-full bg-eco-500 flex items-center justify-center shrink-0 shadow-sm">
                    <span className="text-white text-xs font-black">{i + 1}</span>
                  </div>
                  <div className="h-px flex-1 bg-cream-200" />
                </div>

                {/* Icon */}
                <div className="w-12 h-12 rounded-2xl bg-cream-50 border border-cream-200 flex items-center justify-center mb-5 group-hover:bg-eco-50 group-hover:border-eco-200 transition-all duration-300">
                  <Icon className="w-6 h-6 text-cream-400 group-hover:text-eco-500 transition-colors duration-300" />
                </div>

                <h3 className="text-cream-900 font-bold text-lg mb-2 leading-tight">{step.title}</h3>
                <p className="text-cream-500 text-sm leading-relaxed mb-5">{step.desc}</p>

                {/* Detail badge */}
                <div className="inline-flex items-center gap-1.5 bg-eco-50 border border-eco-200 rounded-full px-3 py-1">
                  <div className="w-1.5 h-1.5 rounded-full bg-eco-500" />
                  <span className="text-eco-700 text-xs font-semibold">{step.detail}</span>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
