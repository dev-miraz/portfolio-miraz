import { motion } from "framer-motion";
import { useState } from "react";
import { FiSend, FiAlertCircle, FiCheckCircle } from "react-icons/fi";
import profileImage from "../assets/Semi formal Photos.jpg";
import emailjs from "@emailjs/browser";

// Initialize EmailJS (replace with your public key)
emailjs.init("E3w3Pxhs9lWdp-dFY");

const Contact = () => {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.name || !formData.email || !formData.message) {
      setError("Please fill in all fields");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const templateParams = {
        email: "mirazhossain20568@gmail.com",
        from_name: formData.name,
        message: formData.message,
      };
      
      await emailjs.send(
        "service_53fb39f",
        "template_csvrkfg",
        templateParams
      );
      
      setSubmitted(true);
      setFormData({ name: "", email: "", message: "" });
      setLoading(false);
      setTimeout(() => setSubmitted(false), 5000);
    } catch (err) {
      console.error("Email error:", err);
      setError("Failed to send message. Please try again.");
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="py-28 bg-linear-to-b from-slate-50 to-white">
      <div className="max-w-4xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          {/* Profile Image */}
          <motion.img
            whileHover={{ scale: 1.05 }}
            src={profileImage}
            alt="Miraz Hossain"
            className="w-32 h-32 rounded-full object-cover mx-auto mb-6 border-4 border-blue-500 shadow-lg"
          />
          <h2 className="text-5xl font-bold text-gray-900 mb-4">Get in Touch</h2>
          <p className="text-xl text-gray-600">Have a question or project in mind? I'd love to hear from you!</p>
          <div className="w-20 h-1 bg-linear-to-r from-blue-500 to-purple-600 mx-auto mt-6 rounded-full"></div>
        </motion.div>

        {/* Success Message */}
        {submitted && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="mb-8 p-4 bg-green-50 border border-green-200 rounded-lg text-green-700 text-center font-semibold flex items-center justify-center gap-2"
          >
            <FiCheckCircle size={20} />
            ✓ Thanks for reaching out! I'll get back to you soon.
          </motion.div>
        )}

        {/* Error Message */}
        {error && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="mb-8 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700 text-center font-semibold flex items-center justify-center gap-2"
          >
            <FiAlertCircle size={20} />
            {error}
          </motion.div>
        )}

        {/* Contact Form */}
        <motion.form
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          onSubmit={handleSubmit}
          className="bg-white rounded-2xl shadow-xl p-10 border border-gray-100"
        >
          <div className="grid md:grid-cols-2 gap-6 mb-6">
            {/* Name Input */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <label className="block text-sm font-semibold text-gray-700 mb-2">Your Name *</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                placeholder="John Doe"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
              />
            </motion.div>

            {/* Email Input */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <label className="block text-sm font-semibold text-gray-700 mb-2">Your Email *</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                placeholder="john@example.com"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
              />
            </motion.div>
          </div>

          {/* Message Input */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <label className="block text-sm font-semibold text-gray-700 mb-2">Message *</label>
            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              required
              placeholder="Tell me about your project or inquiry..."
              rows="5"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all resize-none"
            ></textarea>
          </motion.div>

          {/* Submit Button */}
          <motion.button
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            type="submit"
            disabled={loading}
            className="w-full mt-8 px-6 py-3 bg-linear-to-r from-blue-600 to-blue-500 text-white rounded-lg font-semibold flex items-center justify-center gap-2 hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? (
              <>
                <span className="animate-spin">⏳</span> Sending...
              </>
            ) : (
              <>
                <FiSend size={18} /> Send Message
              </>
            )}
          </motion.button>
        </motion.form>

        {/* Contact Info */}
        <div className="grid md:grid-cols-3 gap-8 mt-16">
          {[
            { icon: "📧", label: "Email", value: "mirazhossain20568@gmail.com", link: "mailto:mirazhossain20568@gmail.com" },
            { icon: "💬", label: "Phone", value: "+8801628107169", link: "tel:+8801628107169" },
            { icon: "📍", label: "Location", value: "Remote Worldwide", link: "#" },
          ].map((item, i) => (
            <motion.a
              key={i}
              href={item.link}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 * i }}
              whileHover={{ y: -5 }}
              className="text-center p-6 bg-linear-to-br from-blue-50 to-purple-50 rounded-lg border border-blue-100 cursor-pointer transition-all hover:shadow-lg"
            >
              <div className="text-3xl mb-2">{item.icon}</div>
              <p className="text-sm text-gray-600 mb-1">{item.label}</p>
              <p className="font-semibold text-gray-900">{item.value}</p>
            </motion.a>
          ))}
        </div>

        {/* Setup Instructions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-16 p-6 bg-blue-50 rounded-lg border border-blue-200"
        >
          <p className="text-sm text-gray-700">
            <strong>📝 Setup Required:</strong> To make this form functional, replace "YOUR_PUBLIC_KEY_HERE", "YOUR_SERVICE_ID", and "YOUR_TEMPLATE_ID" with your EmailJS credentials. 
            <a href="https://www.emailjs.com" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline ml-2">
              Get started with EmailJS →
            </a>
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;