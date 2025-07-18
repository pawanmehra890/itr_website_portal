"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ChevronLeft, ChevronRight, ArrowRight, Star, CheckCircle, Users, FileText, Calculator, CreditCard, Wallet, StampIcon, Quote, Link } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { useNavigate } from "react-router-dom"
import { Link as ScrollLinks, Element, scroller } from 'react-scroll';
import { handleAuthenticatedNavigation } from "../interceptor/local"


const slides = [
  {
    id: 1,
    title: "We File, You Smile",
    subtitle: "India's Most Trusted Platform for ITR Filing",
    description: (
      <div className="p-4 rounded-md space-y-3 text-gray-700">
        {[
          "Accurate comparison between Old & New Regimes",
          "Thorough pre-filing consultation to avoid any errors",
          "No room for Income Tax notices – we flag and fix risks",
          // "Expert suggestions for better tax savings before filing",
          "Personalized support at every step"
        ].map((text, idx) => (
          <div key={idx} className="flex items-start gap-2">

            <strong className="text-xl ">{text}</strong>
          </div>
        ))}
      </div>
    ),
    cta: "Get Started Now",
    headerLeft: "Expert suggestions for better tax savings before filing",
    bgColor: "bg-gradient-to-br from-blue-100 via-indigo-50 to-indigo-200",
    textColor: "text-blue-900",
    accent: "bg-blue-500",
  },
  {
    id: 2,
    title: "100% Filing Assurance",
    subtitle: "",
    description: (
      <div className="p-4 rounded-md space-y-3 text-gray-700">
        {[
          "Guaranteed accurate ITR filing every year",
          "Dedicated tax expert assigned to your case",
        ].map((text, idx) => (
          <div key={idx} className="flex items-start gap-2">

            <strong className="text-xl">{text}</strong>
          </div>
        ))}
      </div>
    ),
    cta: "File with Confidence",
    headerLeft: "Same-day resolution of all queries",
    bgColor: "bg-gradient-to-br from-green-100 via-emerald-50 to-emerald-200",
    textColor: "text-green-900",
    accent: "bg-green-500",
  },
  {
    id: 3,
    title: "Customized Plans for Every Income Group",
    subtitle: "",
    description: (
      <div className="p-4 rounded-md space-y-3 text-gray-700">
        {[
          "Plans starting from just ₹299 – suitable for all income categories",
          "No Hidden Charges – full transparency",
        ].map((text, idx) => (
          <div key={idx} className="flex items-start gap-2">

            <strong className="text-xl">{text}</strong>
          </div>
        ))
        }
      </div >
    ),
    cta: "See My Plan",
    headerLeft: "Flat 10% discount on all customized plans",
    bgColor: "bg-gradient-to-br from-purple-100 via-violet-50 to-violet-200",
    textColor: "text-purple-900",
    accent: "bg-purple-500",
  },
  {
    id: 4,
    title: "Hire Your Personal CA Team",
    subtitle: "Starting @ ₹989",
    description: (
      <div className=" p-4 rounded-md space-y-3 text-gray-700">
        {[
          "CA-Assisted ITR Filing",
          "100% Satisfaction Guarantee – or full fee refund within 30 days",
          "Free assistance with Income Tax notices, departmental queries & related litigation**",
        ].map((text, idx) => (
          <div key={idx} className="flex items-start gap-2">

            <strong className="text-xl">{text}</strong>
          </div>
        ))}
      </div>
    ),
    cta: "Book Your eCA Now",
    headerLeft: "Post-filing support for up to 3 years",
    bgColor: "bg-gradient-to-br from-orange-100 via-amber-50 to-amber-200",
    textColor: "text-orange-900",
    accent: "bg-orange-500",
  },
  {
    id: 5,
    title: "Happy Clients, Real Results",
    subtitle: "",
    description: (
      <div className="p-4 rounded-md space-y-3 text-gray-700">
        {[
          "Dedicated Customer Support Team",
          "Personalized Client Relationship Management",
          "Expert handling to prevent Income Tax notices",
          "100% Client Satisfaction Rate",
          "Tax comparison between Old vs. New Regime",
        ].map((text, idx) => (
          <div key={idx} className="flex items-start gap-2">

            <strong className="text-xl ">{text}</strong>
          </div>
        ))}
      </div>
    ),
    cta: "See What They're Saying",
    headerLeft: "Special discounts and exclusive offers for new clients",
    bgColor: "bg-gradient-to-br from-yellow-100 via-amber-50 to-yellow-200",
    textColor: "text-yellow-900",
    accent: "bg-yellow-500",
  },
  {
    id: 6,
    title: "Exclusive Deals & Promotions",
    subtitle: "Limited Time Offers - Save Big on ITR Filing",
    description: (
      <div className=" p-4 rounded-md space-y-2 text-sm text-gray-800">
        {[
          ["₹399", "For first-time ITR filers (Salary + 1 House Property + Other Income)"],
          ["₹799", "For first-time ITR filers (Salary + 1 House Property + Capital Gains + Other Income)"],
          // ["10% Referral Bonus", "on every ITR filed through your reference"],
          ["Special offers for Senior Citizens", "including Home Visit & Priority Support"]
        ].map(([label, desc], idx) => (
          <div key={idx} className="flex items-start gap-2">

            <span>
              <strong className="text-xl  ">{label}-{desc}</strong>
            </span>
          </div>
        ))
        }
      </div >
    ),
    cta: "View Deals & Promotions",
    headerLeft: "10% Referral Bonus on every ITR filed through your reference",
    bgColor: "bg-gradient-to-br from-red-100 via-pink-50 to-pink-200",
    textColor: "text-red-900",
    accent: "bg-red-500",
  },
];


