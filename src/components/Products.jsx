import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { HiCheckCircle, HiArrowRight, HiLightningBolt, HiSun, HiCurrencyDollar, HiWifi, HiClock, HiShieldCheck } from 'react-icons/hi'
import { MdOutlineSolarPower, MdOutlineElectricalServices } from 'react-icons/md'

const products = [
  {
    id: 'panel',
    tag: 'Calefacción',
    name: 'Panel Mural de Cristal de Carbono',
    headline: 'Calor instantáneo. Consumo mínimo.',
    desc: 'Tecnología de resistencia de cristal de carbono que convierte el 99% de la energía en calor radiante. Sin ruido, sin polvo, sin aire caliente — solo confort real. Controlable desde tu teléfono.',
    image: 'https://images.unsplash.com/photo-1560185893-a55cbc8c57e8?auto=format&fit=crop&w=900&q=80',
    imageAlt: 'Interior moderno y cálido con calefacción eficiente',
    specs: [
      { icon: HiLightningBolt, label: 'Potencia',       value: '720 W' },
      { icon: HiCurrencyDollar, label: 'Costo operativo', value: 'Desde $86/hora' },
      { icon: HiWifi,           label: 'Conectividad',  value: 'Control WiFi' },
      { icon: HiClock,          label: 'Instalación',   value: '30 minutos' },
    ],
    features: [
      'Control remoto desde app móvil',
      'Termostato programable por semana',
      'Modo portatil disponible',
      'Calor uniforme sin corrientes de aire',
      'Sin emisiones, sin combustión',
      'Compatible con voltaje 220V estándar',
    ],
    accentColor: '#00c062',
    lightBg: '#f0fdf6',
    price: 'Desde $149.990',
    icon: HiLightningBolt,
  },
  {
    id: 'solar',
    tag: 'Energía Solar',
    name: 'Kit Fotovoltaico On-Grid',
    headline: 'Genera tu propia electricidad.',
    desc: 'Sistemas solares de autoconsumo conectados a la red eléctrica. Genera energía durante el día, consume de la red cuando la necesites e inyecta tus excedentes para ahorrar aún más en tu factura.',
    image: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=900&q=80',
    imageAlt: 'Paneles solares fotovoltaicos instalados en techo',
    specs: [
      { icon: MdOutlineSolarPower, label: 'Sistema',       value: 'On-Grid' },
      { icon: HiCurrencyDollar,    label: 'Ahorro factura', value: 'Hasta 80%' },
      { icon: HiShieldCheck,       label: 'Retorno',       value: 'Menos de 5 años' },
      { icon: HiClock,             label: 'Instalación',   value: 'Certificada' },
    ],
    features: [
      'Inyección de excedentes a la red',
      'Monitoreo en tiempo real vía app',
      'Paneles de alta eficiencia monocristalinos',
      'Inversor de calidad con garantía',
      'Tramitación de permisos incluida',
      'Financiamiento disponible',
    ],
    accentColor: '#d97706',
    lightBg: '#fffbeb',
    price: 'Desde $890.000',
    icon: HiSun,
  },
  {
    id: 'piso',
    tag: 'Piso Radiante',
    name: 'Sistema de Piso Radiante Eléctrico',
    headline: 'Calor desde el suelo. Silencio total.',
    desc: 'Mallas calefactoras de bajo perfil instaladas bajo cualquier tipo de piso. El calor asciende de manera natural y uniforme, creando la temperatura más confortable posible sin equipos visibles.',
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=900&q=80',
    imageAlt: 'Interior moderno con piso de madera y calefacción radiante',
    specs: [
      { icon: MdOutlineElectricalServices, label: 'Consumo',      value: '160 W/m²' },
      { icon: HiLightningBolt,              label: 'Espesor',      value: '< 3 mm' },
      { icon: HiShieldCheck,                label: 'Garantía malla', value: '10 años' },
      { icon: HiClock,                      label: 'Calentado',    value: 'En 20 min' },
    ],
    features: [
      'Compatible con porcelanato, madera y alfombra',
      'Termostato digital táctil incluido',
      'Sin mantenimiento posterior',
      'Distribución de calor 100% uniforme',
      'Programación horaria y por zona',
      'Certificación eléctrica incluida',
    ],
    accentColor: '#2563eb',
    lightBg: '#eff6ff',
    price: 'Desde $89.990/m²',
    icon: HiLightningBolt,
  },
]

