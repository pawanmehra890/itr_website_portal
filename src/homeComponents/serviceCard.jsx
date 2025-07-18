"use client"
import { Element } from "react-scroll"
import { useState } from "react"
import { motion } from "framer-motion"
import { Card } from "@/components/ui/card"
import { Gift, Sprout, Users, Clock, GiftIcon } from "lucide-react"

export default function PromotionCard() {
  const [activePromo, setActivePromo] = useState(null)

  const promos = [
    {
      id: 1,
      icon: <Gift className="h-6 w-6 text-white" />,
      title: "Launch Offer",
      description: "File your ITR at ₹499 (Standard) or ₹799 (Premium) – valid for the first 1000 customers only.",
      color: "bgblue",
    },
    {
      id: 2,
      icon: <Sprout className="h-6 w-6 text-white" />,
      title: "First-Time Filer Special",
      description:
        "New to tax filing? Get our beginner-friendly service for just ₹399, including step-by-step guidance and expert support.",
      color: "bggreen",
    },
    {
      id: 3,
      icon: <Users className="h-6 w-6 text-white" />,
      title: "Referral Benefits",
      description: "Earn 10% of the filing fee paid by each person you refer. No limit – refer more, earn more!",
      color: "bgblue",
    },
    {
      id: 4,
      icon: <Clock className="h-6 w-6 text-white" />,
      title: "Limited-Time Only",
      description: "These offers are available for a short period. Don't miss out – file now and save big!",
      color: "bggreen",
    },
  ]

  return (
    <Element name="PromotionCard">
      <div className="md:w-full   mx-auto py-10 ">
        <div className="flex items-center justify-center gap-3 mb-8">
          <GiftIcon className="h-10 w-10" color="red" />
          <h1 className="text-3xl font-bold">Deals / Promotions</h1>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 w-[80%] mx-auto">
          {promos.map((promo) => (
            <motion.div
              key={promo.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: promo.id * 0.1 }}
              onHoverStart={() => setActivePromo(promo.id)}
              onHoverEnd={() => setActivePromo(null)}
            >
              <Card className="overflow-hidden cursor-pointer h-[240px] relative">
                {/* Front of card (always visible) */}
                <motion.div
                  className={`absolute inset-0 p-6 flex items-center ${activePromo === promo.id ? "opacity-0" : "opacity-100"}`}
                  animate={{ opacity: activePromo === promo.id ? 0 : 1 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="flex items-start justify-center flex-col gap-4">
                    <div className={`${promo.color} p-3 rounded-full flex items-center justify-center`}>{promo.icon}</div>
                    <div>
                      <h3 className={`text-xl font-bold ${promo.color === "bgblue" ? "textblue" : "textgreen"}`}>
                        {promo.title}
                      </h3>
                    </div>
                  </div>
                </motion.div>

                {/* Back of card (visible on hover) */}
                <motion.div
                  className={`absolute inset-0 p-6 ${promo.color === "bgblue" ? "bg-blue-50" : "bg-teal-50"}`}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: activePromo === promo.id ? 1 : 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="h-full flex flex-col">
                    <h3 className={`text-xl font-bold mb-2 ${promo.color === "bgblue" ? "textblue" : "textgreen"}`}>
                      {promo.title}
                    </h3>
                    <p className="text-gray-700 text-s">{promo.description}</p>

                  </div>
                </motion.div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </Element>
  )
}
