"use client"

import { motion } from "framer-motion"
import { CheckCircle, Shield, Clock, Users, FileText, Calculator, CreditCard, Wallet, StampIcon, Quote, Link } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Link as RouterLink, useNavigate } from "react-router-dom"
import { handleAuthenticatedNavigation } from "../interceptor/local.js"
import { Element } from "react-scroll"

export default function BenefitsSection() {
  const navigate = useNavigate();

  const benefits = [
    {
      icon: <Wallet className="h-12 w-12 text-[#0F766E]" />,
      title: "Complete Accuracy",
      description: "If you have paid more income tax, you are eligible for a tax refund",
    },
    {
      icon: <FileText className="h-12 w-12 text-[#0F766E]" />,
      title: "Data Privacy Assured",
      description: "A delay in filing ITR makes you liable to pay a fee of up to 5,000 INR",
    },
    {
      icon: <StampIcon className="h-12 w-12 text-[#0F766E]" />,
      title: "On-time Submission",
      description: "Foreign consulates may ask you to furnish your income tax returns for obtaining Visa",
    },
    {
      icon: <CreditCard className="h-12 w-12 text-[#0F766E]" />,
      title: "Money-Back if Filing Fails",
      description: "The income tax return serves as an important document for loan approval",
    },
  ]

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 },
  }

  return (
    <Element name="filingGuaranteeSection">
      <section className="py-16 bg-[#E0F2F1]">
        <div className="container px-4 md:px-6 mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                viewport={{ once: true }}
              >
                <h2 className="text-4xl font-bold leading-[60px] tracking-tight text-gray-900 md:text-5xl">
                  100% Filing <br />
                  <motion.span
                    className="text-[#0F766E]"
                    animate={{
                      scale: [1, 1.05, 1],
                      color: ["#0F766E", "#14b8a6", "#0F766E"],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Number.POSITIVE_INFINITY,
                      repeatType: "reverse",
                    }}
                  >
                    Guarantee
                  </motion.span>
                </h2>
                <p className="mt-4 text-lg text-gray-600 max-w-md">
                  We don't just file your taxes – we ensure they're done right
                </p>
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Button
                    className="mt-8 bg-[#0F766E] hover:bg-[#0F766E]/90 text-white px-8 py-6 rounded-full text-lg font-medium group"
                    onClick={() => handleAuthenticatedNavigation(navigate, '/SignIn')}
                  >
                    File Now
                    <motion.svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="ml-2"
                      animate={{
                        x: [0, 5, 0],
                        rotate: [0, 0, 0],
                      }}
                      transition={{
                        duration: 1.5,
                        repeat: Number.POSITIVE_INFINITY,
                        repeatType: "loop",
                      }}
                    >
                      <circle cx="12" cy="12" r="10" />
                      <path d="M12 16l4-4-4-4" />
                      <path d="M8 12h8" />
                    </motion.svg>
                  </Button>
                </motion.div>
              </motion.div>
            </div>

            <motion.div
              className="grid grid-cols-1 md:grid-cols-2 gap-6"
              variants={container}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
            >
              {benefits.map((benefit, index) => (
                <motion.div
                  key={index}
                  className="bg-white p-6 rounded-xl shadow-sm relative overflow-hidden"
                  variants={item}
                  whileHover={{
                    y: -5,
                    boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)",
                  }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <motion.div
                    className="absolute -right-10 -top-10 w-20 h-20 rounded-full bg-[#0F766E]/5"
                    animate={{
                      scale: [1, 1.2, 1],
                      opacity: [0.3, 0.5, 0.3],
                    }}
                    transition={{
                      duration: 3,
                      repeat: Number.POSITIVE_INFINITY,
                      delay: index * 0.5,
                    }}
                  />
                  <motion.div
                    className="mb-4"
                    whileHover={{
                      rotate: [0, -10, 10, -10, 0],
                      transition: { duration: 0.5 },
                    }}
                  >
                    {benefit.icon}
                  </motion.div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{benefit.title}</h3>
                  <p className="text-gray-600">{benefit.description}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>
    </Element>
  )
}
