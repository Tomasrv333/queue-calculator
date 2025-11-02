import { motion } from "framer-motion";

export default function About() {
  return (
    <motion.div
      className="min-h-screen bg-[#F8F9FB] px-4 sm:px-6 py-10 sm:py-16"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      {/* Título principal */}
      <motion.div
        className="max-w-4xl mx-auto text-center space-y-4 sm:space-y-6"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <h1 className="text-2xl sm:text-4xl font-bold text-[#6145ED]">
          Acerca de la aplicación
        </h1>
        <p className="text-gray-700 leading-relaxed text-sm sm:text-base max-w-4xl mx-auto">
          Esta herramienta fue creada para <b>facilitar la comprensión</b> de la{" "}
          <b>Teoría de Colas</b>, una rama de la investigación de operaciones que
          analiza los sistemas de atención y servicio.  
          Permite calcular métricas clave sin necesidad de fórmulas complejas.
        </p>
      </motion.div>

      {/* Bloque explicativo */}
      <motion.div
        className="mt-8 sm:mt-12 max-w-4xl mx-auto bg-white rounded-xl sm:rounded-2xl shadow-sm p-5 sm:p-8 border border-gray-100"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="text-xl sm:text-2xl font-semibold text-[#6145ED] mb-3 sm:mb-4 text-center">
          ¿Qué puedes hacer con esta herramienta?
        </h2>
        <ul className="text-gray-700 list-disc list-inside space-y-1 sm:space-y-2 text-sm sm:text-base">
          <li>
            Analizar el <b>rendimiento de sistemas</b> con una o múltiples líneas de atención.
          </li>
          <li>
            Calcular <b>tiempos promedio</b>, <b>utilización</b> y <b>número de clientes</b> en espera o servicio.
          </li>
          <li>
            Identificar si un sistema es <b>eficiente o sobrecargado</b> según sus parámetros.
          </li>
          <li>
            Aplicar los modelos a contextos reales: bancos, call centers, atención al cliente, o producción.
          </li>
        </ul>
      </motion.div>

      {/* Tabla de símbolos */}
      <motion.div
        className="mt-8 sm:mt-12 max-w-4xl mx-auto bg-white rounded-xl sm:rounded-2xl shadow-sm p-5 sm:p-8 border border-gray-100"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.2, duration: 0.6 }}
      >
        <h2 className="text-xl sm:text-2xl font-semibold text-[#6145ED] mb-4 sm:mb-6 text-center">
          Símbolos y métricas principales
        </h2>
        <div className="overflow-x-auto">
          <table className="min-w-full border border-gray-200 rounded-lg text-xs sm:text-sm">
            <thead className="bg-[#6145ED] text-white uppercase">
              <tr>
                <th className="py-2 sm:py-3 px-3 sm:px-4 text-left rounded-tl-lg">Símbolo</th>
                <th className="py-2 sm:py-3 px-3 sm:px-4 text-left">Significado</th>
                <th className="py-2 sm:py-3 px-3 sm:px-4 text-left rounded-tr-lg">Interpretación</th>
              </tr>
            </thead>
            <tbody className="text-gray-700 divide-y divide-gray-200">
              <tr>
                <td className="py-2 px-3 font-semibold text-[#6145ED]">λ</td>
                <td className="py-2 px-3">Tasa de llegada</td>
                <td className="py-2 px-3">
                  Promedio de clientes que llegan por unidad de tiempo.
                </td>
              </tr>
              <tr>
                <td className="py-2 px-3 font-semibold text-[#6145ED]">μ</td>
                <td className="py-2 px-3">Tasa de servicio</td>
                <td className="py-2 px-3">
                  Promedio de clientes atendidos por cada servidor.
                </td>
              </tr>
              <tr>
                <td className="py-2 px-3 font-semibold text-[#6145ED]">ρ</td>
                <td className="py-2 px-3">Utilización</td>
                <td className="py-2 px-3">
                  Porcentaje promedio de tiempo en que el sistema está ocupado.
                </td>
              </tr>
              <tr>
                <td className="py-2 px-3 font-semibold text-[#6145ED]">L / Lq</td>
                <td className="py-2 px-3">Clientes promedio</td>
                <td className="py-2 px-3">
                  L: en todo el sistema. Lq: solo en la cola.
                </td>
              </tr>
              <tr>
                <td className="py-2 px-3 font-semibold text-[#6145ED]">W / Wq</td>
                <td className="py-2 px-3">Tiempos promedio</td>
                <td className="py-2 px-3">
                  W: tiempo total. Wq: tiempo de espera.
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </motion.div>

      {/* Tecnologías y créditos */}
      <motion.div
        className="mt-8 sm:mt-12 max-w-4xl mx-auto bg-linear-to-r from-[#6145ED]/10 to-[#00F9A6]/10 rounded-xl sm:rounded-2xl shadow-sm p-5 sm:p-8 border border-[#E6E8EF] text-center"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.3, duration: 0.7 }}
      >
        <h2 className="text-xl sm:text-2xl font-semibold text-[#6145ED] mb-3 sm:mb-4">
          Construida con tecnología moderna
        </h2>
        <p className="text-gray-700 text-sm sm:text-base max-w-xl mx-auto leading-relaxed">
          Desarrollada con <b>React</b> y <b>Tailwind CSS</b>, esta aplicación une precisión matemática
          con una experiencia intuitiva y visual.  
          Los modelos <b>M/M/1</b> y <b>M/M/S</b> se implementan con fórmulas estándar de la teoría de colas.
        </p>
        <p className="text-xs sm:text-sm text-gray-500 mt-4 sm:mt-6">
          💡 Proyecto educativo — Calculadora de colas.
        </p>
      </motion.div>

      {/* Footer */}
      <footer className="text-center text-xs text-gray-400 mt-8 sm:mt-10">
        © {new Date().getFullYear()} Calculadora de colas — Plataforma educativa
      </footer>
    </motion.div>
  );
}
