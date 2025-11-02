import { useState } from "react";
import { mm1 } from "../utils/formulas";
import { Loader2 } from "lucide-react";
import { motion } from "framer-motion";

export default function MM1() {
  const [lambda, setLambda] = useState("");
  const [mu, setMu] = useState("");
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleCalculate = async () => {
    setError("");
    setResult(null);

    if (!lambda || !mu) {
      setError("Por favor, completa todos los campos requeridos.");
      return;
    }
    if (isNaN(lambda) || isNaN(mu)) {
      setError("Solo se permiten valores numéricos.");
      return;
    }
    if (parseFloat(lambda) <= 0 || parseFloat(mu) <= 0) {
      setError("Los valores deben ser mayores que cero.");
      return;
    }
    if (parseFloat(lambda) >= parseFloat(mu)) {
      setError("El sistema es inestable (λ ≥ μ). Ajusta los valores.");
      return;
    }

    setLoading(true);
    await new Promise((r) => setTimeout(r, 1000));

    const calc = mm1(parseFloat(lambda), parseFloat(mu));
    setResult(calc);
    setLoading(false);
  };

  return (
    <motion.div
      className="max-w-3xl mx-auto bg-[#F8F9FB] rounded-2xl shadow-md p-8 mt-20 mb-10"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      {/* Encabezado */}
      <motion.div
        className="text-center space-y-4 mb-8"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <h2 className="text-3xl sm:text-4xl font-bold text-[#6145ED] tracking-tight">
          Modelo M/M/1
        </h2>
        <p className="text-gray-700 text-sm sm:text-base leading-relaxed max-w-3xl mx-auto">
          Analiza un sistema con <b>una sola línea y un único servidor</b>.
          Permite conocer la utilización del servicio, los tiempos de espera y la eficiencia del proceso.
          Ideal para escenarios como una caja, recepción o ventanilla única.
        </p>
      </motion.div>

      {/* Inputs */}
      <motion.div
        className="grid sm:grid-cols-2 gap-6 mb-6"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <div className="flex flex-col">
          <label className="font-semibold text-[#6145ED] text-sm sm:text-base">
            λ — Tasa de llegada
          </label>
          <p className="text-xs text-gray-500 mb-2">
            Promedio de clientes que llegan al sistema por unidad de tiempo.
            Ejemplo: si llegan 5 clientes por minuto, λ = 5.
          </p>
          <input
            type="number"
            value={lambda}
            onChange={(e) => setLambda(e.target.value)}
            className="border border-gray-300 rounded-lg p-3 text-sm focus:ring-2 focus:ring-[#00F9A6] outline-none transition"
            placeholder="Ejemplo: 4.5"
          />
        </div>

        <div className="flex flex-col">
          <label className="font-semibold text-[#6145ED] text-sm sm:text-base">
            μ — Tasa de servicio
          </label>
          <p className="text-xs text-gray-500 mb-2">
            Promedio de clientes que el sistema puede atender por unidad de tiempo.
            Debe ser mayor que λ para garantizar estabilidad.
          </p>
          <input
            type="number"
            value={mu}
            onChange={(e) => setMu(e.target.value)}
            className="border border-gray-300 rounded-lg p-3 text-sm focus:ring-2 focus:ring-[#00F9A6] outline-none transition"
            placeholder="Ejemplo: 6"
          />
        </div>
      </motion.div>

      {/* Botón */}
      <motion.button
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.98 }}
        onClick={handleCalculate}
        disabled={loading}
        className="bg-[#6145ED] hover:bg-[#5538db] text-white font-semibold py-3 px-6 rounded-lg transition flex items-center justify-center gap-2 w-full text-sm sm:text-base"
      >
        {loading ? (
          <>
            <Loader2 className="animate-spin w-5 h-5" /> Calculando...
          </>
        ) : (
          "Calcular métricas"
        )}
      </motion.button>

      {/* Error */}
      {error && (
        <motion.p
          className="text-red-600 font-semibold mt-4 text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          {error}
        </motion.p>
      )}

      {/* Resultados */}
      {result && !error && (
        <motion.div
          className="mt-8 bg-gray-100 rounded-xl p-6 border border-gray-200"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <h3 className="font-bold text-lg mb-4 text-[#6145ED] text-center">
            Resultados del sistema
          </h3>

          <ul className="space-y-3 text-sm sm:text-base text-gray-700">
            <li>
              <b>ρ (Utilización):</b> Tiempo promedio que el servidor está ocupado —{" "}
              <b>{(result.rho * 100).toFixed(2)}%</b>
            </li>
            <li>
              <b>L (Clientes en el sistema):</b> Promedio total de clientes (en cola + en servicio) —{" "}
              <b>{result.L.toFixed(3)}</b>
            </li>
            <li>
              <b>Lq (Clientes en cola):</b> Promedio de clientes esperando ser atendidos —{" "}
              <b>{result.Lq.toFixed(3)}</b>
            </li>
            <li>
              <b>W (Tiempo total en el sistema):</b> Tiempo promedio desde que llega hasta que se va —{" "}
              <b>{(result.W * 60).toFixed(2)} min</b>
            </li>
            <li>
              <b>Wq (Tiempo en cola):</b> Tiempo promedio de espera antes de ser atendido —{" "}
              <b>{(result.Wq * 60).toFixed(2)} min</b>
            </li>
          </ul>
        </motion.div>
      )}
    </motion.div>
  );
}