// Animation variants for different slider types
const sliderVariants = {
  // Type 1: Horizontal slide
  horizontal: {
    enter: (direction) => ({
      x: direction > 0 ? 1000 : -1000,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (direction) => ({
      x: direction < 0 ? 1000 : -1000,
      opacity: 0,
    }),
  },

  // Type 2: Vertical slide
  vertical: {
    enter: (direction) => ({
      y: direction > 0 ? 500 : -500,
      opacity: 0,
    }),
    center: {
      y: 0,
      opacity: 1,
    },
    exit: (direction) => ({
      y: direction < 0 ? 500 : -500,
      opacity: 0,
    }),
  },

  // Type 3: Fade and scale
  fade: {
    enter: {
      scale: 0.9,
      opacity: 0,
    },
    center: {
      scale: 1,
      opacity: 1,
    },
    exit: {
      scale: 1.1,
      opacity: 0,
    },
  },
}

// Text animation variants
const textVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: (custom) => ({
    opacity: 1,
    y: 0,
    transition: { delay: custom * 0.2, duration: 0.5 },
  }),
}

// Button animation variants
const buttonVariants = {
  initial: { scale: 1 },
  hover: {
    scale: 1.05,
    boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)",
    transition: {
      type: "spring",
      stiffness: 400,
      damping: 10,
    },
  },
  tap: { scale: 0.95 },
}

// Icon animation variants
const iconVariants = {
  initial: { rotate: 0, scale: 1 },
  animate: {
    rotate: [0, 10, -10, 0],
    scale: [1, 1.1, 1],
    transition: {
      duration: 3,
      repeat: Number.POSITIVE_INFINITY,
      repeatType: "reverse",
    },
  },
}

