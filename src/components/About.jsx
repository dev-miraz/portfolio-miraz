import { motion } from "framer-motion";
import { FiTarget, FiClock, FiUsers, FiAward } from "react-icons/fi";
import profileImage from "../assets/Semi formal Photos.jpg";

const About = () => {
  const stats = [
    { icon: FiAward, label: "Experience", value: "5+ Years" },
    { icon: FiUsers, label: "Clients Served", value: "500+" },
    { icon: FiClock, label: "Avg Response Time", value: "<2 mins" },
    { icon: FiTarget, label: "Satisfaction Rate", value: "98%" },
  ];

  const skillCategories = [
    {
      title: "Customer Support",
      skills: ["Zendesk", "Intercom", "Freshdesk"],
    },
    {
      title: "Project Management",
      skills: ["Jira", "Asana", "Monday.com"],
    },
    {
      title: "Communication",
      skills: ["Slack", "Teams", "Email Support"],
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <section id="about" className="py-28 bg-linear-to-b from-white via-slate-50 to-white">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl font-bold text-gray-900 mb-4">About Me</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Dedicated customer support specialist with a passion for delivering exceptional service and solving complex problems with innovative solutions.
          </p>
          <div className="w-20 h-1 bg-linear-to-r from-blue-500 to-purple-600 mx-auto mt-6 rounded-full"></div>
        </motion.div>

        {/* Main Content */}
        <div className="grid md:grid-cols-2 gap-16 items-center mb-20">
          {/* Left - Bio */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            className="space-y-6"
          >
            <div className="bg-linear-to-br from-blue-50 to-indigo-50 p-8 rounded-2xl border border-blue-100">
              <p className="text-gray-700 text-lg leading-relaxed">
                I specialize in handling customer queries, solving problems efficiently, and managing support systems using modern tools. With extensive experience across multiple platforms, I focus on improving user satisfaction and response time while building strong customer relationships.
              </p>
            </div>

            <div className="bg-linear-to-br from-purple-50 to-pink-50 p-8 rounded-2xl border border-purple-100">
              <h3 className="font-bold text-gray-900 mb-3">My Approach</h3>
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-center gap-3"><span className="text-blue-600">✓</span> Customer-first mindset</li>
                <li className="flex items-center gap-3"><span className="text-blue-600">✓</span> Data-driven solutions</li>
                <li className="flex items-center gap-3"><span className="text-blue-600">✓</span> Continuous improvement</li>
              </ul>
            </div>
          </motion.div>

          {/* Right - Profile Image & Stats */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            className="space-y-8"
          >
            {/* Profile Image */}
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="flex justify-center"
            >
              <img 
                src={profileImage} 
                alt="Miraz Hossain" 
                className="w-64 h-64 rounded-full object-cover border-4 border-blue-500 shadow-2xl"
              />
            </motion.div>

            {/* Stats Grid */}
            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              className="grid grid-cols-2 gap-4"
            >
            {stats.map((stat, i) => {
              const Icon = stat.icon;
              return (
                <motion.div
                  key={i}
                  variants={itemVariants}
                  className="bg-white p-8 rounded-xl border-2 border-gray-100 hover:border-blue-500 shadow-sm hover:shadow-lg transition-all text-center"
                >
                  <div className="flex justify-center mb-4">
                    <div className="w-12 h-12 bg-linear-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                      <Icon className="text-white" size={24} />
                    </div>
                  </div>
                  <p className="text-2xl font-bold text-gray-900 mb-1">{stat.value}</p>
                  <p className="text-sm text-gray-600">{stat.label}</p>
                </motion.div>
              );
            })}
            </motion.div>
          </motion.div>
        </div>

        {/* Skills Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="bg-linear-to-r from-blue-600 to-purple-600 rounded-3xl p-12 text-white"
        >
          <h3 className="text-3xl font-bold mb-12 text-center">Skills & Expertise</h3>
          <div className="grid md:grid-cols-3 gap-8">
            {skillCategories.map((category, i) => (
              <div key={i} className="bg-white/10 backdrop-blur-md p-6 rounded-xl border border-white/20">
                <h4 className="font-bold text-lg mb-4">{category.title}</h4>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill, j) => (
                    <span
                      key={j}
                      className="px-3 py-1 bg-white/20 rounded-full text-sm border border-white/30 hover:bg-white/30 transition-colors"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;