export default function Products() {
  const [active, setActive] = useState('panel')
  const current = products.find(p => p.id === active)

  return (
    <section id="productos" className="py-28 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65 }}
          className="max-w-2xl mb-14"
        >
          <span className="inline-block text-eco-600 text-sm font-semibold tracking-widest uppercase mb-4">
            Nuestros productos
          </span>
          <h2 className="text-4xl md:text-5xl font-black text-cream-900 leading-tight mb-4">
            Tres formas de usar
            <br />
            <span className="text-gradient">menos energía</span>
          </h2>
          <p className="text-cream-500 text-lg">
            Cada producto es independiente, pero combinados generan un ecosistema energético completo para tu hogar o empresa.
          </p>
        </motion.div>

        {/* Tab selector */}
        <div className="flex gap-2 mb-12 flex-wrap">
          {products.map(p => {
            const Icon = p.icon
            const isActive = p.id === active
            return (
              <button
                key={p.id}
                onClick={() => setActive(p.id)}
                className={`relative flex items-center gap-2.5 px-5 py-3 rounded-2xl text-sm font-semibold transition-all duration-300 ${
                  isActive
                    ? 'text-white shadow-md'
                    : 'text-cream-600 bg-cream-50 border border-cream-200 hover:border-cream-300 hover:text-cream-900'
                }`}
                style={isActive ? { background: p.accentColor } : {}}
              >
                <Icon className="w-4 h-4" />
                {p.tag}
              </button>
            )
          })}
        </div>

        {/* Product detail */}
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center"
          >
            {/* Image */}
            <div className="relative">
              <div className="relative overflow-hidden rounded-3xl aspect-[4/3] bg-cream-100 shadow-lg">
                <img
                  src={current.image}
                  alt={current.imageAlt}
                  className="w-full h-full object-cover"
                />
                {/* Tag pill on image */}
                <div
                  className="absolute top-5 left-5 px-4 py-1.5 rounded-full text-white text-xs font-bold shadow"
                  style={{ background: current.accentColor }}
                >
                  {current.tag}
                </div>
              </div>

              {/* Specs row */}
              <div
                className="mt-4 grid grid-cols-2 gap-3"
                style={{ '--accent': current.accentColor }}
              >
                {current.specs.map((spec, i) => {
                  const Icon = spec.icon
                  return (
                    <div
                      key={i}
                      className="flex items-center gap-3 bg-cream-50 border border-cream-200 rounded-2xl px-4 py-3"
                    >
                      <div
                        className="w-8 h-8 rounded-xl flex items-center justify-center shrink-0"
                        style={{ background: `${current.accentColor}15`, color: current.accentColor }}
                      >
                        <Icon className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="text-cream-400 text-xs">{spec.label}</div>
                        <div className="text-cream-900 font-bold text-sm">{spec.value}</div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>

            {/* Text */}
            <div>
              <div
                className="inline-block text-xs font-bold px-3 py-1 rounded-full mb-4"
                style={{ background: current.lightBg, color: current.accentColor }}
              >
                {current.tag}
              </div>

              <h3 className="text-3xl md:text-4xl font-black text-cream-900 mb-2 leading-tight">
                {current.name}
              </h3>
              <p
                className="text-xl font-semibold mb-5"
                style={{ color: current.accentColor }}
              >
                {current.headline}
              </p>
              <p className="text-cream-500 text-base leading-relaxed mb-8">
                {current.desc}
              </p>

              {/* Features */}
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-8">
                {current.features.map((f, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-sm text-cream-700">
                    <HiCheckCircle
                      className="w-4 h-4 mt-0.5 shrink-0"
                      style={{ color: current.accentColor }}
                    />
                    {f}
                  </li>
                ))}
              </ul>

              {/* CTA row */}
              <div className="flex items-center gap-4 flex-wrap">
                <a
                  href="#contacto"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-2xl text-white font-semibold text-sm shadow-md transition-all duration-300 hover:opacity-90 hover:-translate-y-0.5 hover:shadow-lg"
                  style={{ background: current.accentColor }}
                >
                  Cotizar ahora
                  <HiArrowRight className="w-4 h-4" />
                </a>
                <div>
                  <div className="text-cream-400 text-xs">Precio referencial</div>
                  <div className="text-cream-900 font-black text-lg">{current.price}</div>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Mini cards — the other two products */}
        <div className="mt-16 grid sm:grid-cols-3 gap-4 pt-10 border-t border-cream-100">
          {products.map(p => {
            const Icon = p.icon
            const isActive = p.id === active
            return (
              <button
                key={p.id}
                onClick={() => setActive(p.id)}
                className={`text-left p-5 rounded-2xl border transition-all duration-300 group ${
                  isActive
                    ? 'border-opacity-40 shadow-sm'
                    : 'border-cream-200 bg-cream-50 hover:border-cream-300 hover:bg-white hover:shadow-sm'
                }`}
                style={isActive ? { borderColor: p.accentColor, background: p.lightBg } : {}}
              >
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center mb-3"
                  style={{ background: `${p.accentColor}15`, color: p.accentColor }}
                >
                  <Icon className="w-5 h-5" />
                </div>
                <div className="text-cream-900 font-bold text-sm mb-1">{p.tag}</div>
                <div className="text-cream-400 text-xs">{p.name}</div>
              </button>
            )
          })}
        </div>
      </div>
    </section>
  )
}
