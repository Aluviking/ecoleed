import { motion } from 'framer-motion'
import {
  HiAcademicCap,
  HiOfficeBuilding,
  HiShoppingBag,
  HiHeart,
  HiHome,
} from 'react-icons/hi'
import { MdOutlineEngineering, MdOutlineLocalHotel } from 'react-icons/md'

const sectors = [
  { name: 'Minería',    icon: MdOutlineEngineering, clients: 'Codelco, Antofagasta Minerals, Teck' },
  { name: 'Educación',  icon: HiAcademicCap,        clients: 'Universidad de Chile, INACAP, Duoc UC' },
  { name: 'Salud',      icon: HiHeart,              clients: 'Clínicas, consultorios, centros médicos' },
  { name: 'Gobierno',   icon: HiOfficeBuilding,     clients: 'Municipalidades, servicios públicos' },
  { name: 'Retail',     icon: HiShoppingBag,        clients: 'Tiendas, centros comerciales, bodegas' },
  { name: 'Hotelería',  icon: MdOutlineLocalHotel,  clients: 'Hoteles, cabañas, resorts' },
]

const testimonials = [
  {
    quote: 'Instalamos paneles Ecoleed en toda la planta administrativa. La reducción en la factura fue inmediata: 65% menos el primer mes.',
    author: 'Gerente de Operaciones',
    company: 'Empresa minera, Antofagasta',
    avatar: 'GO',
    sector: 'Minería',
  },
  {
    quote: 'El sistema de piso radiante en nuestras salas de clases transformó el ambiente de aprendizaje. Sin ruido, sin corrientes de aire.',
    author: 'Director Académico',
    company: 'Instituto educacional, Santiago',
    avatar: 'DA',
    sector: 'Educación',
  },
  {
    quote: 'El kit fotovoltaico nos permite autogenerar el 80% de nuestra energía. El ROI fue en 4 años, exactamente como proyectaron.',
    author: 'Administradora',
    company: 'Hotel boutique, Puerto Varas',
    avatar: 'AB',
    sector: 'Hotelería',
  },
]

export default function Clients() {
  return (
    <section className="relative py-28 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65 }}
          className="text-center mb-16"
        >
          <span className="inline-block text-eco-600 text-sm font-semibold tracking-widest uppercase mb-4">
            Confianza comprobada
          </span>
          <h2 className="text-4xl md:text-5xl font-black text-cream-900 leading-tight">
            Presentes en los sectores
            <br />
            <span className="text-gradient">más exigentes de Chile</span>
          </h2>
        </motion.div>

        {/* Sector grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 mb-20">
          {sectors.map((sector, i) => {
            const Icon = sector.icon
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07, duration: 0.5 }}
                className="bg-cream-50 border border-cream-200 rounded-2xl p-5 text-center card-hover group cursor-default"
              >
                <div className="w-10 h-10 rounded-xl bg-white border border-cream-200 flex items-center justify-center mx-auto mb-3 shadow-sm group-hover:border-eco-300 group-hover:bg-eco-50 transition-all duration-300">
                  <Icon className="w-5 h-5 text-cream-400 group-hover:text-eco-500 transition-colors duration-300" />
                </div>
                <div className="text-cream-800 font-semibold text-sm mb-1">{sector.name}</div>
                <div className="text-cream-400 text-xs leading-tight hidden md:block">{sector.clients}</div>
              </motion.div>
            )
          })}
        </div>

        {/* Testimonials */}
        <div className="grid md:grid-cols-3 gap-5">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.13, duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="bg-cream-50 border border-cream-200 rounded-3xl p-7 card-hover flex flex-col"
            >
              {/* Stars */}
              <div className="flex gap-1 mb-5">
                {Array(5).fill(0).map((_, si) => (
                  <svg key={si} className="w-4 h-4 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>

              <p className="text-cream-600 text-sm leading-relaxed flex-1 mb-6">"{t.quote}"</p>

              <div className="flex items-center gap-3 pt-4 border-t border-cream-200">
                <div className="w-10 h-10 rounded-full bg-eco-100 border border-eco-200 flex items-center justify-center shrink-0">
                  <span className="text-eco-700 text-xs font-bold">{t.avatar}</span>
                </div>
                <div>
                  <div className="text-cream-900 font-semibold text-sm">{t.author}</div>
                  <div className="text-cream-400 text-xs">{t.company}</div>
                </div>
                <div className="ml-auto">
                  <span className="text-xs bg-eco-50 text-eco-600 border border-eco-200 px-2 py-0.5 rounded-full font-medium">
                    {t.sector}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
