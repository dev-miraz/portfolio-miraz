import { motion } from "framer-motion";
import neednow from "../assets/neednow-removebg-preview.png";
import { FiArrowRight, FiMail } from "react-icons/fi";

const Hero = () => {
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="min-h-screen flex items-center">
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-10 items-center">

        {/* Left */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <p className="text-sm text-gray-500 mb-2">
            CUSTOMER SUPPORT SPECIALIST
          </p>

          <h1 className="text-5xl font-bold leading-tight">
            I help companies deliver
            <span className="text-primary"> better customer experience</span>
          </h1>

          <p className="mt-4 text-gray-500">
            Skilled in handling customer queries, improving response time,
            and managing support systems efficiently.
          </p>

          <div className="mt-6 flex gap-4">
            <motion.button
              onClick={() => scrollToSection("projects")}
              whileHover={{ scale: 1.05, boxShadow: "0 20px 25px -5px rgba(59, 130, 246, 0.3)" }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-3 bg-linear-to-r from-blue-600 to-blue-500 text-white rounded-lg font-semibold flex items-center gap-2 hover:shadow-lg transition-shadow"
            >
              View Work <FiArrowRight size={18} />
            </motion.button>
            <motion.button
              onClick={() => scrollToSection("contact")}
              whileHover={{ scale: 1.05, borderColor: "rgb(59, 130, 246)" }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-3 border-2 border-gray-300 text-gray-700 rounded-lg font-semibold flex items-center gap-2 bg-white hover:bg-gray-50 transition-colors"
            >
              <FiMail size={18} /> Contact Me
            </motion.button>
          </div>
        </motion.div>

        {/* Right */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex justify-center"
        >
          <img src={neednow} alt="Profile" className="w-72 h-72 rounded-2xl object-cover shadow-lg" />
        </motion.div>

      </div>
    </section>
  );
};

export default Hero;