import { Facebook, Twitter, Instagram, Linkedin, Mail, Phone, Clock } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import axios from "axios";
import { BaseUrl } from "../interceptor/baseUrl.js";
import { useState } from "react";
import { toast } from "react-toastify";
import { scroller } from "react-scroll";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { Info } from "lucide-react"
export default function Footer() {
  const navigate = useNavigate();
  const location = useLocation();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };
  const handleSubmit = async (e) => {
    e.preventDefault();

    // Basic validation
    if (!formData.email) {
      toast.error('Please enter your email');
      return;
    }

    setLoading(true);

    try {
      const response = await axios.post(`${BaseUrl}api/newsletter/send`, formData);
      toast.success('Than you for subscribing to our newsletter!');

      if (response) {
        // Reset form
        setFormData({
          name: '',
          email: '',
          message: ''
        });
      } else {

        // toast.error(response.data.message || 'Subscription failed');
      }
    } catch (error) {
      console.error('Newsletter subscription error:', error);
      toast.error(error.response?.data?.message || 'Failed to subscribe. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <footer className="bg-gray-900 text-white">

      <div className="container px-4 md:px-6 py-1 pb-3 mx-auto">



        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mt-10">
          <div className="md:col-span-1">
            <h3 className="text-xl font-bold mb-4">Tax Filing Services</h3>
            <p className="text-gray-400 mb-4">
              Professional tax filing services to help you maximize your returns and minimize your stress.
            </p>
            <div className="flex space-x-4">
              <a href="https://www.facebook.com/share/1DPK2CF6Zm/?mibextid=wwXIfr" target="blank" className="text-gray-400 hover:text-[#0284C7]">
                <Facebook className="h-5 w-5" />
                <span className="sr-only">Facebook</span>
              </a>
              <a href="#" className="text-gray-400 hover:text-[#0284C7]">
                <Twitter className="h-5 w-5" />
                <span className="sr-only">Twitter</span>
              </a>
              <a href="https://www.instagram.com/taxfileindia/ " className="text-gray-400 hover:text-[#0284C7]">
                <Instagram className="h-5 w-5" />
                <span className="sr-only">Instagram</span>
              </a>
              <a href="https://www.linkedin.com/in/tax-file-india-a5078036a" target="blank" className="text-gray-400 hover:text-[#0284C7]">
                <Linkedin className="h-5 w-5" />
                <span className="sr-only">LinkedIn</span>
              </a>
            </div>
          </div>

          <div className="md:col-span-1">
            <h3 className="text-xl font-bold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {/* Home */}
              <li>
                <Link to="/" className="text-gray-400 hover:text-white">
                  Home
                </Link>
              </li>

              {/* About Us */}
              <li>
                <Link to="/about" className="text-gray-400 hover:text-white">
                  About Us
                </Link>
              </li>

              {/* Services */}
              <li>
                <Link to="/Service" className="text-gray-400 hover:text-white">
                  Services
                </Link>
              </li>

              {/* Plans & Pricing - navigate to home and scroll to section */}
              <li>
                <button
                  onClick={() => {
                    if (location.pathname === '/') {
                      // If already on home page, just scroll to section
                      scroller.scrollTo('planSection', {
                        duration: 800,
                        smooth: 'easeInOutQuart',
                        offset: -80, // adjust for fixed navbar if needed
                      });
                    } else {
                      // If on different page, navigate to home and scroll after navigation
                      navigate('/', {
                        state: { scrollTo: 'planSection' }
                      });
                    }
                  }}
                  className="text-gray-400 hover:text-white bg-transparent border-none p-0 m-0 cursor-pointer"
                >
                  Plans & Pricing
                </button>
              </li>

              {/* Become a Partner -> Contact page */}
              <li>
                <Link to="/contact" className="text-gray-400 hover:text-white">
                  Become a Partner
                </Link>
              </li>

              {/* Contact Us */}
              <li>
                <Link to="/contact" className="text-gray-400 hover:text-white">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>


          <div className="md:col-span-1">
            <h3 className="text-xl font-bold mb-4">Contact Info</h3>
            <ul className="space-y-3">
              <li className="flex items-start">
                <Mail className="h-5 w-5 text-[#0F766E] mr-2 mt-0.5" />
                <a href="mailto:Support@taxfileindia.in" className="text-gray-400 hover:text-white underline">Support@taxfileindia.in</a>
              </li>
              <li className="flex items-start">
                <Phone className="h-5 w-5 text-[#0F766E] mr-2 mt-0.5" />
                <a href="tel:+918069069445" className="text-gray-400 hover:text-white underline">+91 8069069445 (Customer care)</a>
              </li>
              <li className="flex items-start">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="20"
                  height="20"
                  viewBox="0 0 32 32"
                  fill="currentColor"
                  className="text-[#0F766E] mr-2 mt-0.5"
                >
                  <path d="M19.11 17.24c-.29-.15-1.7-.84-1.97-.94-.26-.1-.46-.15-.65.14s-.75.94-.92 1.13c-.17.19-.34.22-.63.07s-1.23-.45-2.34-1.45c-.86-.76-1.44-1.69-1.61-1.97s-.02-.44.12-.59c.13-.14.29-.36.43-.54.15-.18.19-.3.29-.5.1-.2.05-.37-.02-.52-.07-.15-.65-1.57-.9-2.14-.24-.58-.49-.5-.67-.51h-.57c-.19 0-.5.07-.76.37s-1 1-1 2.43 1.02 2.82 1.16 3.02c.14.19 2.01 3.19 4.88 4.47.68.29 1.21.46 1.62.59.68.22 1.3.19 1.78.12.54-.08 1.7-.7 1.94-1.37.24-.67.24-1.24.17-1.37-.06-.13-.26-.21-.55-.36zM16.01 2.67c-7.38 0-13.34 5.96-13.34 13.34 0 2.36.61 4.55 1.69 6.48l-1.78 6.5 6.65-1.75c1.86.99 3.98 1.56 6.28 1.56 7.38 0 13.34-5.96 13.34-13.34S23.39 2.67 16.01 2.67zM16 26.91c-1.99 0-3.85-.54-5.44-1.48l-.39-.23-3.95 1.04 1.06-3.85-.25-.4c-.99-1.6-1.56-3.48-1.56-5.5 0-5.65 4.6-10.25 10.25-10.25 5.65 0 10.25 4.6 10.25 10.25 0 5.65-4.6 10.25-10.25 10.25z" />
                </svg>
                <a href="https://wa.me/917303166773" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white underline">+91 7303166773</a>
              </li>
              <li className="flex items-start">
                <Clock className="h-5 w-5 text-[#0F766E] mr-2 mt-0.5" />
                <span className="text-gray-400">
                  BUSINESS HOURS-   MON to SAT : 10 A.M to 8 P.M
                  SUN : 10 A.M to 3 P.M
                </span>
              </li>
              <li className="flex items-start">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="text-[#0F766E] mr-2 mt-0.5"
                >
                  <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                <span className="text-gray-400">
                  1316A, Tower A Spectrum Metro Mall,  Sector 75,
                  <br />
                  Near Metro Station Sector 50, NOIDA, Uttar Pradesh, INDIA
                </span>
              </li>
            </ul>
          </div>

          <div className="md:col-span-1">
            <TooltipProvider>
              <div className="mb-6">
                <div className="flex items-center gap-2">
                  <h3 className="text-xl font-bold">Newsletter</h3>

                  {/* Info icon with tooltip */}
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <button type="button" className="text-gray-400 hover:text-gray-600">
                        <Info className="w-5 h-5" />
                      </button>
                    </TooltipTrigger>
                    <TooltipContent className="max-w-xs bg-white text-gray-800 shadow-md border rounded-md p-2">
                      Subscribe to our newsletter for tax tips and updates.
                    </TooltipContent>
                  </Tooltip>
                </div>
              </div>
            </TooltipProvider>
            <form onSubmit={handleSubmit} className="flex flex-col space-y-3">
              <Input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Name"
                className="bg-gray-800 border-gray-700 text-white"
              />
              <Input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Email"
                className="bg-gray-800 border-gray-700 text-white"
                required
              />
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Your Message"
                className="p-2 h-[100px] rounded bg-gray-800 border-gray-700 text-white"
              />

              <Button
                type="submit"
                className="bg-[#0284C7] hover:bg-[#0284C7]/90 text-white"
                disabled={loading}
              >
                {loading ? 'Subscribing...' : 'Subscribe'}
              </Button>
            </form>
          </div>
        </div>

        <div className="border-t pt-2 border-gray-800 mt-4  flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm">
            © {new Date().getFullYear()} Tax Filing Services. All rights reserved.
          </p>
          <div className="mt-4 md:mt-0">
            <ul className="flex space-x-6 text-sm">
              <li>
                <Link to="/PrivacyPolicy" className="text-gray-400 hover:text-white">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/TermsAndConditions" className="text-gray-400 hover:text-white">
                  Terms of Service
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  )
}
