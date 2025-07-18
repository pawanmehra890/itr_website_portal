"use client"

import { motion } from "framer-motion"
import { FileText, UserPlus, CheckSquare, BarChart2, FileCheck } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Link, useNavigate } from "react-router-dom"
import { getStorageValue, handleAuthenticatedNavigation } from "../interceptor/local"

export default function HowItWorks() {
  const token = getStorageValue('accessToken')
  const navigate = useNavigate()
  const steps = [
    {
      id: 1,
      title: "Easy Sign in/up",
      description: "Login or create a new account",
      icon: <UserPlus className="h-12 w-12 text-[#0284C7]" />,
    },
    {
      id: 2,
      title: "Quick pick",
      description: "Select your sources of income",
      icon: <CheckSquare className="h-12 w-12 text-[#0284C7]" />,
    },
    {
      id: 3,
      title: " Pay Online Payment",
      description: "Details auto extracted from IT dept for ITR filing",
      icon: <FileText className="h-12 w-12 text-[#0284C7]" />,
    },
    {
      id: 4,
      title: "Executive will process Application",
      description: "Choose between old & new regimes",
      icon: <BarChart2 className="h-12 w-12 text-[#0284C7]" />,
    },
    {
      id: 5,
      title: "Get Confirmation on Email",
      description: "E-File Income tax & get confirmation from IT dept",
      icon: <FileCheck className="h-12 w-12 text-[#0284C7]" />,
    },
  ]

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  }

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 },
  }

  return (
    <section className="py-16 bg-white border-t border-b border-gray-100">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            <span className="text-gray-800">5 Simple Steps to e-file your </span>
            <span className="text-[#0284C7]">Income </span>
            <span className="text-[#0F766E]">Tax Return</span>
          </h2>
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="inline-block">
            {
              <>
                <Button
                  className="bg-[#0F766E] hover:bg-[#0F766E]/90 text-white rounded-full px-8 py-6 text-lg font-medium"
                  onClick={() => handleAuthenticatedNavigation(navigate, token ? '/TaxFileDashboard' : '/SignIn')}
                >
                  File Now <span className="ml-2">→</span>
                </Button>
              </>
            }
          </motion.div>
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-5 gap-6 relative"
        >
          {steps.map((step, index) => (
            <motion.div key={step.id} variants={item} className="flex flex-col items-center text-center">
              <div className="relative mb-4">
                <motion.div
                  className="absolute -inset-2 bg-blue-100/50 rounded-full blur-md"
                  animate={{
                    scale: [1, 1.1, 1],
                    opacity: [0.7, 0.9, 0.7],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Number.POSITIVE_INFINITY,
                    repeatType: "reverse",
                  }}
                />
                <div className="relative bg-white p-4 rounded-full border-2 border-[#0284C7]/20 shadow-md">
                  {step.icon}
                </div>

                {/* Connecting dots between steps */}
                {index < steps.length - 1 && (
                  <div className="hidden md:block absolute top-1/2 left-full w-full h-0.5 border-t-2 border-dashed border-[#0284C7]/30">
                    <motion.div
                      className="absolute top-1/2 left-1/4 transform -translate-y-1/2 w-2 h-2 rounded-full bg-[#0284C7]"
                      animate={{
                        x: [0, 20, 0],
                        opacity: [0, 1, 0],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Number.POSITIVE_INFINITY,
                        repeatType: "loop",
                      }}
                    />
                    <motion.div
                      className="absolute top-1/2 left-1/2 transform -translate-y-1/2 w-2 h-2 rounded-full bg-[#0284C7]"
                      animate={{
                        x: [0, 20, 0],
                        opacity: [0, 1, 0],
                      }}
                      transition={{
                        duration: 2,
                        delay: 0.5,
                        repeat: Number.POSITIVE_INFINITY,
                        repeatType: "loop",
                      }}
                    />
                    <motion.div
                      className="absolute top-1/2 left-3/4 transform -translate-y-1/2 w-2 h-2 rounded-full bg-[#0284C7]"
                      animate={{
                        x: [0, 20, 0],
                        opacity: [0, 1, 0],
                      }}
                      transition={{
                        duration: 2,
                        delay: 1,
                        repeat: Number.POSITIVE_INFINITY,
                        repeatType: "loop",
                      }}
                    />
                  </div>
                )}
              </div>
              <h3 className="text-xl font-bold mb-1">{step.title}</h3>
              <p className="text-gray-600 text-sm">{step.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
