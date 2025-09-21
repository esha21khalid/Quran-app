import { motion } from "framer-motion";
import { Link } from "react-router-dom";


export default function Home() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-b from-green-900 to-green-700 px-4">
      <motion.div
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="bg-white/90 backdrop-blur-md rounded-2xl shadow-lg p-8 max-w-2xl text-center"
      >
        <motion.h1
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="text-4xl font-bold mb-6 text-amber-600 font-[Amiri]"
        >
          مرحبًا بكم في تطبيق القرآن
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="text-lg text-gray-800 leading-relaxed font-serif"
        >
          The Quran contains <b>114 surahs</b> and approximately <b>6236 ayats</b>.
          <br />
          It was revealed in <b>Makkah</b> and <b>Madinah</b> over a period of 23 years.
        </motion.p>
 
<Link to='/about'>
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          className="mt-6 px-6 py-3 bg-amber-600 text-white font-semibold rounded-xl shadow-md hover:bg-amber-700 transition"
        >
          Explore More
        </motion.button>
</Link>

      </motion.div>
    </div>
  );
}

