"use client"

import { useState } from "react"
import { ArrowRight, FileText, Shield, Calculator } from "lucide-react"
import { GalleryFilter } from "./FullGalleryPage"
import { Link } from "react-router-dom"

export default function FullGalleryPage() {
  const [filter, setFilter] = useState("all")

  // Filter gallery items based on selected category
  const filteredItems = filter === "all" ? galleryItems : galleryItems.filter((item) => item.category === filter)

  // Extract unique categories for filter buttons
  const categories = [...new Set(galleryItems.map((item) => item.category))]

  return (
    <div className="min-h-screen py-12 px-4 md:px-6 lg:px-8 bg-gray-50 mt-[50px]">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold textblue mb-4">Our Service Gallery</h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Browse through our comprehensive range of income tax return filing services designed for individuals and
            businesses.
          </p>
        </div>

        {/* Filter Component */}
        <GalleryFilter categories={categories} onFilterChange={setFilter} />

        {/* Masonry Gallery Grid */}
        <div className="masonry-gallery">
          {filteredItems.map((item, index) => (
            <div key={index} className={`gallery-item ${item.size || "medium"}`}>
              <div className="relative h-full w-full overflow-hidden rounded-lg shadow-md group">
                <img
                  src={item.image || "/placeholder.svg"}
                  alt={item.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />

                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                  <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                    <div className="flex items-center gap-2 mb-2">
                      {item.icon}
                      <h3 className="font-semibold text-xl text-white">{item.title}</h3>
                    </div>
                    <p className="text-white/90 mb-4 text-sm md:text-base">{item.description}</p>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-teal-300 bg-teal-900/50 px-3 py-1 rounded-full">
                        {item.category}
                      </span>
                      <Link
                        href={item.link}
                        className="inline-flex items-center text-white bg-teal-600/80 hover:bg-teal-600 px-4 py-2 rounded-full text-sm font-medium transition-colors"
                      >
                        View details <ArrowRight className="h-4 w-4 ml-1" />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

// Gallery items data with different sizes and categories
const galleryItems = [
  {
    title: "Individual ITR Filing",
    description: "Hassle-free income tax return filing for salaried individuals, professionals, and freelancers.",
    image: "/placeholder.svg?height=400&width=600",
    icon: <FileText className="h-5 w-5 text-teal-400" />,
    link: "/services/individual",
    size: "large",
    category: "Individual",
  },
  {
    title: "Business ITR Filing",
    description: "Comprehensive tax filing solutions for small businesses, startups, and enterprises.",
    image: "/placeholder.svg?height=300&width=400",
    icon: <Calculator className="h-5 w-5 text-teal-400" />,
    link: "/services/business",
    size: "medium",
    category: "Business",
  },
  {
    title: "Tax Planning",
    description: "Strategic tax planning services to help you minimize tax liability and maximize savings.",
    image: "/placeholder.svg?height=500&width=400",
    icon: <Shield className="h-5 w-5 text-teal-400" />,
    link: "/services/planning",
    size: "tall",
    category: "Planning",
  },
  {
    title: "GST Filing",
    description: "Simplified GST return filing and compliance services for businesses of all sizes.",
    image: "/placeholder.svg?height=300&width=500",
    icon: <FileText className="h-5 w-5 text-teal-400" />,
    link: "/services/gst",
    size: "wide",
    category: "Business",
  },
  {
    title: "TDS Returns",
    description: "Accurate and timely TDS return filing services for employers and businesses.",
    image: "/placeholder.svg?height=300&width=300",
    icon: <Calculator className="h-5 w-5 text-teal-400" />,
    link: "/services/tds",
    size: "small",
    category: "Business",
  },
  {
    title: "Tax Consultation",
    description: "Expert tax consultation services to address your specific tax-related queries and concerns.",
    image: "/placeholder.svg?height=400&width=600",
    icon: <Shield className="h-5 w-5 text-teal-400" />,
    link: "/services/consultation",
    size: "large",
    category: "Planning",
  },
  {
    title: "International Taxation",
    description: "Specialized tax services for NRIs and individuals with international income sources.",
    image: "/placeholder.svg?height=500&width=400",
    icon: <FileText className="h-5 w-5 text-teal-400" />,
    link: "/services/international",
    size: "tall",
    category: "Individual",
  },
  {
    title: "Corporate Tax Filing",
    description: "End-to-end corporate tax filing and compliance services for companies of all sizes.",
    image: "/placeholder.svg?height=300&width=500",
    icon: <Calculator className="h-5 w-5 text-teal-400" />,
    link: "/services/corporate",
    size: "wide",
    category: "Business",
  },
  {
    title: "Income Tax Notice Assistance",
    description: "Expert assistance in responding to income tax notices and resolving tax disputes.",
    image: "/placeholder.svg?height=400&width=400",
    icon: <Shield className="h-5 w-5 text-teal-400" />,
    link: "/services/notices",
    size: "medium",
    category: "Support",
  },
  {
    title: "Tax Saving Investments",
    description: "Guidance on tax-saving investment options to help you maximize your tax benefits.",
    image: "/placeholder.svg?height=350&width=500",
    icon: <Calculator className="h-5 w-5 text-teal-400" />,
    link: "/services/investments",
    size: "wide",
    category: "Planning",
  },
  {
    title: "Startup Tax Compliance",
    description: "Specialized tax compliance services for startups and early-stage businesses.",
    image: "/placeholder.svg?height=450&width=400",
    icon: <FileText className="h-5 w-5 text-teal-400" />,
    link: "/services/startup",
    size: "tall",
    category: "Business",
  },
  {
    title: "Senior Citizen Tax Filing",
    description: "Simplified tax filing services specially designed for senior citizens.",
    image: "/placeholder.svg?height=300&width=300",
    icon: <Shield className="h-5 w-5 text-teal-400" />,
    link: "/services/senior",
    size: "small",
    category: "Individual",
  },
]
