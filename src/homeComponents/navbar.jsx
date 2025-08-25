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
        className="fixed bottom-4 left-4 z-50 bg-[#25D366] p-3 rounded-full shadow-lg hover:scale-110 transition-transform"
        title="Chat on WhatsApp (+91 7303166773)"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-6 w-6 text-white"
          fill="currentColor"
          viewBox="0 0 32 32"
        >
          <path d="M19.11 17.24c-.29-.15-1.7-.84-1.97-.94-.26-.1-.46-.15-.65.14s-.75.94-.92 1.13c-.17.19-.34.22-.63.07s-1.23-.45-2.34-1.45c-.86-.76-1.44-1.69-1.61-1.97s-.02-.44.12-.59c.13-.14.29-.36.43-.54.15-.18.19-.3.29-.5.1-.2.05-.37-.02-.52-.07-.15-.65-1.57-.9-2.14-.24-.58-.49-.5-.67-.51h-.57c-.19 0-.5.07-.76.37s-1 1-1 2.43 1.02 2.82 1.16 3.02c.14.19 2.01 3.19 4.88 4.47.68.29 1.21.46 1.62.59.68.22 1.3.19 1.78.12.54-.08 1.7-.7 1.94-1.37.24-.67.24-1.24.17-1.37-.06-.13-.26-.21-.55-.36zM16.01 2.67c-7.38 0-13.34 5.96-13.34 13.34 0 2.36.61 4.55 1.69 6.48l-1.78 6.5 6.65-1.75c1.86.99 3.98 1.56 6.28 1.56 7.38 0 13.34-5.96 13.34-13.34S23.39 2.67 16.01 2.67zM16 26.91c-1.99 0-3.85-.54-5.44-1.48l-.39-.23-3.95 1.04 1.06-3.85-.25-.4c-.99-1.6-1.56-3.48-1.56-5.5 0-5.65 4.6-10.25 10.25-10.25 5.65 0 10.25 4.6 10.25 10.25 0 5.65-4.6 10.25-10.25 10.25z" />
        </svg>      </a>

    </>
  )
}
