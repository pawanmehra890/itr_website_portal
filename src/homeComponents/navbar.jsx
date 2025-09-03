"use client"

import { useEffect, useState } from "react"
import { motion, useAnimate, useScroll, useTransform } from "framer-motion"
import { ChevronDown, LogOut, Menu, Settings, User, User2, X } from 'lucide-react'
import { useLocation } from "react-router-dom"


import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { Link, useNavigate } from "react-router-dom"
import { getStorageValue } from "../interceptor/local.js"

export default function Header() {

  const token = getStorageValue('accessToken')
  const name = getStorageValue('name')
  console.log(name)

  const location = useLocation()
  const navigate = useNavigate()
  const [isOpen, setIsOpen] = useState(false);

  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [activeTab, setActiveTab] = useState("login")
  const { scrollY } = useScroll()
  useEffect(() => {
    setIsOpen(false)
  }, [navigate])

  const headerHeight = useTransform(scrollY, [0, 100], ["4rem", "3.5rem"])
  const logoSize = useTransform(scrollY, [0, 100], ["2rem", "1.5rem"])
  const logoTextSize = useTransform(scrollY, [0, 100], ["1.25rem", "1rem"])
  const headerBg = useTransform(
    scrollY,
    [0, 100],
    ["rgba(255, 255, 255, 0.8)", "rgba(255, 255, 255, 0.95)"]
  )
  const headerShadow = useTransform(
    scrollY,
    [0, 100],
    ["0 0 0 rgba(0,0,0,0)", "0 4px 20px rgba(0,0,0,0.1)"]
  )

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen)
  }

  const serviceItems = [
    { icon: <User className="mr-2 h-4 w-4" />, label: "Tax Filing", href: "/services/tax-filing" },
    { icon: <Settings className="mr-2 h-4 w-4" />, label: "ITR Filing", href: "/services/itr-filing" },
    { icon: <LogOut className="mr-2 h-4 w-4" />, label: "GST Filing", href: "/services/gst-filing" }
  ]

  const authItems = token
    ? [
      { icon: <User className="h-4 w-4" />, label: "My Profile", link: 'TaxFileDashboard' }
    ]
    : [];
  console.log(authItems, 'authItems')

  useEffect(() => {
    setActiveTab(null)

  }, [navigate])
  return (
    <>
      <motion.header
        className="fixed top-0 left-0 right-0 z-50 w-full border-b backdrop-blur-sm"
        style={{
          height: headerHeight,
          backgroundColor: headerBg,
          boxShadow: headerShadow
        }}
      >
        <div className="container mx-auto h-full flex items-center justify-between px-4">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">

            <motion.span className="font-bold flex items-center">
              <img src="/logo1.png" alt="logo" className="w-[200px]" />
            </motion.span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex md:items-center md:gap-4">
            <nav className="flex items-center space-x-1">
              <Link
                to="/"
                className={cn(
                  "rounded-md px-3 py-2 text-sm font-medium hover:bg-gray-100 hover:scale-105 transition-all duration-300",
                  location.pathname === "/" ? "bg-[#0F766E] text-white" : ""
                )}
              >
                Home
              </Link>
              <Link
                to="/about"
                className={cn(
                  "rounded-md px-3 py-2 text-sm font-medium hover:bg-gray-100 hover:scale-105 transition-all duration-300",
                  location.pathname === "/about" ? "bg-[#0F766E] text-white" : ""
                )}
              >
                About Us
              </Link>
              <Link
                to="/gallery"
                className={cn(
                  "rounded-md px-3 py-2 text-sm font-medium hover:bg-gray-100 hover:scale-105 transition-all duration-300",
                  location.pathname === "/gallery" ? "bg-[#0F766E] text-white" : ""
                )}
              >
                Gallery
              </Link>
              <Link
                to="/contact"
                className={cn(
                  "rounded-md px-3 py-2 text-sm font-medium hover:bg-gray-100 hover:scale-105 transition-all duration-300",
                  location.pathname === "/contact" ? "bg-[#0F766E] text-white" : ""
                )}
              >
                Contact Us
              </Link>

              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Link to='/service' className="">
                    <button
                      variant="ghost"
                      className={cn(
                        "rounded-md px-3 py-2 text-sm font-medium hover:bg-gray-100 hover:scale-105 transition-all duration-300",
                        location.pathname === "/service" ? "bg-[#0F766E] text-white" : ""
                      )}
                    >
                      Services
                    </button>
                  </Link>
                </DropdownMenuTrigger>

              </DropdownMenu>
            </nav>

            {/* Login Dropdown */}
            <DropdownMenu open={isOpen} onOpenChange={setIsOpen}>
              <DropdownMenuTrigger asChild>
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  {
                    !token ? (
                      <>
                        <Button
                          variant="default"
                          className="rounded-full bg-[#0F766E] hover:bg-teal-600 hover:text-white"
                        >
                          Login <ChevronDown className="ml-1 h-4 w-4" />
                        </Button>
                      </>
                    ) : (
                      <>
                        <div className="flex items-center gap-2 ">
                          <User2 className="cursor-pointer" />
                          <p className="cursor-pointer">
                            {
                              localStorage.getItem('name')
                            }
                          </p>
                        </div>
                      </>
                    )
                  }

                </motion.div>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-56 p-0" align="end">
                {
                  !token && (
                    <>
                      <div className="flex border-b">
                        <Link to='/SignIn' >
                          <button className={cn("flex-1 px-4 py-2 text-center font-medium transition-all duration-300 hover:scale-105", activeTab === "login" ? "bg-[#0284C7] text-white" : "bg-white text-[#0284C7]")} onClick={() => setActiveTab("login")}>  Login</button></Link>
                        <Link to='/SignupForm'>           <button className={cn("flex-1 px-4 py-2 text-center font-medium transition-all duration-300 hover:scale-105", activeTab === "signup" ? "bg-[#0284C7] text-white" : "bg-white text-[#0284C7]")} onClick={() => setActiveTab("signup")}>Sign Up </button></Link>
                      </div>
                    </>
                  )
                }

                <div className="py-1">

                  {authItems.map((item, index) => (
                    <DropdownMenuItem key={index}>
                      <Link to={`${item?.link}`}>
                        <span className="flex items-center gap-2">
                          {item.icon}
                          {item.label}
                        </span>
                      </Link>
                    </DropdownMenuItem>
                  ))}
                </div>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>

          {/* Mobile Menu Button */}
          <motion.button
            className="md:hidden"
            onClick={toggleMenu}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </motion.button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <motion.div
            className="md:hidden border-t bg-white"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="space-y-1 px-4 py-3">
              <Link
                to="/"
                className={cn(
                  "block rounded-md px-3 py-2 text-base font-medium hover:bg-gray-100 hover:scale-105 transition-all duration-300",
                  location.pathname === "/" ? "bg-[#0F766E] text-white" : ""
                )}
              >
                Home
              </Link>
              <Link
                to="/about"
                className={cn(
                  "block rounded-md px-3 py-2 text-base font-medium hover:bg-gray-100 hover:scale-105 transition-all duration-300",
                  location.pathname === "/about" ? "bg-[#0F766E] text-white" : ""
                )}
              >
                About Us
              </Link>
              <Link
                to="/gallery"
                className={cn(
                  "block rounded-md px-3 py-2 text-base font-medium hover:bg-gray-100 hover:scale-105 transition-all duration-300",
                  location.pathname === "/gallery" ? "bg-[#0F766E] text-white" : ""
                )}
              >
                Gallery
              </Link>
              <Link
                to="/contact"
                className={cn(
                  "block rounded-md px-3 py-2 text-base font-medium hover:bg-gray-100 hover:scale-105 transition-all duration-300",
                  location.pathname === "/contact" ? "bg-[#0F766E] text-white" : ""
                )}
              >
                Contact Us
              </Link>

              {/* Mobile Services */}
              <div className="py-2">

                <div className={cn(
                  "block px-3 py-2 text-base font-medium",
                  location.pathname === "/service" ? "bg-[#0F766E] text-white rounded-md" : ""
                )}>
                  <Link to='/service'>
                    Services
                  </Link>
                </div>

              </div>

              {/* Mobile Auth */}
              <div className="mt-3 rounded-md border">
                {
                  !token ? (
                    <>
                      <div className="flex border-b justify-between">
                        <Link to={'/SignIn'}>
                          <button className={cn("flex-1 px-4 py-2 text-center font-medium transition-all duration-300 hover:scale-105", activeTab === "login" ? "bg-[#0284C7] text-white" : "bg-white text-[#0284C7]")} onClick={() => setActiveTab("login")}>Login</button>
                        </Link>
                        <Link to={'/SignupForm'}>
                          <button className={cn("flex-1 px-4 py-2 text-center font-medium transition-all duration-300 hover:scale-105", activeTab === "signup" ? "bg-[#0284C7] text-white" : "bg-white text-[#0284C7]")} onClick={() => setActiveTab("signup")}>Sign Up</button>
                        </Link>
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="p-3 space-y-2">
                        {authItems.map((item, index) => (
                          <Link to={`${item?.link}`}>

                            <div key={index} className="flex items-center rounded-md px-2 py-1 text-sm hover:bg-gray-100">
                              {item.icon}
                              <span className="ml-2">{localStorage.getItem('name')}</span>
                            </div>
                          </Link>
                        ))}
                      </div>
                    </>
                  )
                }


              </div>
            </div>
          </motion.div>
        )}


      </motion.header>
      <a
        href="https://wa.me/917303166773"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-8 left-8 z-50 bg-[#25D366] p-3 rounded-full shadow-lg hover:scale-110 transition-transform"
        title="Chat on WhatsApp (+91 7303166773)"
      >
          <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6 text-white"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
          >
              <path d="M12 2C6.48 2 2 6.02 2 11.29c0 1.91.56 3.68 1.52 5.18L2 22l5.73-1.5c1.43.78 3.07 1.2 4.82 1.2 5.52 0 10-4.02 10-9.29S17.52 2 12 2zm0 16.29c-1.41 0-2.73-.38-3.84-1.05l-.27-.16-3.4.9.91-3.31-.18-.28A7.1 7.1 0 0 1 4.9 11.3c0-3.93 3.18-7.11 7.1-7.11s7.1 3.18 7.1 7.11c0 3.93-3.18 7.11-7.1 7.11zm4.05-5.21c-.22-.11-1.3-.64-1.5-.71-.2-.07-.34-.11-.48.11s-.55.71-.67.86c-.12.15-.25.17-.46.06-.67-.33-2.24-1.36-3.18-2.9-.24-.42.24-.39.69-1.31.07-.15.04-.28-.02-.39-.06-.11-.48-1.15-.65-1.58-.17-.43-.34-.37-.48-.38h-.41c-.14 0-.37.05-.56.26-.19.21-.74.72-.74 1.76s.76 2.05.87 2.19c.11.14 1.49 2.28 3.63 3.19.51.22.9.35 1.2.45.5.16.95.14 1.3.1.4-.05 1.25-.52 1.43-1.02.18-.5.18-.91.13-1.01-.05-.1-.19-.16-.41-.27z" />
          </svg>

      </a>

    </>
  )
}
