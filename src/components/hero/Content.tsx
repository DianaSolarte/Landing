



import { FiArrowRight } from "react-icons/fi";
import { MaxWidthWrapper } from "../utils/MaxWidthWrapper";
import { motion } from "framer-motion";
import { SplashButton } from "../buttons/SplashButton";
import { GhostButton } from "../buttons/GhostButton";
import { useRouter } from "next/router";

export const Content = () => {
  const router = useRouter();
  return (
    <MaxWidthWrapper className="relative z-20 flex flex-col items-center justify-center pb-12 pt-24 md:pb-36 md:pt-36 overflow-hidden min-h-screen bg-gradient-to-br from-emerald-50 via-amber-25 via-white to-orange-50">
      {/* Boyacá landscape background - ventana mágica */}
      <div className="absolute inset-0 z-0">
        {/* Sky gradient like Boyacá mountains */}
        <div className="absolute inset-0 bg-gradient-to-b from-sky-100 via-amber-50 to-green-50"></div>
        



export const Content = () => {
  const router = useRouter();
  return (
    <MaxWidthWrapper className="relative z-20 flex flex-col items-center justify-center pb-12 pt-24 md:pb-36 md:pt-36 bg-gradient-to-br from-amber-50 via-white to-red-50 min-h-screen">
      {/* Background decorative elements inspired by Boyacá */}
      <div className="absolute inset-0 z-0 opacity-30">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-gradient-to-r from-green-200/30 to-yellow-200/30 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-48 h-48 bg-gradient-to-r from-red-200/30 to-orange-200/30 rounded-full blur-3xl"></div>
      </div>

      <motion.div
        initial={{ y: 25, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1.25, ease: "easeInOut" }}
        className="relative z-10 mb-8"
      >
        <div className="bg-gradient-to-r from-amber-100 to-red-100 border border-amber-300/50 rounded-full px-6 py-3 shadow-lg backdrop-blur-sm">
          <span className="text-amber-800 font-medium text-sm flex items-center gap-2">
            <span className="text-lg">🌾</span>
            <strong>Sumercé</strong> • Orgullosamente Boyacense • Conectamos con Propósito
            <span className="text-lg">❤️</span>
          </span>
        </div>
      </motion.div>

      <motion.h1
        initial={{ y: 25, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1.25, delay: 0.25, ease: "easeInOut" }}
        className="relative z-10 mb-8 text-center text-4xl font-black leading-tight text-gray-800 sm:text-5xl sm:leading-tight md:text-6xl md:leading-tight lg:text-7xl lg:leading-tight"
      >
        <span className="block mb-2 text-2xl sm:text-3xl md:text-4xl font-normal text-amber-700">
          ¡Hola, sumercé! 👋

export const Content = () => {
  const router = useRouter();
  return (
    <MaxWidthWrapper className="relative z-20 flex flex-col items-center justify-center pb-12 pt-24 md:pb-36 md:pt-36 bg-gradient-to-br from-amber-50 via-white to-red-50 min-h-screen">
      {/* Background decorative elements inspired by Boyacá */}
      <div className="absolute inset-0 z-0 opacity-30">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-gradient-to-r from-green-200/30 to-yellow-200/30 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-48 h-48 bg-gradient-to-r from-red-200/30 to-orange-200/30 rounded-full blur-3xl"></div>
      </div>

      <motion.div
        initial={{ y: 25, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1.25, ease: "easeInOut" }}
        className="relative z-10 mb-8"
      >
        <div className="bg-gradient-to-r from-amber-100 to-red-100 border border-amber-300/50 rounded-full px-6 py-3 shadow-lg backdrop-blur-sm">
          <span className="text-amber-800 font-medium text-sm flex items-center gap-2">
            <span className="text-lg">🌾</span>
            <strong>Sumercé</strong> • Orgullosamente Boyacense • Conectamos con Propósito
            <span className="text-lg">❤️</span>
          </span>
        </div>
      </motion.div>

      <motion.h1
        initial={{ y: 25, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1.25, delay: 0.25, ease: "easeInOut" }}
        className="relative z-10 mb-8 text-center text-4xl font-black leading-tight text-gray-800 sm:text-5xl sm:leading-tight md:text-6xl md:leading-tight lg:text-7xl lg:leading-tight"
      >
        <span className="block mb-2 text-2xl sm:text-3xl md:text-4xl font-normal text-amber-700">
          ¡Hola, sumercé! 👋
        </span>
        Ayudamos a tu empresa a 
        <span className="relative inline-block mx-2">
          <span className="bg-gradient-to-r from-red-600 via-amber-600 to-red-700 bg-clip-text text-transparent font-black">
            encontrar su propósito
          </span>
          <div className="absolute -bottom-1 left-0 right-0 h-1 bg-gradient-to-r from-red-400 to-amber-400 rounded-full opacity-60"></div>
        </span>
        <br />
        con 
        <span className="bg-gradient-to-r from-green-700 via-yellow-600 to-red-700 bg-clip-text text-transparent"> 
          autenticidad colombiana
        </span>
      </motion.h1>

      <motion.div

export const Content = () => {
  const router = useRouter();
  return (
    <MaxWidthWrapper className="relative z-20 flex flex-col items-center justify-center pb-12 pt-24 md:pb-36 md:pt-36 bg-gradient-to-br from-amber-50 via-white to-red-50 min-h-screen">
      {/* Background decorative elements inspired by Boyacá */}
      <div className="absolute inset-0 z-0 opacity-30">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-gradient-to-r from-green-200/30 to-yellow-200/30 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-48 h-48 bg-gradient-to-r from-red-200/30 to-orange-200/30 rounded-full blur-3xl"></div>
      </div>

      <motion.div
        initial={{ y: 25, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1.25, ease: "easeInOut" }}
        className="relative z-10 mb-8"
      >
        <div className="bg-gradient-to-r from-amber-100 to-red-100 border border-amber-300/50 rounded-full px-6 py-3 shadow-lg backdrop-blur-sm">
          <span className="text-amber-800 font-medium text-sm flex items-center gap-2">
            <span className="text-lg">🌾</span>
            <strong>Sumercé</strong> • Orgullosamente Boyacense • Conectamos con Propósito
            <span className="text-lg">❤️</span>
          </span>
        </div>
      </motion.div>

      <motion.h1
        initial={{ y: 25, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1.25, delay: 0.25, ease: "easeInOut" }}
        className="relative z-10 mb-8 text-center text-4xl font-black leading-tight text-gray-800 sm:text-5xl sm:leading-tight md:text-6xl md:leading-tight lg:text-7xl lg:leading-tight"
      >
        <span className="block mb-2 text-2xl sm:text-3xl md:text-4xl font-normal text-amber-700">
          ¡Hola, sumercé! 👋
        </span>
        Ayudamos a tu empresa a 
        <span className="relative inline-block mx-2">
          <span className="bg-gradient-to-r from-red-600 via-amber-600 to-red-700 bg-clip-text text-transparent font-black">
            encontrar su propósito
          </span>
          <div className="absolute -bottom-1 left-0 right-0 h-1 bg-gradient-to-r from-red-400 to-amber-400 rounded-full opacity-60"></div>
        </span>
        <br />
        con 
        <span className="bg-gradient-to-r from-green-700 via-yellow-600 to-red-700 bg-clip-text text-transparent"> 
          autenticidad colombiana
        </span>
      </motion.h1>

      <motion.div
        initial={{ y: 25, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1.25, delay: 0.5, ease: "easeInOut" }}
        className="relative z-10 mb-10 max-w-4xl text-center"
      >
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-lg border border-amber-200/50">
          <p className="text-xl sm:text-2xl text-gray-700 leading-relaxed mb-4">
            <span className="text-2xl">🇨🇴</span> 
            <strong className="text-amber-800"> Amamos el campo y el producto colombiano</strong>
          </p>
          <p className="text-lg text-gray-600 leading-relaxed">
            Desde las montañas de Boyacá para el mundo, creamos identidades que conectan 
            con el corazón de tu audiencia. Cada diseño cuenta la historia única de tu empresa 
            con la calidez y autenticidad de nuestros abuelos "sumercesitos".
          </p>
        </div>
      </motion.div>
      
      {/* Stats row with warm, friendly design */}
      <motion.div 
        initial={{ y: 25, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1.25, delay: 0.6, ease: "easeInOut" }}
        className="relative z-10 flex flex-wrap justify-center gap-6 mb-12 text-center"
      >
        <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-green-200/50 flex flex-col items-center hover:scale-105 transition-all duration-300">
          <span className="text-3xl font-bold text-green-700 mb-2">+50</span>
          <span className="text-sm text-gray-600 font-medium">Empresas transformadas</span>
          <span className="text-xs text-green-600 mt-1">🌱 Con propósito</span>
        </div>
        <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-amber-200/50 flex flex-col items-center hover:scale-105 transition-all duration-300">
          <span className="text-3xl font-bold text-amber-700 mb-2">100%</span>
          <span className="text-sm text-gray-600 font-medium">Diseño personalizado</span>
          <span className="text-xs text-amber-600 mt-1">✨ Único como tú</span>
        </div>
        <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-red-200/50 flex flex-col items-center hover:scale-105 transition-all duration-300">
          <span className="text-3xl font-bold text-red-700 mb-2">❤️</span>
          <span className="text-sm text-gray-600 font-medium">Boyacá</span>
          <span className="text-xs text-red-600 mt-1">🏔️ Nuestro corazón</span>
        </div>
      </motion.div>

      {/* Friendly CTA buttons */}
      <motion.div
        initial={{ y: 25, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1.25, delay: 0.75, ease: "easeInOut" }}
        className="relative z-10 flex flex-col sm:flex-row items-center gap-6 mb-12"
      >
        <SplashButton
          onClick={() => router.push("/signin")}
          className="group flex items-center gap-3 px-10 py-5 text-xl font-bold bg-gradient-to-r from-red-600 via-amber-600 to-red-700 hover:from-red-700 hover:via-amber-700 hover:to-red-800 text-white shadow-2xl shadow-red-500/25 hover:shadow-red-500/40 rounded-2xl transition-all duration-300 hover:scale-105"
        >
          <span className="text-2xl">🌾</span>
          ¡Conversemos, sumercé!
          <FiArrowRight className="text-xl group-hover:translate-x-1 transition-transform duration-300" />
        </SplashButton>
        <GhostButton
          onClick={() => router.push("/#features")}
          className="flex items-center gap-3 px-8 py-5 text-lg font-semibold text-amber-700 bg-white/80 hover:bg-white border-2 border-amber-300 hover:border-amber-400 rounded-2xl backdrop-blur-sm transition-all duration-300 hover:scale-105 shadow-lg"
        >
          <span className="text-xl">💼</span>
          Ver nuestras historias
        </GhostButton>
      </motion.div>
      
      {/* Trust indicators with authentic feel */}
      <motion.div 
        initial={{ y: 25, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1.25, delay: 0.9, ease: "easeInOut" }}
        className="relative z-10 mt-8 flex flex-col items-center"
      >
        <p className="text-sm text-amber-700 mb-6 font-medium">
          🤝 Empresas que han encontrado su propósito con nosotros:
        </p>
        <div className="flex flex-wrap justify-center gap-4 mb-8">
          <div className="px-6 py-3 bg-gradient-to-r from-green-100 to-green-50 border border-green-200 rounded-full text-green-700 text-sm font-medium shadow-md hover:scale-105 transition-all duration-300">
            🌱 AgroVerde
          </div>
          <div className="px-6 py-3 bg-gradient-to-r from-amber-100 to-yellow-50 border border-amber-200 rounded-full text-amber-700 text-sm font-medium shadow-md hover:scale-105 transition-all duration-300">
            ☕ Café de los Andes
          </div>
          <div className="px-6 py-3 bg-gradient-to-r from-red-100 to-red-50 border border-red-200 rounded-full text-red-700 text-sm font-medium shadow-md hover:scale-105 transition-all duration-300">
            🎨 Artesanías Boyacá
          </div>
          <div className="px-6 py-3 bg-gradient-to-r from-blue-100 to-blue-50 border border-blue-200 rounded-full text-blue-700 text-sm font-medium shadow-md hover:scale-105 transition-all duration-300">
            🏔️ Campo Auténtico
          </div>
        </div>
        {/* Warm invitation */}
        <div className="bg-gradient-to-r from-amber-100 via-red-50 to-amber-100 border border-amber-300 rounded-2xl p-6 shadow-lg max-w-2xl text-center">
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
  );
};
        <p className="text-base text-amber-700 mb-8 font-semibold">
