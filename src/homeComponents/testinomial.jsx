"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ChevronLeft, ChevronRight, Quote } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Element } from "react-scroll"


const testimonials = [
  {
    id: 1,
    name: "Mahendra Singh",
    role: "Satisfied Client",
    image: "/placeholder.svg?height=80&width=80",
    quote: "Finally found a tax filing service that speaks my language. Quick, creative, and completely hassle-free!",
    rating: 5,
  },
  {
    id: 2,
    name: "Satya Prakash",
    role: "Professional",
    image: "/placeholder.svg?height=80&width=80",
    quote: "They handled my Form-16 and rental income without any confusion. Very professional team.",
    rating: 4,
  },
  {
    id: 3,
    name: "Sapna",
    role: "Tax Planning Client",
    image: "/placeholder.svg?height=80&width=80",
    quote: "They didn't just file my return—they explained tax planning for the entire year. Worth every rupee!",
    rating: 5,
  },
  {
    id: 4,
    name: "Sumit Gupta",
    role: "Multi-Account Holder",
    image: "/placeholder.svg?height=80&width=80",
    quote: "I had multiple accounts and documents, but they sorted it all patiently. Filing was smooth.",
    rating: 4,
  },
  {
    id: 5,
    name: "Annapurna Gupta",
    role: "Freelancer",
    image: "/placeholder.svg?height=80&width=80",
    quote: "As a freelancer, I was confused between ITR-1 and ITR-4. Their expert guided me perfectly. Filing done in 2 hours.",
    rating: 5,
  },
  {
    id: 6,
    name: "Pranjal Tiwari",
    role: "Finance Professional",
    image: "/placeholder.svg?height=80&width=80",
    quote: "Even being from finance background, I preferred expert filing for accuracy. Great service and great speed.",
    rating: 5,
  },
  {
    id: 7,
    name: "Govind Singh",
    role: "Budget-Conscious Client",
    image: "/placeholder.svg?height=80&width=80",
    quote: "They charged less but gave premium support. Also helped my colleagues file on time. Good initiative!",
    rating: 4,
  },
  {
    id: 8,
    name: "Preeti Gupta",
    role: "Online Support User",
    image: "/placeholder.svg?height=80&width=80",
    quote: "The online support was fast and the filing was done without any single error. Great experience.",
    rating: 5,
  },
  {
    id: 9,
    name: "Santosh Kumar Gupta",
    role: "Organized Client",
    image: "/placeholder.svg?height=80&width=80",
    quote: "They even reminded me before the deadline. Super organized and efficient service.",
    rating: 5,
  },
  {
    id: 10,
    name: "Veerendra Singh",
    role: "Non-Tech Savvy Client",
    image: "/placeholder.svg?height=80&width=80",
    quote: "I'm not tech-savvy, but they guided me step by step over a phone call. Filing done in 30 minutes!",
    rating: 4,
  },
  {
    id: 11,
    name: "Kanti Gupta",
    role: "Small Business Owner",
    image: "/placeholder.svg?height=80&width=80",
    quote: "Never thought ITR-4 filing could be this easy. Their process is well made for small business owners like me.",
    rating: 5,
  },
  {
    id: 12,
    name: "Sushma Verma",
    role: "Trusted Client",
    image: "/placeholder.svg?height=80&width=80",
    quote: "Prompt response and solid documentation. I trust them completely with my annual filing.",
    rating: 4,
  },
  {
    id: 13,
    name: "Rajendra Kumar Soni",
    role: "WhatsApp User",
    image: "/placeholder.svg?height=80&width=80",
    quote: "Loved how simple the entire thing was. I just shared WhatsApp docs and got the return copy next day!",
    rating: 5,
  },
  {
    id: 14,
    name: "Vandana Devi Saini",
    role: "Refund Recipient",
    image: "/placeholder.svg?height=80&width=80",
    quote: "Even though I don't earn much, they treated my case with priority. Got refund too!",
    rating: 4,
  },
  {
    id: 15,
    name: "KESHRIMAL TARSOLIYA",
    role: "Returning Client",
    image: "/placeholder.svg?height=80&width=80",
    quote: "Affordable, polite, and very helpful staff. I'll surely come back next year.",
    rating: 5,
  },
  {
    id: 16,
    name: "Jay Veer Singh",
    role: "First-Time User",
    image: "/placeholder.svg?height=80&width=80",
    quote: "Filing my ITR with Tax File India was super easy! Got guidance at every step. Filing was done within a day.",
    rating: 5,
  },
  {
    id: 17,
    name: "Sachin Yadav",
    role: "Tax Savings Client",
    image: "/placeholder.svg?height=80&width=80",
    quote: "Very professional team. They helped me with deductions and saved more tax than I expected. Slight delay in response during peak time.",
    rating: 4,
  },
  {
    id: 18,
    name: "Shri Krishan Saini",
    role: "First-Time Filer",
    image: "/placeholder.svg?height=80&width=80",
    quote: "I never filed taxes myself before. These guys handled everything, even GST and audit support. Highly recommended!",
    rating: 5,
  },
  {
    id: 19,
    name: "Anita Gupta",
    role: "Budget Client",
    image: "/placeholder.svg?height=80&width=80",
    quote: "Easy and affordable. Paid just ₹499 and they filed everything perfectly. I just had to upload my Form-16.",
    rating: 4,
  },
  {
    id: 20,
    name: "Anuradha Niranjan",
    role: "Compliance Client",
    image: "/placeholder.svg?height=80&width=80",
    quote: "Didn't know I had to file ITR. They explained everything clearly and made sure I was compliant.",
    rating: 5,
  },
  {
    id: 21,
    name: "Supriya Gupta",
    role: "Pension Client",
    image: "/placeholder.svg?height=80&width=80",
    quote: "I was worried about pension tax details. Their expert team sorted it out patiently and clearly.",
    rating: 4,
  },
  {
    id: 22,
    name: "Sanjeev Kumar Gupta",
    role: "GST & ITR Client",
    image: "/placeholder.svg?height=80&width=80",
    quote: "Quick, responsive, and budget-friendly. Even helped me register my GST and file ITR-4 with zero hassle.",
    rating: 5,
  },
  {
    id: 23,
    name: "Raghvendra Singh",
    role: "Digital-First Client",
    image: "/placeholder.svg?height=80&width=80",
    quote: "Filing ITR used to feel complicated. Now it's like ordering food online. Thank you for making it stress-free!",
    rating: 5,
  },
  {
    id: 24,
    name: "Sampat Devi",
    role: "Regular Updates Client",
    image: "/placeholder.svg?height=80&width=80",
    quote: "Good service overall. I received regular updates on filing status. Just one call and everything was done.",
    rating: 4,
  },
  {
    id: 25,
    name: "Sunita Devi",
    role: "Secure Process Client",
    image: "/placeholder.svg?height=80&width=80",
    quote: "The process was simple and secure. No hidden charges. I liked how they explained each step.",
    rating: 5,
  },
  {
    id: 26,
    name: "KRISHNA KUMAR GUPTA",
    role: "ITR-4 Client",
    image: "/placeholder.svg?height=80&width=80",
    quote: "They helped me file ITR-4 and also advised on deductions I didn't know about. Definitely worth it.",
    rating: 4,
  },
  {
    id: 27,
    name: "Annapurna Gupta",
    role: "ITR-3 Client",
    image: "/placeholder.svg?height=80&width=80",
    quote: "Great team! Helped with ITR-3 filing and also future tax planning. Definitely my go-to tax experts.",
    rating: 5,
  },
  {
    id: 28,
    name: "DEVENDRA SINGH",
    role: "24-Hour Filing Client",
    image: "/placeholder.svg?height=80&width=80",
    quote: "Filed my return within 24 hours. Excellent customer care, even on WhatsApp. Keep it up!",
    rating: 4,
  },
  {
    id: 29,
    name: "SHYAM MISHRA",
    role: "Professional Service Client",
    image: "/placeholder.svg?height=80&width=80",
    quote: "They handled everything with professionalism. Even shared a tax-saving guide for next year. Impressive!",
    rating: 5,
  },
  {
    id: 30,
    name: "Dushyant Kumar",
    role: "Quick Filing Client",
    image: "/placeholder.svg?height=80&width=80",
    quote: "Affordable and smooth. I just filled a short form and their CA did the rest. Filing done in under 2 hours!",
    rating: 5,
  },
  {
    id: 31,
    name: "Vishwanath Singh",
    role: "WhatsApp Filing Client",
    image: "/placeholder.svg?height=80&width=80",
    quote: "Earlier I used to visit tax offices and wait for hours. Now I just share documents on WhatsApp and it's done. Excellent service!",
    rating: 5,
  },
  {
    id: 32,
    name: "Kunwar Sen Sharma",
    role: "Expense Management Client",
    image: "/placeholder.svg?height=80&width=80",
    quote: "They filed my ITR-4 with proper expense management. No CA ever explained it so clearly before!",
    rating: 4,
  },
  {
    id: 33,
    name: "VIJAY KUMAR JAYANT",
    role: "Zero Knowledge Client",
    image: "/placeholder.svg?height=80&width=80",
    quote: "Very supportive team. I had zero knowledge of tax but they handled everything patiently and helped me file properly.",
    rating: 5,
  },
  {
    id: 34,
    name: "Chandan Kumar Chaurasiya",
    role: "Budget-Friendly Client",
    image: "/placeholder.svg?height=80&width=80",
    quote: "Quick, budget-friendly, and tension-free. Loved their polite communication and timely filing updates.",
    rating: 4,
  },
  {
    id: 35,
    name: "ABHISHEK KUMAR",
    role: "Deduction Expert Client",
    image: "/placeholder.svg?height=80&width=80",
    quote: "They made sure I chose the right form and explained deductions too. Will file through them every year now.",
    rating: 5,
  },
  {
    id: 36,
    name: "Nitin Soni",
    role: "Interest Income Client",
    image: "/placeholder.svg?height=80&width=80",
    quote: "I was unaware about tax on interest income. Their guidance helped me avoid notice from IT Dept.",
    rating: 4,
  },
  {
    id: 37,
    name: "SHAILENDRA SINGH",
    role: "Digital-First Client",
    image: "/placeholder.svg?height=80&width=80",
    quote: "Incredible experience. Tax File India is truly digital-first. Great use of technology and human support.",
    rating: 5,
  },
  {
    id: 38,
    name: "TAYAB ALI",
    role: "Consultation Income Client",
    image: "/placeholder.svg?height=80&width=80",
    quote: "They helped me organize my consultation income and clinic expenses. Filing was smooth and well-documented.",
    rating: 4,
  },
  {
    id: 39,
    name: "GAURAV GUPTA",
    role: "Paperless Client",
    image: "/placeholder.svg?height=80&width=80",
    quote: "The best part? No paperwork or follow-ups. I uploaded my invoices and they did everything within 48 hours.",
    rating: 5,
  },
  {
    id: 40,
    name: "DILEEP KUMAR GUPTA",
    role: "Tax Education Client",
    image: "/placeholder.svg?height=80&width=80",
    quote: "They didn't just file my return, they taught me about tax saving options. Very helpful for women like me.",
    rating: 4,
  },
  {
    id: 41,
    name: "Sharad Srivastava",
    role: "Premium CA Support Client",
    image: "/placeholder.svg?height=80&width=80",
    quote: "Affordable service with premium CA support. Much better than trying to file on government portal myself.",
    rating: 5,
  },
  {
    id: 42,
    name: "Madan Babu Chaturvedi",
    role: "Multi-Source Income Client",
    image: "/placeholder.svg?height=80&width=80",
    quote: "I had multiple payment sources and they handled it all cleanly. My ITR-4 was filed in one go.",
    rating: 4,
  },
  {
    id: 43,
    name: "Anju Maurya",
    role: "Influencer Income Client",
    image: "/placeholder.svg?height=80&width=80",
    quote: "They knew exactly how to manage influencer income. Amazing clarity and zero confusion.",
    rating: 5,
  },
  {
    id: 44,
    name: "Kaushal Kishor Verma",
    role: "Refund Discovery Client",
    image: "/placeholder.svg?height=80&width=80",
    quote: "Got to know I was eligible for refund. They filed my ITR with simple instructions. Very kind and fast team.",
    rating: 4,
  },
  {
    id: 45,
    name: "Amit Kumar Prajapati",
    role: "Year-Round Support Client",
    image: "/placeholder.svg?height=80&width=80",
    quote: "Got professional service at budget price. Their reminders and year-round support is unmatched.",
    rating: 5,
  },
  {
    id: 46,
    name: "Ashish Bhatt",
    role: "TDS Refund Client",
    image: "/placeholder.svg?height=80&width=80",
    quote: "I had TDS deducted but didn't know how to claim it. These people helped me file and get a full refund.",
    rating: 5,
  },
  {
    id: 47,
    name: "Anita Srivastava",
    role: "Business Tax Client",
    image: "/placeholder.svg?height=80&width=80",
    quote: "Managing tax and business was tough, but their experts made it simple. Filing was done without stress.",
    rating: 4,
  },
  {
    id: 48,
    name: "NARAYAN DAS",
    role: "Pension & FD Client",
    image: "/placeholder.svg?height=80&width=80",
    quote: "They handled pension and fixed deposit income professionally. Filing was transparent and quick.",
    rating: 5,
  },
  {
    id: 49,
    name: "Manoj Bishwari",
    role: "Deadline Client",
    image: "/placeholder.svg?height=80&width=80",
    quote: "They kept in touch throughout the process and helped me file correctly before deadline. Appreciate the effort.",
    rating: 4,
  },
  {
    id: 50,
    name: "Ramesh Tanumal Chhugani",
    role: "Future Planning Client",
    image: "/placeholder.svg?height=80&width=80",
    quote: "Affordable and easy. They even explained which documents I'll need for next year's filing.",
    rating: 5,
  },
  {
    id: 51,
    name: "EKTA JESWANI",
    role: "Student Client",
    image: "/placeholder.svg?height=80&width=80",
    quote: "Even with limited earnings, they treated my file with full professionalism. Helpful for students.",
    rating: 4,
  },
  {
    id: 52,
    name: "Nidhi Gupta",
    role: "Rental Income Client",
    image: "/placeholder.svg?height=80&width=80",
    quote: "I had doubts about rental and warehouse income, but their tax filing was flawless.",
    rating: 5,
  },
  {
    id: 53,
    name: "Suresh Sriana",
    role: "Smooth Filing Client",
    image: "/placeholder.svg?height=80&width=80",
    quote: "Quick response and very supportive. Filing returns felt very smooth this year thanks to them.",
    rating: 5,
  },
  {
    id: 54,
    name: "Parvesh Khan",
    role: "Freelancer Client",
    image: "/placeholder.svg?height=80&width=80",
    quote: "Freelancer income, equipment bills, everything was considered. They helped me file like a pro.",
    rating: 5,
  },
  {
    id: 55,
    name: "Shubham Reja",
    role: "Form Confusion Client",
    image: "/placeholder.svg?height=80&width=80",
    quote: "I got confused between ITR-1 and ITR-2. They handled it all and filed my return in just one day.",
    rating: 4,
  },
  {
    id: 56,
    name: "Vinod Saini",
    role: "First-Time ITR Client",
    image: "/placeholder.svg?height=80&width=80",
    quote: "Didn't know I needed to file ITR, but they explained everything and guided me properly. Good people.",
    rating: 5,
  },
  {
    id: 57,
    name: "Rajeev Kumar Maurya",
    role: "Detailed Work Client",
    image: "/placeholder.svg?height=80&width=80",
    quote: "Very detailed work. They checked all income sources and filed my return without any error.",
    rating: 4,
  },
  {
    id: 58,
    name: "ISHWAR DAS RAJPUT",
    role: "Sunday Filing Client",
    image: "/placeholder.svg?height=80&width=80",
    quote: "Super fast service. I filed my return on a Sunday evening and got acknowledgment the same night!",
    rating: 5,
  },
  {
    id: 59,
    name: "Manju Johri",
    role: "Record Keeping Client",
    image: "/placeholder.svg?height=80&width=80",
    quote: "Affordable and accurate. They even told me how to keep records better for next year.",
    rating: 4,
  },
  {
    id: 60,
    name: "Suman Niranjan",
    role: "Home Business Client",
    image: "/placeholder.svg?height=80&width=80",
    quote: "I started a small home business and wasn't aware of taxes. Their help was genuine and timely.",
    rating: 5,
  },
  {
    id: 61,
    name: "Deepesh Singh",
    role: "Basic Documents Client",
    image: "/placeholder.svg?height=80&width=80",
    quote: "I got my return filed with basic documents and no headache. Great experience overall.",
    rating: 4,
  },
  {
    id: 62,
    name: "MEENA SAXENA",
    role: "Clear Communication Client",
    image: "/placeholder.svg?height=80&width=80",
    quote: "Loved the clear communication and quick resolution. Filing taxes felt easy for the first time!",
    rating: 5,
  },
  {
    id: 63,
    name: "Sanjeev Kumar Shukla",
    role: "GST & ITR Client",
    image: "/placeholder.svg?height=80&width=80",
    quote: "I got GST and ITR filing both done through them. Very reliable and responsive team.",
    rating: 4,
  },
  {
    id: 64,
    name: "Nidhi Pandey",
    role: "Confidence Building Client",
    image: "/placeholder.svg?height=80&width=80",
    quote: "Earlier I was scared of income tax filing, but now I'm confident thanks to their expert advice.",
    rating: 5,
  },
  {
    id: 65,
    name: "Neeraj Kumar Dwivedi",
    role: "Penalty Avoidance Client",
    image: "/placeholder.svg?height=80&width=80",
    quote: "Even with limited documents, they filed my return and helped me avoid a penalty. Highly recommended!",
    rating: 4,
  },
]
export default function TestimonialSlider() {
  const [current, setCurrent] = useState(0)
  const [autoplay, setAutoplay] = useState(true)

  useEffect(() => {
    if (!autoplay) return

    const interval = setInterval(() => {
      setCurrent((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1))
    }, 5000)

    return () => clearInterval(interval)
  }, [autoplay])

  const next = () => {
    setAutoplay(false)
    setCurrent((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1))
  }

  const prev = () => {
    setAutoplay(false)
    setCurrent((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1))
  }

  const goTo = (index) => {
    setAutoplay(false)
    setCurrent(index)
  }

  const variants = {
    enter: (direction) => ({
      x: direction > 0 ? 500 : -500,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (direction) => ({
      x: direction < 0 ? 500 : -500,
      opacity: 0,
    }),
  }

  const [direction, setDirection] = useState(1)

  const handleNext = () => {
    setDirection(1)
    next()
  }

  const handlePrev = () => {
    setDirection(-1)
    prev()
  }

  return (
    <Element name="userReviewSection">
      <section className="py-16 bg-white">
        <div className="container px-4 md:px-6 mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">What Our Clients Say</h2>
            <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
              Don't just take our word for it. Here's what people across India are saying about our tax filing service.
            </p>
          </motion.div>

          <div className="relative max-w-4xl mx-auto">
            <div className="overflow-hidden rounded-2xl bg-[#E0F2F1] p-8 md:p-12 relative">
              <motion.div
                className="absolute top-6 left-6 text-[#0F766E] opacity-20"
                initial={{ scale: 0, rotate: -20 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ duration: 0.5 }}
              >
                <Quote size={60} />
              </motion.div>

              <AnimatePresence custom={direction} mode="wait">
                <motion.div
                  key={current}
                  custom={direction}
                  variants={variants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  className="relative z-10"
                >
                  <div className="flex flex-col md:flex-row items-center md:items-start gap-6">
                    <motion.div whileHover={{ scale: 1.05 }} className="flex-shrink-0">
                      <img
                        src={testimonials[current].image || "/placeholder.svg"}
                        alt={testimonials[current].name}
                        className="w-20 h-20 rounded-full border-4 border-white shadow-md object-cover"
                      />
                    </motion.div>
                    <div className="flex-1">
                      <p className="text-lg md:text-xl text-gray-700 italic mb-6">"{testimonials[current].quote}"</p>
                      <div className="flex flex-col md:flex-row md:items-center justify-between">
                        <div>
                          <h4 className="text-xl font-bold text-gray-900">{testimonials[current].name}</h4>
                          <p className="text-[#0F766E]">{testimonials[current].role}</p>
                        </div>
                        <div className="flex mt-3 md:mt-0">
                          {[...Array(5)].map((_, i) => (
                            <motion.svg
                              key={i}
                              xmlns="http://www.w3.org/2000/svg"
                              width="20"
                              height="20"
                              viewBox="0 0 24 24"
                              fill={i < testimonials[current].rating ? "#0F766E" : "none"}
                              stroke={i < testimonials[current].rating ? "#0F766E" : "#CBD5E0"}
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              initial={{ opacity: 0, y: 10 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ delay: 0.3 + i * 0.1 }}
                              className="mr-1"
                            >
                              <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                            </motion.svg>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>

              <div className="absolute top-1/2 -translate-y-1/2 left-0 z-20">
                <Button
                  size="icon"
                  variant="outline"
                  onClick={handlePrev}
                  className="rounded-full bg-white border-[#0F766E] text-[#0F766E] hover:bg-[#0F766E] hover:text-white h-10 w-10 md:h-8 md:w-8 shadow-md ml-1"
                >
                  <ChevronLeft className="h-1 w-1" />
                  <span className="sr-only">Previous</span>
                </Button>
              </div>

              <div className="absolute top-1/2 -translate-y-1/2 right-0 z-20">
                <Button
                  size="icon"
                  variant="outline"
                  onClick={handleNext}
                  className="rounded-full bg-white border-[#0F766E] text-[#0F766E] hover:bg-[#0F766E] hover:text-white h-10 w-10 md:h-8 md:w-8 shadow-md mr-2"
                >
                  <ChevronRight className="h-3 w-3" />
                  <span className="sr-only">Next</span>
                </Button>
              </div>
            </div>

            <div className="flex justify-center mt-6 space-x-2">
              {testimonials.map((_, index) => (
                <motion.button
                  key={index}
                  onClick={() => goTo(index)}
                  className={`w-3 h-3 rounded-full ${current === index ? "bg-[#0F766E]" : "bg-gray-300"}`}
                  whileHover={{ scale: 1.2 }}
                  whileTap={{ scale: 0.9 }}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: index * 0.1 }}
                />
              ))}
            </div>
          </div>
        </div>
      </section>
    </Element>
  )
}