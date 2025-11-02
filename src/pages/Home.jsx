import { Link } from "react-router-dom";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#F8F9FB] flex flex-col justify-center px-6 py-16">
      {/* Encabezado */}
      <motion.div
        className="text-center space-y-4 max-w-4xl mx-auto"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="text-3xl sm:text-4xl font-bold text-[#6145ED] tracking-tight">
          Calculadoras de modelos de colas
        </h2>
        <p className="text-gray-700 text-sm sm:text-base leading-relaxed px-2 sm:px-0">
          Descubre cómo funcionan los sistemas de atención con una o varias líneas de servicio.
          Calcula tiempos de espera, utilización y eficiencia de forma intuitiva y visual.
        </p>
      </motion.div>

      {/* Cards de navegación */}
      <motion.div
        className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-12 max-w-4xl mx-auto"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.6 }}
      >
        {[
          {
            title: "M/M/1 — Un solo servidor",
            desc: "Analiza sistemas con una única fila y un solo punto de atención. Ideal para recepción, caja o servicio individual.",
            link: "/mm1",
          },
          {
            title: "M/M/S — Múltiples servidores",
            desc: "Evalúa procesos con varias personas o máquinas atendiendo simultáneamente. Perfecto para call centers o ventanillas múltiples.",
            link: "/mms",
          },
          {
            title: "Guía y conceptos",
            desc: "Aprende el significado de cada variable, interpreta los resultados y entiende cuándo aplicar cada modelo.",
            link: "/about",
          },
        ].map((card, i) => (
          <motion.div
            key={card.title}
            whileHover={{ scale: 1.03 }}
            transition={{ type: "spring", stiffness: 200 }}
          >
            <Link
              to={card.link}
              className="group bg-white rounded-2xl border border-transparent hover:border-[#00F9A6] shadow-sm hover:shadow-lg transition p-6 flex flex-col justify-between h-full"
            >
              <div>
                <h3 className="text-lg font-bold text-[#6145ED] group-hover:text-[#4a33c8] transition-colors">
                  {card.title}
                </h3>
                <p className="text-sm text-gray-600 mt-2">{card.desc}</p>
              </div>
              <div className="mt-4 flex items-center gap-2 text-[#6145ED] font-semibold text-sm">
                Abrir
                <span
                  aria-hidden="true"
                  className="group-hover:translate-x-1 transition-transform"
                >
                  →
                </span>
              </div>
            </Link>
          </motion.div>
        ))}
      </motion.div>

      {/* Guía rápida */}
      <motion.div
        className="w-4xl mx-auto mt-12 bg-white rounded-2xl p-6 shadow-sm border border-[#EEF0F4]"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <h4 className="text-lg sm:text-xl font-semibold text-[#6145ED] mb-4 text-center">
          ¿Cuál modelo te conviene usar?
        </h4>

        <div className="grid md:grid-cols-3 gap-4">
          {[
            {
              title: "Un solo punto de atención",
              example: "Ej: una persona en ventanilla",
              link: "/mm1",
              label: "Usa M/M/1",
            },
            {
              title: "Varios puestos atendiendo",
              example: "Ej: tres asesores atendiendo WhatsApp",
              link: "/mms",
              label: "Usa M/M/S",
            },
            {
              title: "Solo quieres aprender",
              example: "Ej: entender estabilidad y tiempos",
              link: "/about",
              label: "Ver explicación",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="bg-[#F8F9FB] rounded-xl p-5 text-center hover:bg-[#F1F2F6] transition"
            >
              <p className="text-sm font-medium text-gray-800 mb-1">
                {item.title}
              </p>
              <p className="text-xs text-gray-500 mb-2">{item.example}</p>
              <Link
                to={item.link}
                className="text-xs font-semibold text-[#6145ED] hover:text-[#00F9A6] transition"
              >
                {item.label} →
              </Link>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Footer */}
      <footer className="mt-12 text-center text-xs text-gray-400">
        © {new Date().getFullYear()} Calculadora de colas — Proyecto académico
      </footer>
    </div>
  );
}
