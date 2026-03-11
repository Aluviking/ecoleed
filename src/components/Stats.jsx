import { useInView } from 'react-intersection-observer'
import { motion } from 'framer-motion'
import CountUp from 'react-countup'
import { HiLightningBolt, HiCalendar, HiUserGroup, HiShieldCheck } from 'react-icons/hi'

const stats = [
  {
    icon: HiLightningBolt,
    value: 70, suffix: '%',
    label: 'Ahorro energético',
    desc: 'frente a calefacción a gas',
    accent: '#00c062',
  },
  {
    icon: HiCalendar,
    value: 13, suffix: '+',
    label: 'Años en el mercado',
    desc: 'trayectoria en Chile',
    accent: '#d97706',
  },
  {
    icon: HiUserGroup,
    value: 500, suffix: '+',
    label: 'Clientes activos',
    desc: 'empresas e instituciones',
    accent: '#2563eb',
  },
  {
    icon: HiShieldCheck,
    value: 2, suffix: ' años',
    label: 'Garantía oficial',
    desc: 'en todos los productos',
    accent: '#00c062',
  },
]

export default function Stats() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.15 })

  return (
    /* ── Dark contrast band ── */
    <section className="relative bg-cream-900 py-20 overflow-hidden">
      {/* Subtle green glow top-left */}
      <div
        className="absolute top-0 left-0 w-96 h-96 rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(0,192,98,0.08) 0%, transparent 70%)' }}
      />
      {/* Subtle glow bottom-right */}
      <div
        className="absolute bottom-0 right-0 w-80 h-80 rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(0,192,98,0.06) 0%, transparent 70%)' }}
      />
      {/* Dot grid */}
      <div
        className="absolute inset-0 pointer-events-none opacity-30"
        style={{
          backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.06) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Eyebrow */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-eco-400 text-sm font-semibold tracking-widest uppercase text-center mb-12"
        >
          Resultados reales
        </motion.p>

        <motion.div
          ref={ref}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.12 } } }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6"
        >
          {stats.map((s, i) => {
            const Icon = s.icon
            return (
              <motion.div
                key={i}
                variants={{
                  hidden:  { opacity: 0, y: 32 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] } },
                }}
                className="relative rounded-2xl p-6 md:p-8 overflow-hidden group"
                style={{
                  background: 'rgba(255,255,255,0.05)',
                  border: '1px solid rgba(255,255,255,0.08)',
                }}
              >
                {/* Hover accent glow */}
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl pointer-events-none"
                  style={{ background: `radial-gradient(circle at 30% 30%, ${s.accent}18 0%, transparent 70%)` }}
                />

                {/* Icon */}
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center mb-5"
                  style={{ background: `${s.accent}20`, color: s.accent }}
                >
                  <Icon className="w-5 h-5" />
                </div>

                {/* Number */}
                <div
                  className="text-4xl md:text-5xl font-black leading-none mb-2"
                  style={{ color: s.accent }}
                >
                  {inView ? (
                    <CountUp start={0} end={s.value} duration={2.2} delay={i * 0.18} suffix={s.suffix} />
                  ) : (
                    <span>0{s.suffix}</span>
                  )}
                </div>

                <div className="text-white font-semibold text-sm mb-0.5">{s.label}</div>
                <div className="text-white/40 text-xs">{s.desc}</div>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
