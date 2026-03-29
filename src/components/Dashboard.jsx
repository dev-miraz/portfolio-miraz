import { useState } from "react";
import { motion } from "framer-motion";
import { FiSearch, FiTrash2, FiCheckCircle, FiClock, FiAlertCircle, FiTrendingUp } from "react-icons/fi";

const initialTickets = [
  { id: 1, title: "Login issue", status: "Resolved" },
  { id: 2, title: "Payment failed", status: "Pending" },
  { id: 3, title: "Account verification", status: "In Progress" },
  { id: 4, title: "Password reset", status: "Resolved" },
];

const Dashboard = () => {
  const [tickets, setTickets] = useState(initialTickets);
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");

  // Update ticket status
  const updateStatus = (id, newStatus) => {
    setTickets(tickets.map(t => t.id === id ? { ...t, status: newStatus } : t));
  };

  // Delete ticket
  const deleteTicket = (id) => {
    setTickets(tickets.filter(t => t.id !== id));
  };

  // Filter logic
  const filteredTickets = tickets.filter((ticket) => {
    return (
      (filter === "All" || ticket.status === filter) &&
      ticket.title.toLowerCase().includes(search.toLowerCase())
    );
  });

  // Stats calculation
  const total = tickets.length;
  const resolved = tickets.filter(t => t.status === "Resolved").length;
  const pending = tickets.filter(t => t.status === "Pending").length;
  const inProgress = tickets.filter(t => t.status === "In Progress").length;

  const statCards = [
    { icon: FiTrendingUp, label: "Total Tickets", value: total, color: "from-blue-500 to-blue-600", bgLight: "from-blue-50 to-blue-100" },
    { icon: FiCheckCircle, label: "Resolved", value: resolved, color: "from-green-500 to-green-600", bgLight: "from-green-50 to-green-100" },
    { icon: FiClock, label: "In Progress", value: inProgress, color: "from-yellow-500 to-yellow-600", bgLight: "from-yellow-50 to-yellow-100" },
    { icon: FiAlertCircle, label: "Pending", value: pending, color: "from-red-500 to-red-600", bgLight: "from-red-50 to-red-100" },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.2 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "Resolved":
        return "bg-green-100 text-green-700 border border-green-300";
      case "Pending":
        return "bg-red-100 text-red-700 border border-red-300";
      case "In Progress":
        return "bg-blue-100 text-blue-700 border border-blue-300";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case "Resolved":
        return <FiCheckCircle className="w-4 h-4" />;
      case "Pending":
        return <FiAlertCircle className="w-4 h-4" />;
      case "In Progress":
        return <FiClock className="w-4 h-4" />;
      default:
        return null;
    }
  };

  return (
    <section id="dashboard" className="py-28 bg-linear-to-br from-slate-900 via-slate-800 to-slate-900 min-h-screen">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <h2 className="text-5xl font-bold text-white mb-2">Support Dashboard</h2>
          <p className="text-gray-400 text-lg">Real-time ticket management and analytics</p>
          <div className="w-20 h-1 bg-linear-to-r from-blue-500 to-purple-600 mt-4 rounded-full"></div>
        </motion.div>

        {/* Stats Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid md:grid-cols-4 gap-6 mb-12"
        >
          {statCards.map((stat, i) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={i}
                variants={itemVariants}
                whileHover={{ y: -5 }}
                className={`bg-linear-to-br ${stat.color} p-6 rounded-2xl shadow-xl text-white border border-white/10`}
              >
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <p className="text-white/80 text-sm font-medium mb-1">{stat.label}</p>
                    <p className="text-4xl font-bold">{stat.value}</p>
                  </div>
                  <div className={`bg-white/20 p-3 rounded-lg backdrop-blur-sm`}>
                    <Icon size={24} />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Search & Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-6 mb-8"
        >
          <div className="grid md:grid-cols-2 gap-4">
            {/* Search */}
            <div className="relative">
              <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="text"
                placeholder="Search tickets..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-12 pr-4 py-3 bg-white/5 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all"
              />
            </div>

            {/* Filter */}
            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="px-4 py-3 bg-white/5 border border-white/20 rounded-lg text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all cursor-pointer"
            >
              <option className="bg-slate-800">All</option>
              <option className="bg-slate-800">Resolved</option>
              <option className="bg-slate-800">Pending</option>
              <option className="bg-slate-800">In Progress</option>
            </select>
          </div>
        </motion.div>

        {/* Ticket List */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl shadow-2xl overflow-hidden"
        >
          <div className="p-6 border-b border-white/10">
            <h3 className="text-xl font-bold text-white flex items-center gap-2">
              <span className="w-3 h-3 bg-blue-500 rounded-full"></span>
              Tickets ({filteredTickets.length})
            </h3>
          </div>

          <div className="p-6">
            {filteredTickets.length > 0 ? (
              <div className="space-y-3">
                {filteredTickets.map((ticket, idx) => (
                  <motion.div
                    key={ticket.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: idx * 0.05 }}
                    whileHover={{ x: 5 }}
                    className="bg-white/5 hover:bg-white/10 border border-white/10 hover:border-blue-500/30 rounded-lg p-4 transition-all group"
                  >
                    <div className="flex justify-between items-center">
                      <div className="flex-1">
                        <p className="text-white font-medium mb-3">{ticket.title}</p>
                        <select
                          value={ticket.status}
                          onChange={(e) => updateStatus(ticket.id, e.target.value)}
                          className={`px-3 py-2 rounded-lg text-sm font-medium border-none focus:outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer ${getStatusColor(ticket.status)}`}
                        >
                          <option>Resolved</option>
                          <option>Pending</option>
                          <option>In Progress</option>
                        </select>
                      </div>

                      <div className="flex items-center gap-3">
                        <div className={`flex items-center gap-2 px-3 py-1 rounded-full ${getStatusColor(ticket.status)}`}>
                          {getStatusIcon(ticket.status)}
                          <span className="text-sm font-medium">{ticket.status}</span>
                        </div>
                        <motion.button
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={() => deleteTicket(ticket.id)}
                          className="p-2 text-red-400 hover:text-red-300 hover:bg-red-500/10 rounded-lg transition-all opacity-0 group-hover:opacity-100"
                        >
                          <FiTrash2 size={18} />
                        </motion.button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center py-12"
              >
                <FiSearch size={48} className="text-gray-400 mx-auto mb-4" />
                <p className="text-gray-400 text-lg">No tickets found</p>
                <p className="text-gray-500 text-sm">Try adjusting your search or filters</p>
              </motion.div>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Dashboard;