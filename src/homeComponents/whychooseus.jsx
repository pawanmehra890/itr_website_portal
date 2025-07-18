"use client"

import { motion } from "framer-motion"
import { Clock, Shield, Briefcase, MessageCircle, LineChart, CheckCircle } from "lucide-react"

export default function WhyChooseUs() {
  const features = [
    {
      id: 1,
      icon: <Clock className="h-10 w-10" />,
      title: "Fast Filing",
      description: "Complete your tax filing in minutes, not hours",
      color: "bgblue",
    },
    {
      id: 2,
      icon: <Shield className="h-10 w-10" />,
      title: "15+ Years of Experience",
      description: "Trust our seasoned tax experts with your finances",
      color: "bggreen",
    },
    {
      id: 3,
      icon: <Briefcase className="h-10 w-10" />,
      title: "Verified by Tax Experts",
      description: "Every return is reviewed by certified accountants",
      color: "bgblue",
    },
    {
      id: 4,
      icon: <MessageCircle className="h-10 w-10" />,
      title: "24*7 Customer Support",
      description: "Get help anytime, day or night",
      color: "bggreen",
    },

  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 100,
      },
    },
  }

  return (
    <div className="relative  w-full overflow-hidden bg-gradient-to-br from-blue-100 via-blue-50 to-teal-50 py-3">
      {/* Background circles */}
      <div className="absolute inset-0 overflow-hidden ">
        {[...Array(10)].map((_, i) => (
          <motion.div
            key={i}
            className={`absolute rounded-full ${i % 2 === 0 ? "bg-blue-200/20" : "bg-teal-200/20"}`}
            style={{
              width: `${Math.random() * 300 + 50}px`,
              height: `${Math.random() * 300 + 50}px`,
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, Math.random() * 30 - 15],
              x: [0, Math.random() * 30 - 15],
            }}
            transition={{
              duration: Math.random() * 5 + 5,
              repeat: Number.POSITIVE_INFINITY,
              repeatType: "reverse",
            }}
          />
        ))}
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-2"
        >
          <h2 className="text-2xl font-bold mb-1 textblue">Why Choose Us</h2>
          <p className="text-gray-600 max-w-2xl text-sm mx-auto">
            We provide the most reliable and efficient tax filing services to ensure your peace of mind
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mt-5"
        >
          {features.map((feature) => (
            <motion.div
              key={feature.id}
              variants={itemVariants}
              whileHover={{ scale: 1.05, y: -5 }}
              className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300"
            >
              <div className="p-2 flex flex-col items-center text-center">
                <motion.div
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.5 }}
                  className={`${feature.color} text-white p-2 rounded-full `}
                >
                  {feature.icon}
                </motion.div>
                <h3 className={`text-[15px] font-bold mb-2 ${feature.color === "bgblue" ? "textblue" : "textgreen"}`}>
                  {feature.title}
                </h3>
                <p className="text-gray-600 text-[12px]">{feature.description}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="mt-5 text-center"
        >

        </motion.div>
      </div>
    </div>
  )
}
