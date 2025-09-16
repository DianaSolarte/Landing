import React from "react";
import { MaxWidthWrapper } from "../utils/MaxWidthWrapper";
import { SplashButton } from "../buttons/SplashButton";
import { FiArrowRight } from "react-icons/fi";
import { GhostButton } from "../buttons/GhostButton";
import { motion } from "framer-motion";
import { useRouter } from "next/router";


export const CTA = () => {
  const router = useRouter();
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-white via-amber-50/40 to-green-50/30 py-24">
      {/* Fondo orgánico minimalista */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-24 left-16 w-64 h-64 bg-gradient-to-r from-amber-100/40 to-yellow-100/40 rounded-full blur-3xl"></div>
        <div className="absolute bottom-16 right-16 w-72 h-72 bg-gradient-to-r from-green-100/30 to-emerald-100/30 rounded-full blur-3xl"></div>
      </div>

      <MaxWidthWrapper className="relative z-20 flex flex-col items-center justify-center">
        {/* Chip de marca cálido */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="mb-10"
        >
          <div className="inline-flex items-center gap-3 bg-white/90 backdrop-blur-xl border border-amber-200/60 rounded-full px-8 py-4 shadow-md">
            <span className="text-2xl">🌾</span>
            <span className="text-amber-800 font-bold text-lg">Sumercé</span>
            <span className="text-gray-700 font-medium">Agencia Integral</span>
          </div>
        </motion.div>

        {/* Headline directo y emotivo */}
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1.2, delay: 0.2, ease: "easeOut" }}
          className="mb-12 text-center max-w-3xl"
        >
          <h2 className="text-5xl sm:text-6xl font-black leading-tight mb-6">
            <span className="block text-gray-800 mb-2">Creamos</span>
            <span className="bg-gradient-to-r from-amber-600 via-orange-500 to-red-500 bg-clip-text text-transparent">
              experiencias únicas que conectan
            </span>
          </h2>
          <p className="text-xl text-gray-600 leading-relaxed font-light">
            Publicidad personalizada • Tecnología a tu medida
            <br />
            <span className="text-amber-700 font-semibold">Desde Boyacá para el mundo</span>
          </p>
        </motion.div>

        {/* Cards de servicios limpias */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1, delay: 0.4, ease: "easeOut" }}
          className="mb-14 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl"
        >
          <div className="flex flex-col items-center p-6 bg-white/95 rounded-2xl shadow border border-amber-100 hover:scale-105 transition-all duration-300">
            <div className="text-4xl mb-3">🎨</div>
            <h3 className="text-lg font-bold text-gray-800 mb-2">Publicidad Impresa</h3>
            <p className="text-gray-600 text-center text-sm">Diplomas, carnés, agendas y más</p>
          </div>
          <div className="flex flex-col items-center p-6 bg-white/95 rounded-2xl shadow border border-green-100 hover:scale-105 transition-all duration-300">
            <div className="text-4xl mb-3">💻</div>
            <h3 className="text-lg font-bold text-gray-800 mb-2">Páginas Web</h3>
            <p className="text-gray-600 text-center text-sm">Landing pages y soluciones digitales</p>
          </div>
          <div className="flex flex-col items-center p-6 bg-white/95 rounded-2xl shadow border border-red-100 hover:scale-105 transition-all duration-300">
            <div className="text-4xl mb-3">�</div>
            <h3 className="text-lg font-bold text-gray-800 mb-2">Analítica Personalizada</h3>
            <p className="text-gray-600 text-center text-sm">Datos para crecer con propósito</p>
          </div>
        </motion.div>

        {/* Botones CTA cálidos y orgánicos */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1, delay: 0.6, ease: "easeOut" }}
          className="flex flex-col sm:flex-row items-center gap-6 mb-12"
        >
          <SplashButton
            onClick={() => router.push("/signin")}
            className="flex items-center gap-3 px-10 py-5 text-lg font-bold bg-gradient-to-r from-amber-600 to-red-600 hover:from-amber-700 hover:to-red-700 text-white shadow-lg rounded-2xl transition-all duration-300 hover:scale-105"
          >
            <span className="text-2xl">🌾</span>
            Conversemos, sumercé
            <FiArrowRight className="text-xl ml-2 group-hover:translate-x-1 transition-transform duration-300" />
          </SplashButton>
          <GhostButton
            onClick={() => router.push("/#features")}
            className="flex items-center gap-3 px-8 py-5 text-lg font-semibold text-amber-700 bg-white/80 hover:bg-white border-2 border-amber-300 hover:border-amber-400 rounded-2xl backdrop-blur-sm transition-all duration-300 hover:scale-105 shadow"
          >
            <span className="text-xl">💼</span>
            Ver nuestro trabajo
          </GhostButton>
        </motion.div>

        {/* Sección de confianza simple */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1, delay: 0.8, ease: "easeOut" }}
          className="max-w-3xl text-center"
        >
          <div className="mb-8">
            <p className="text-sm text-amber-700 font-medium mb-4">
              Empresas que han encontrado su propósito con nosotros:
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <div className="px-6 py-3 bg-gradient-to-r from-green-100 to-green-50 border border-green-200 rounded-full text-green-700 text-sm font-medium shadow hover:scale-105 transition-all duration-300">
                🌱 AgroVerde
              </div>
              <div className="px-6 py-3 bg-gradient-to-r from-amber-100 to-yellow-50 border border-amber-200 rounded-full text-amber-700 text-sm font-medium shadow hover:scale-105 transition-all duration-300">
                ☕ Café de los Andes
              </div>
              <div className="px-6 py-3 bg-gradient-to-r from-red-100 to-red-50 border border-red-200 rounded-full text-red-700 text-sm font-medium shadow hover:scale-105 transition-all duration-300">
                🎨 Artesanías Boyacá
              </div>
              <div className="px-6 py-3 bg-gradient-to-r from-blue-100 to-blue-50 border border-blue-200 rounded-full text-blue-700 text-sm font-medium shadow hover:scale-105 transition-all duration-300">
                🏔️ Campo Auténtico
              </div>
            </div>
          </div>
          <div className="bg-gradient-to-r from-amber-100 via-red-50 to-amber-100 border border-amber-300 rounded-2xl p-6 shadow text-center">
            <p className="text-amber-800 text-lg font-medium leading-relaxed">
              <span className="text-2xl">🌾</span>
              <br />
              ¿Lista tu empresa para conectar con su verdadera esencia?
              <br />
              <span className="text-amber-600 text-base">
                Hablemos como buenos sumercesitos y descubramos juntos tu propósito único
              </span>
            </p>
          </div>
        </motion.div>
      </MaxWidthWrapper>
    </section>
  );
};