export default function TaxSlider() {
  const navigate = useNavigate()
  const [currentSlide, setCurrentSlide] = useState(0)
  const [direction, setDirection] = useState(0)
  const [sliderType, setSliderType] = useState("horizontal")
  const isMobile = window.innerWidth < 768

  const nextSlide = () => {
    setDirection(1)
    setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1))
  }

  const prevSlide = () => {
    setDirection(-1)
    setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1))
  }

  // Auto-advance slides and cycle through slider types
  useEffect(() => {
    const timer = setTimeout(() => {
      nextSlide()

      // Change slider type every 2 slides
      if (currentSlide % 2 === 0) {
        setSliderType((prev) => {
          if (prev === "horizontal") return "vertical"
          if (prev === "vertical") return "fade"
          return "horizontal"
        })
      }
    }, 12000)

    return () => clearTimeout(timer)
  }, [currentSlide])
  const handleNavigate = (value) => {
    switch (value) {
      case "Get Started Now":
        return handleAuthenticatedNavigation(navigate, '/SignIn');

      case "See My Plan":
        return scroller.scrollTo('planSection', {
          duration: 800,
          delay: 0,
          smooth: 'easeInOutQuart'
        });

      case "See What They're Saying":
        return scroller.scrollTo('userReviewSection', {
          duration: 800,
          delay: 0,
          smooth: 'easeInOutQuart'
        });

      case "File with Confidence":
        return scroller.scrollTo('filingGuaranteeSection', {
          duration: 800,
          delay: 0,
          smooth: 'easeInOutQuart'
        });

      case "Book Your eCA Now":
        return handleAuthenticatedNavigation(navigate, '/contact');

      case "View Deals & Promotions":
        return scroller.scrollTo('PromotionCard', {
          duration: 800,
          delay: 0,
          smooth: 'easeInOutQuart'
        });

      default:
        return;
    }
  };

  return (
    <div className="w-full mx-auto mt-[50px]">
      <div className="relative overflow-hidden rounded-2xl shadow md:h-[70vh]">
        {/* Slider Type Indicator */}
        <div className="absolute top-4 right-4 z-20 bg-white/80 px-3 py-1 rounded-full text-sm font-medium text-gray-700">
          {sliderType === "horizontal"
            ? "Horizontal Slide"
            : sliderType === "vertical"
              ? "Vertical Slide"
              : "Fade & Scale"}
        </div>

        <AnimatePresence initial={false} custom={direction} mode="wait">
          <motion.div
            key={currentSlide}
            custom={direction}
            variants={sliderVariants[sliderType]}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{
              x: { type: "spring", stiffness: 300, damping: 30 },
              y: { type: "spring", stiffness: 300, damping: 30 },
              opacity: { duration: 0.5 },
              scale: { duration: 0.5 },
            }}
            className={cn(
              "w-full h-full bg-gradient-to-br p-8 md:p-12 flex flex-col md:flex-row items-center justify-center",
              slides[currentSlide].bgColor,
            )}
          >
            {/* Image/Icon Section */}
            <div
              className={cn(
                "flex-1 flex justify-center items-center p-8 h-full",
                currentSlide % 2 === 0 ? "md:order-1" : "md:order-2",
              )}
            >
              <div className="relative">
                {/* Animated background glow */}
                <motion.div
                  className="absolute -inset-8 rounded-full blur-xl"
                  initial={{ opacity: 0.5, background: "rgba(255,255,255,0.3)" }}
                  animate={{
                    opacity: [0.3, 0.7, 0.3],
                    scale: [1, 1.1, 1],
                    background: [
                      "rgba(255,255,255,0.3)",
                      `rgba(${currentSlide * 50}, ${255 - currentSlide * 30}, 255, 0.4)`,
                      "rgba(255,255,255,0.3)",
                    ],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Number.POSITIVE_INFINITY,
                    repeatType: "reverse",
                  }}
                />

                {/* Icon container */}
                <motion.div
                  style={{ background: slides[currentSlide].bgColor }}
                  className={`relative bg- px-6 text-xl md:text-xl py-3 rounded-xl shadow-md border  border-gray-200 text-center text-gray-800  font-bold  tracking-wide hover:shadow-xl transition-shadow duration-300`}
                  variants={iconVariants}
                  initial="initial"
                  animate="animate"
                >
                  {slides[currentSlide].headerLeft}
                </motion.div>


                {/* Decorative elements */}
                <motion.div
                  className={`absolute -top-6 -right-6 w-10 h-10 rounded-full ${slides[currentSlide].accent}`}
                  animate={{
                    y: [0, -15, 0],
                    x: [0, 10, 0],
                    scale: [1, 1.2, 1],
                  }}
                  transition={{
                    duration: 4,
                    repeat: Number.POSITIVE_INFINITY,
                    repeatType: "reverse",
                  }}
                />

                <motion.div
                  className="absolute top-1/2 -right-10 w-6 h-6 rounded-full bg-white"
                  animate={{
                    y: [0, 20, 0],
                    x: [0, 15, 0],
                    scale: [1, 0.8, 1],
                  }}
                  transition={{
                    duration: 5,
                    repeat: Number.POSITIVE_INFINITY,
                    repeatType: "reverse",
                  }}
                />

                <motion.div
                  className={`absolute -bottom-8 -left-6 w-8 h-8 rounded-full ${slides[currentSlide].accent}`}
                  animate={{
                    y: [0, 10, 0],
                    x: [0, -10, 0],
                    scale: [1, 1.3, 1],
                  }}
                  transition={{
                    duration: 3.5,
                    repeat: Number.POSITIVE_INFINITY,
                    repeatType: "reverse",
                  }}
                />

                <motion.div
                  className="absolute -bottom-4 right-0 w-4 h-4 rounded-full bg-white"
                  animate={{
                    y: [0, -10, 0],
                    x: [0, -5, 0],
                    scale: [1, 1.1, 1],
                  }}
                  transition={{
                    duration: 2.5,
                    repeat: Number.POSITIVE_INFINITY,
                    repeatType: "reverse",
                  }}
                />
              </div>
            </div>

            {/* Content Section */}
            <div
              className={cn(
                "flex-1 space-y-6 text-center md:text-left h-full flex flex-col justify-center",
                currentSlide % 2 === 0 ? "md:order-2" : "md:order-1",
              )}
            >
              <motion.div
                className="space-y-2"
                initial="hidden"
                animate="visible"
                variants={{
                  hidden: { opacity: 0 },
                  visible: {
                    opacity: 1,
                    transition: {
                      staggerChildren: 0.2,
                      delayChildren: 0.3,
                    },
                  },
                }}
              >
                <motion.h2
                  className={cn(" text-2xl font-bold", slides[currentSlide].textColor)}
                  variants={textVariants}
                  custom={0}
                >
                  {slides[currentSlide].title}
                </motion.h2>

                <motion.h3
                  className="text-3xl  font-semibold text-gray-800"
                  variants={textVariants}
                  custom={1}
                >
                  {slides[currentSlide].subtitle}
                </motion.h3>
              </motion.div>

              <motion.div
                className="text-gray-700 text-lg leading-relaxed"
                variants={textVariants}
                initial="hidden"
                animate="visible"
                custom={2}
              >
                {slides[currentSlide].description}
              </motion.div>

              <motion.div variants={buttonVariants} initial="initial" whileTap="tap">
                <Button className="mt-6 px-6 py-6 text-lg rounded-full bggreen hover:bg-teal-600 hover:text-white transition-all duration-300 hover:scale-105 hover:shadow-xl" onClick={() => handleNavigate(slides[currentSlide].cta)}>
                  {slides[currentSlide].cta}
                  <motion.span
                    animate={{ x: [0, 5, 0] }}
                    transition={{ repeat: Number.POSITIVE_INFINITY, duration: 1.5 }}
                  >
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </motion.span>
                </Button>
              </motion.div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Navigation Buttons with animations */}
        <motion.button
          onClick={prevSlide}
          className="absolute left-1 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white p-1 cursor-pointer rounded-full  z-10"
          whileHover={{ scale: 1.1, backgroundColor: "rgba(255, 255, 255, 1)" }}
          whileTap={{ scale: 0.9 }}
          aria-label="Previous slide"
        >
          <ChevronLeft className="h-6 w-6 text-gray-800" />
        </motion.button>

        <motion.button
          onClick={nextSlide}
          className="absolute right-1 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white p-1 cursor-pointer rounded-full shadow-lg z-10"
          whileHover={{ scale: 1.1, backgroundColor: "rgba(255, 255, 255, 1)" }}
          whileTap={{ scale: 0.9 }}
          aria-label="Next slide"
        >
          <ChevronRight className="h-6 w-6 text-gray-800" />
        </motion.button>

        {/* Slide Indicators with animations */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex space-x-3 z-10">
          {slides.map((_, index) => (
            <motion.button
              key={index}
              onClick={() => {
                setDirection(index > currentSlide ? 1 : -1)
                setCurrentSlide(index)
              }}
              className={`h-3 rounded-full transition-all ${index === currentSlide ? `${slides[currentSlide].accent} w-10` : "bg-white/50 w-3"
                }`}
              whileHover={{ scale: 1.2 }}
              whileTap={{ scale: 0.9 }}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>

        {/* Slider Type Selector */}
        <div className="absolute bottom-4 right-4 flex space-x-2 z-10">
          <motion.button
            onClick={() => setSliderType("horizontal")}
            className={`p-2 rounded-full ${sliderType === "horizontal" ? "bg-white" : "bg-white/50"}`}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            aria-label="Horizontal slider"
          >
            <motion.div className="w-6 h-1 bg-gray-800 rounded-full" />
          </motion.button>

          <motion.button
            onClick={() => setSliderType("vertical")}
            className={`p-2 rounded-full ${sliderType === "vertical" ? "bg-white" : "bg-white/50"}`}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            aria-label="Vertical slider"
          >
            <motion.div className="w-1 h-6 bg-gray-800 rounded-full" />
          </motion.button>

          <motion.button
            onClick={() => setSliderType("fade")}
            className={`p-2 rounded-full ${sliderType === "fade" ? "bg-white" : "bg-white/50"}`}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            aria-label="Fade slider"
          >
            <motion.div className="w-4 h-4 bg-gray-800 rounded-full" />
          </motion.button>
        </div>
      </div>
    </div>
  )
}
