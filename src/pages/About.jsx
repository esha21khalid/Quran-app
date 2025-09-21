import { motion } from "framer-motion";
import { Link } from "react-router-dom";

export default function About() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-b from-amber-200 to-amber-100 px-4">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="bg-white/90 backdrop-blur-md rounded-2xl shadow-lg p-8 max-w-3xl text-center"
      >
        <motion.h1
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="text-4xl font-bold mb-6 text-green-800 font-[Amiri]"
        >
          About This App
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="text-lg text-gray-700 leading-relaxed font-serif"
        >
          This Quran App is designed to make it easy for you to explore the holy
          Quran. You can read Surahs, listen to recitations, and view translations
          in a simple, user-friendly interface.
          <br />
          <br />
          The goal of this app is to bring the Quran closer to people, making it
          accessible for daily study and reflection. 🌙
        </motion.p>
<Link to='/'>

        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          className="mt-6 px-6 py-3 bg-green-700 text-white font-semibold rounded-xl shadow-md hover:bg-green-800 transition"
        
        >

          Go Back Home
        </motion.button>
</Link>
      </motion.div>
    </div>
  );
}
