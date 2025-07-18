"use client"

import { motion } from "framer-motion"
import { MapPin, Phone, Mail, Clock } from "lucide-react"

export default function ConnectSection() {
  const contactInfo = [
    {
      icon: <MapPin className="h-8 w-8 text-[#0F766E]" />,
      title: "ADDRESS",
      lines: [
        "1316A, Tower A Spectrum Metro Mall,",
        "Sector 75, Near Metro Station Sector 50,",
        "NOIDA, Uttar Pradesh, INDIA"
      ],
    },
    {
      icon: <Phone className="h-8 w-8 text-[#0F766E]" />,
      title: "PHONE",
      lines: [
        <a key="call" href="tel:+918069069445" className="text-gray-800 hover:text-[#0F766E] underline">+91 8069069445 (Customer care)</a>,
        <a key="whatsapp" href="https://wa.me/917303166773" target="_blank" rel="noopener noreferrer" className="text-gray-800 hover:text-[#0F766E] underline">+91 7303166773</a>
      ],
    },
    {
      icon: <Mail className="h-8 w-8 text-[#0F766E]" />,
      title: "EMAIL ADDRESS",
      lines: [
        <a key="email" href="mailto:Support@taxfileindia.in" className="text-gray-800 hover:text-[#0F766E] underline">Support@taxfileindia.in</a>
      ],
    },
    {
      icon: <Clock className="h-8 w-8 text-[#0F766E]" />,
      title: "BUSINESS HOURS",
      lines: ["MON to SAT: 10 A.M to 8 P.M", "SUN: 10 A.M to 3 P.M"],
    },
  ];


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

  const cardHover = {
    scale: 1.05,
    boxShadow: "0 10px 25px -5px rgba(15, 118, 110, 0.2)",
    transition: {
      type: "spring",
      stiffness: 300,
      damping: 10
    }
  }

  const iconHover = {
    rotate: 10,
    scale: 1.1,
    transition: {
      type: "spring",
      stiffness: 300,
      damping: 10
    }
  }

  return (
    <>
    </>
    // <section className="py-10 bg-white">
    //   <div className="container px-4 md:px-6 max-w-6xl mx-auto">
    //     <div className="text-center mb-12">
    //       <motion.h2
    //         className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl"
    //         initial={{ opacity: 0, y: -20 }}
    //         animate={{ opacity: 1, y: 0 }}
    //         transition={{ duration: 0.5 }}
    //       >
    //         Connect with us
    //       </motion.h2>
    //       <motion.p
    //         className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto"
    //         initial={{ opacity: 0, y: 20 }}
    //         animate={{ opacity: 1, y: 0 }}
    //         transition={{ duration: 0.5, delay: 0.2 }}
    //       >
    //         Transform your tax filing experience today. Our experts are ready to assist you.
    //       </motion.p>
    //     </div>

    //     <motion.div
    //       className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
    //       variants={container}
    //       initial="hidden"
    //       animate="show"
    //     >
    //       {contactInfo.map((item, index) => (
    //         <motion.div
    //           key={index}
    //           className="flex flex-col items-center text-center p-6 rounded-xl bg-white "
    //           variants={item}
    //           whileHover={cardHover}
    //         >
    //           <motion.div
    //             className="bg-gray-100 rounded-full p-5 mb-4"
    //             whileHover={iconHover}
    //           >
    //             {item.icon}
    //           </motion.div>
    //           <h3 className="text-sm font-semibold text-gray-500 mb-3">{item.title}</h3>
    //           {item.lines.map((line, i) => (
    //             <motion.p
    //               key={i}
    //               className="text-gray-800"
    //               whileHover={{ color: "#0F766E" }}
    //             >
    //               {line}
    //             </motion.p>
    //           ))}
    //         </motion.div>
    //       ))}
    //     </motion.div>
    //   </div>
    // </section>
  )
}