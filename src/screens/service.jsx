import { motion } from "framer-motion"
import { ArrowRight, CheckCircle, Clock, HelpCircle, Mail, MapPin, Phone, Shield, Users, FileText, Calculator, CreditCard, Wallet, StampIcon, Quote, MessageCircle, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"
import { Link as RouterLink, useNavigate } from "react-router-dom"
import { getStorageValue, handleAuthenticatedNavigation } from "../interceptor/local.js"
import { EnquiryForm } from "./enquiryform.jsx"
import { useState, useEffect } from "react"

// Simple Link component for demo
const Link = ({ to, children, className }) => (
  <a href={to} className={className}>{children}</a>
);

// Simple EnquiryForm component for demo

import {
  ShieldCheck,
  Clock3,
  MessageCircleQuestion,
  Users2,
  Heart,
  Target,
  Lightbulb,
  MessageSquare,
  TrendingUp,
  Lock
} from 'lucide-react';

export default function Service() {
  const token = getStorageValue('accessToken')
  const navigate = useNavigate()

  const handleLogin = () => {
    handleAuthenticatedNavigation(navigate)
  }

  return (
    <div className="flex min-h-screen flex-col mx-auto mt-[50px]">
      {/* Hero Section */}
      <section className="w-full py-12 md:py-24 lg:py-32 bg-gradient-to-br from-blue-600 to-blue-800 text-white">
        <div className="px-4 md:px-6">
          <div className="flex flex-col items-center space-y-4 text-center">
            <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl lg:text-6xl">
              Your One-Step Solution for Tax & Compliance Needs
            </h1>
            <p className="max-w-[700px] text-lg md:text-xl">
              We offer a range of professional services designed to simplify your financial journey, ensuring accuracy,
              compliance, and peace of mind.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              {
                token ? (
                  <Link to='/TaxFileDashboard'>
                    <Button className="bg-green-600 hover:bg-green-700 px-8 py-3">Get Started</Button>
                  </Link>
                ) : (
                  <Link to='/SignIn'>
                    <Button className="bg-green-600 hover:bg-green-700 px-8 py-3">Get Started</Button>
                  </Link>
                )
              }
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="w-full py-12 md:py-24 lg:py-32" id="services">
        <div className="px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl text-blue-600">
              Services We Are Offering
            </h2>
            <p className="max-w-[700px] text-gray-500 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Explore our comprehensive range of services designed to meet all your tax and compliance needs.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
            {/* ITR Filing */}
            <Card className="flex flex-col h-full">
              <CardHeader>
                <CardTitle className="text-blue-600">ITR Filing</CardTitle>
                <CardDescription>Quick, accurate, and hassle-free Income Tax Return filing</CardDescription>
              </CardHeader>
              <CardContent className="flex-grow">
                <p className="text-sm text-gray-500 mb-4">
                  Filing your Income Tax Return (ITR) doesn't have to be daunting. Our user-friendly platform
                  streamlines the entire process.
                </p>
                <ul className="space-y-2">
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 mr-2 text-green-500 shrink-0" />
                    <span className="text-sm">Smart Form Detection</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 mr-2 text-green-500 shrink-0" />
                    <span className="text-sm">Comprehensive Support</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 mr-2 text-green-500 shrink-0" />
                    <span className="text-sm">Flexible Plans</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 mr-2 text-green-500 shrink-0" />
                    <span className="text-sm">Secure & Transparent</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 mr-2 text-green-500 shrink-0" />
                    <span className="text-sm">E-Verification Assistance</span>
                  </li>
                </ul>
              </CardContent>
              <CardFooter>
                <Button
                  className="w-full bg-blue-600 hover:bg-blue-700"
                  onClick={() => handleAuthenticatedNavigation(navigate, '/SignIn')}
                >
                  {!token ? 'Connect/Login' : 'Profile'} <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </CardFooter>
            </Card>

            {/* Consultancy */}
            <Card className="flex flex-col h-full">
              <CardHeader>
                <CardTitle className="text-green-600">Consultancy</CardTitle>
                <CardDescription>Expert advice on complex tax matters</CardDescription>
              </CardHeader>
              <CardContent className="flex-grow">
                <p className="text-sm text-gray-500 mb-4">
                  Our Consultancy service connects you with seasoned tax professionals who provide personalized guidance
                  tailored to your unique financial situation.
                </p>
                <ul className="space-y-2">
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 mr-2 text-green-500 shrink-0" />
                    <span className="text-sm">Personalized Tax Planning</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 mr-2 text-green-500 shrink-0" />
                    <span className="text-sm">Litigation Support</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 mr-2 text-green-500 shrink-0" />
                    <span className="text-sm">Seamless Process</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 mr-2 text-green-500 shrink-0" />
                    <span className="text-sm">Wide Expertise</span>
                  </li>
                </ul>
              </CardContent>
              <CardFooter>
                <Button
                  className="w-full bg-blue-600 hover:bg-blue-700"
                  onClick={() => handleAuthenticatedNavigation(navigate, '/SignIn')}
                >
                  {!token ? 'Connect/Login' : 'Profile'} <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </CardFooter>
            </Card>

            {/* Online CA */}
            <Card className="flex flex-col h-full">
              <CardHeader>
                <CardTitle className="text-blue-600">Online CA</CardTitle>
                <CardDescription>Expert CA assistance at your fingertips</CardDescription>
              </CardHeader>
              <CardContent className="flex-grow">
                <p className="text-sm text-gray-500 mb-4">
                  Get expert CA assistance at your fingertips with our e-CA service. Connect with our professionals
                  through video calls, chat, or email.
                </p>
                <ul className="space-y-2">
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 mr-2 text-green-500 shrink-0" />
                    <span className="text-sm">On-Demand Expert Guidance</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 mr-2 text-green-500 shrink-0" />
                    <span className="text-sm">Convenient Virtual Consultations</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 mr-2 text-green-500 shrink-0" />
                    <span className="text-sm">Personalized Solutions</span>
                  </li>
                </ul>
              </CardContent>
              <CardFooter>
                <Button
                  className="w-full bg-blue-600 hover:bg-blue-700"
                  onClick={() => handleAuthenticatedNavigation(navigate, '/SignIn')}
                >
                  {!token ? 'Connect/Login' : 'Profile'} <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </CardFooter>
            </Card>

            {/* GST Services */}
            <Card className="flex flex-col h-full">
              <CardHeader>
                <CardTitle className="text-green-600">GST Services</CardTitle>
                <CardDescription>Effortless GST compliance solutions</CardDescription>
              </CardHeader>
              <CardContent className="flex-grow">
                <p className="text-sm text-gray-500 mb-4">
                  Stay compliant with Goods and Services Tax (GST) regulations effortlessly with our comprehensive GST
                  services.
                </p>
                <ul className="space-y-2">
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 mr-2 text-green-500 shrink-0" />
                    <span className="text-sm">GST Registration</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 mr-2 text-green-500 shrink-0" />
                    <span className="text-sm">GST Return Filing</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 mr-2 text-green-500 shrink-0" />
                    <span className="text-sm">GST Compliance</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 mr-2 text-green-500 shrink-0" />
                    <span className="text-sm">Query Resolution</span>
                  </li>
                </ul>
              </CardContent>
              <CardFooter>
                <Button
                  className="w-full bg-blue-600 hover:bg-blue-700"
                  onClick={() => handleAuthenticatedNavigation(navigate, '/SignIn')}
                >
                  {!token ? 'Connect/Login' : 'Profile'} <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </CardFooter>
            </Card>

            {/* MCA Services */}
            <Card className="flex flex-col h-full">
              <CardHeader>
                <CardTitle className="text-blue-600">MCA Services</CardTitle>
                <CardDescription>End-to-end MCA compliance solutions</CardDescription>
              </CardHeader>
              <CardContent className="flex-grow">
                <p className="text-sm text-gray-500 mb-4">
                  Navigating the complexities of the Ministry of Corporate Affairs (MCA) requirements is now simpler
                  with our MCA services.
                </p>
                <ul className="space-y-2">
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 mr-2 text-green-500 shrink-0" />
                    <span className="text-sm">Company Registration</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 mr-2 text-green-500 shrink-0" />
                    <span className="text-sm">Annual Filings</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 mr-2 text-green-500 shrink-0" />
                    <span className="text-sm">Compliance Support</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 mr-2 text-green-500 shrink-0" />
                    <span className="text-sm">Query Handling</span>
                  </li>
                </ul>
              </CardContent>
              <CardFooter>
                <Button
                  className="w-full bg-blue-600 hover:bg-blue-700"
                  onClick={() => handleAuthenticatedNavigation(navigate, '/SignIn')}
                >
                  {!token ? 'Connect/Login' : 'Profile'} <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </CardFooter>
            </Card>
          </div>
        </div>
      </section>

      {/* Future Services Section */}
      <section className="w-full py-12 md:py-24 lg:py-32 bg-gray-50">
        <div className="px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="flex flex-col justify-center space-y-4">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl text-blue-600">
                Our Upcoming Services
              </h2>
              <p className="max-w-[600px] text-gray-500 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                We're constantly expanding our service offerings to better serve your needs. Here's what's coming soon.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6">
                <div className="flex items-center space-x-2">
                  <Clock className="h-5 w-5 text-blue-600" />
                  <span>GST Registration</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Clock className="h-5 w-5 text-blue-600" />
                  <span>Digital Signature Certificate</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Clock className="h-5 w-5 text-blue-600" />
                  <span>Trademark Registration</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Clock className="h-5 w-5 text-blue-600" />
                  <span>Home, Personal & Business Loans</span>
                </div>
              </div>
            </div>
            <div className="flex flex-col justify-center space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex items-center space-x-2">
                  <Clock className="h-5 w-5 text-green-600" />
                  <span>Life Insurance</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Clock className="h-5 w-5 text-green-600" />
                  <span>Investing & Stocks</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Clock className="h-5 w-5 text-green-600" />
                  <span>MSME Registration</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Clock className="h-5 w-5 text-green-600" />
                  <span>FSSAI Food License</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values Section */}


      {/* Why Trust Us Section */}
      <section className="w-full py-12 md:py-24 lg:py-32">
        <div className="px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl text-blue-600">Why Trust Us?</h2>
            <p className="max-w-[700px] text-gray-500 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Our platform combines cutting-edge technology with expert support to deliver seamless tax and compliance services. With secure payment gateways, real-time updates, and a dedicated chatbot for instant query resolution, we make your financial journey stress-free.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mt-12">
            {/* Secure Payments */}
            <div className="flex flex-col items-center text-center space-y-2">
              <div className="p-3 rounded-full bg-blue-100">
                <ShieldCheck className="h-6 w-6 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold">Secure Payments</h3>
              <p className="text-sm text-gray-500">Secure payment gateways to protect your financial information</p>
            </div>

            {/* Real-time Updates */}
            <div className="flex flex-col items-center text-center space-y-2">
              <div className="p-3 rounded-full bg-green-100">
                <Clock3 className="h-6 w-6 text-green-600" />
              </div>
              <h3 className="text-xl font-bold">Real-time Updates</h3>
              <p className="text-sm text-gray-500">Stay informed with real-time updates on your filing status</p>
            </div>

            {/* Instant Support */}
            <div className="flex flex-col items-center text-center space-y-2">
              <div className="p-3 rounded-full bg-blue-100">
                <MessageCircleQuestion className="h-6 w-6 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold">Instant Support</h3>
              <p className="text-sm text-gray-500">Dedicated chatbot for instant query resolution</p>
            </div>

            {/* Expert Team */}
            <div className="flex flex-col items-center text-center space-y-2">
              <div className="p-3 rounded-full bg-green-100">
                <Users2 className="h-6 w-6 text-green-600" />
              </div>
              <h3 className="text-xl font-bold">Expert Team</h3>
              <p className="text-sm text-gray-500">Team of experienced professionals to handle complex cases</p>
            </div>
          </div>

          <div className="flex justify-center mt-12">
            <Button
              className="bg-blue-600 hover:bg-blue-700 px-8 py-3"
              onClick={() => handleAuthenticatedNavigation(navigate, '/SignIn')}
            >
              Join Thousands of Satisfied Users
            </Button>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="w-full py-12 md:py-24 lg:py-32 bg-blue-600 text-white">
        <div className="px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="flex flex-col justify-center space-y-4">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">Contact Us</h2>
              <p className="max-w-[600px] text-gray-200 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                Have questions? Reach out via our contact form or call our customer support. Let's make tax and
                compliance simple together!
              </p>
              <div className="space-y-4 mt-6 text-sm text-gray-700">
                {/* Phone Number */}
                <div className="flex items-center space-x-3">
                  <Phone className="h-5 w-5 textblue" />
                  <a href="tel:+918069069445" className="text-white hover:text-gray-200 underline">+91 8069069445 (Customer care)</a>
                </div>
                <div className="flex items-center space-x-3">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="20"
                    height="20"
                    viewBox="0 0 32 32"
                    fill="currentColor"
                    className="h-5 w-5 textblue"
                  >
                    <path d="M19.11 17.24c-.29-.15-1.7-.84-1.97-.94-.26-.1-.46-.15-.65.14s-.75.94-.92 1.13c-.17.19-.34.22-.63.07s-1.23-.45-2.34-1.45c-.86-.76-1.44-1.69-1.61-1.97s-.02-.44.12-.59c.13-.14.29-.36.43-.54.15-.18.19-.3.29-.5.1-.2.05-.37-.02-.52-.07-.15-.65-1.57-.9-2.14-.24-.58-.49-.5-.67-.51h-.57c-.19 0-.5.07-.76.37s-1 1-1 2.43 1.02 2.82 1.16 3.02c.14.19 2.01 3.19 4.88 4.47.68.29 1.21.46 1.62.59.68.22 1.3.19 1.78.12.54-.08 1.7-.7 1.94-1.37.24-.67.24-1.24.17-1.37-.06-.13-.26-.21-.55-.36zM16.01 2.67c-7.38 0-13.34 5.96-13.34 13.34 0 2.36.61 4.55 1.69 6.48l-1.78 6.5 6.65-1.75c1.86.99 3.98 1.56 6.28 1.56 7.38 0 13.34-5.96 13.34-13.34S23.39 2.67 16.01 2.67zM16 26.91c-1.99 0-3.85-.54-5.44-1.48l-.39-.23-3.95 1.04 1.06-3.85-.25-.4c-.99-1.6-1.56-3.48-1.56-5.5 0-5.65 4.6-10.25 10.25-10.25 5.65 0 10.25 4.6 10.25 10.25 0 5.65-4.6 10.25-10.25 10.25z" />
                  </svg>
                  <a href="https://wa.me/917303166773" target="_blank" rel="noopener noreferrer" className="text-white hover:text-gray-200 underline">+91 7303166773</a>
                </div>

                {/* Email */}
                <div className="flex items-center space-x-3">
                  <Mail className="h-5 w-5 textblue" />
                  <a href="mailto:Support@taxfileindia.in" className="text-white hover:text-gray-200 underline"> Support@taxfileindia.in</a>
                </div>

                {/* Address */}
                <div className="flex items-start space-x-3">
                  <MapPin className="h-5 w-5 mt-1 textblue" />
                  <span className="text-white">
                    1316A, Tower A Spectrum Metro Mall, Sector 75, Near Metro Station Sector 50,<br />
                    NOIDA, Uttar Pradesh, INDIA
                  </span>
                </div>

                {/* Business Hours */}
                <div className="flex items-start space-x-3">
                  <Clock className="h-5 w-5 mt-1 textblue" />
                  <span className="text-white">
                    <strong>Business Hours</strong><br />
                    Mon to Sat: 10 A.M – 8 P.M<br />
                    Sun: 10 A.M – 3 P.M
                  </span>
                </div>
              </div>

            </div>
            <EnquiryForm />
          </div>
        </div>
      </section>

      {/* Footer */}

      {/* WATI Chatbot */}
      <WATIChatbot />

    </div>
  )
}

// WATI Chatbot Component
function WATIChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 1,
      type: 'bot',
      text: 'Hello! 👋 I\'m your Tax Assistant. How can I help you today?',
      timestamp: new Date()
    }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const quickReplies = [
    'ITR Filing',
    'GST Filing',
    'Document Requirements',
    'Pricing',
    'Contact Support'
  ];

  const handleQuickReply = (reply) => {
    const userMessage = {
      id: Date.now(),
      type: 'user',
      text: reply,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputMessage('');
    setIsTyping(true);

    // Simulate bot response
    setTimeout(() => {
      const botResponse = getBotResponse(reply);
      const botMessage = {
        id: Date.now() + 1,
        type: 'bot',
        text: botResponse,
        timestamp: new Date()
      };
      setMessages(prev => [...prev, botMessage]);
      setIsTyping(false);
    }, 1000);
  };

  const getBotResponse = (query) => {
    const responses = {
      'ITR Filing': 'Our ITR filing service is quick and hassle-free! 📄\n\n✅ Smart form detection\n✅ Expert support\n✅ 24/7 assistance\n\nWould you like to know more about pricing or start filing?',
      'GST Filing': 'GST filing made simple! 🏢\n\n✅ Monthly/Quarterly returns\n✅ Input tax credit optimization\n✅ Compliance monitoring\n\nWhat type of business do you have?',
      'Document Requirements': 'Here are the common documents needed:\n\n📋 PAN Card\n📋 Aadhaar Card\n📋 Bank Statements\n📋 Form 16/16A\n📋 Investment Proofs\n\nNeed help with specific documents?',
      'Pricing': 'Our pricing is transparent and competitive! 💰\n\n• Basic ITR: ₹999\n• Premium ITR: ₹1,499\n• Business ITR: ₹2,499\n• GST Filing: ₹1,999\n\nAll plans include expert support!',
      'Contact Support': 'I\'ll connect you with our support team! 📞\n\n📱 WhatsApp: +91 7303166773\n📞 Phone: +91 8069069445\n📧 Email: Support@taxfileindia.in\n\nThey\'ll get back to you within 30 minutes!'
    };

    return responses[query] || 'I\'m here to help! Could you please rephrase your question or choose from the options below?';
  };

  const handleSendMessage = () => {
    if (!inputMessage.trim()) return;

    const userMessage = {
      id: Date.now(),
      type: 'user',
      text: inputMessage,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputMessage('');
    setIsTyping(true);

    // Simulate bot response
    setTimeout(() => {
      const botMessage = {
        id: Date.now() + 1,
        type: 'bot',
        text: 'Thank you for your message! I\'ll connect you with our expert team who will assist you shortly. You can also reach us directly at +91 7303166773 on WhatsApp.',
        timestamp: new Date()
      };
      setMessages(prev => [...prev, botMessage]);
      setIsTyping(false);
    }, 1500);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <>
      {/* Chat Toggle Button */}
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-lg hover:scale-110 transition-transform"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        title="Chat with Tax Assistant"
      >
        {isOpen ? <X className="h-6 w-6" /> : <MessageCircle className="h-6 w-6" />}
      </motion.button>

      {/* Chat Window */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.8 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.8 }}
          className="fixed bottom-24 right-6 z-40 w-80 h-96 bg-white rounded-lg shadow-2xl border border-gray-200 flex flex-col"
        >
          {/* Chat Header */}
          <div className="bg-[#0F766E] text-white p-4 rounded-t-lg flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
                <MessageCircle className="h-4 w-4 text-[#0F766E]" />
              </div>
              <div>
                <h3 className="font-semibold">Tax Assistant</h3>
                <p className="text-xs opacity-90">Online • Ready to help</p>
              </div>
            </div>
          </div>

          {/* Chat Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[80%] p-3 rounded-lg ${message.type === 'user'
                    ? 'bg-[#0F766E] text-white'
                    : 'bg-gray-100 text-gray-800'
                    }`}
                >
                  <p className="text-sm whitespace-pre-line">{message.text}</p>
                  <p className="text-xs opacity-70 mt-1">
                    {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </p>
                </div>
              </div>
            ))}

            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-gray-100 text-gray-800 p-3 rounded-lg">
                  <div className="flex space-x-1">
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Quick Replies */}
          {messages.length === 1 && (
            <div className="px-4 pb-2">
              <div className="flex flex-wrap gap-2">
                {quickReplies.map((reply, index) => (
                  <button
                    key={index}
                    onClick={() => handleQuickReply(reply)}
                    className="px-3 py-1 text-xs bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-full transition-colors"
                  >
                    {reply}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Chat Input */}
          <div className="p-4 border-t border-gray-200">
            <div className="flex space-x-2">
              <input
                type="text"
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Type your message..."
                className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0F766E] focus:border-transparent"
              />
              <button
                onClick={handleSendMessage}
                disabled={!inputMessage.trim()}
                className="px-4 py-2 bg-[#0F766E] text-white rounded-lg hover:bg-[#0B5A5A] disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </>
  );
}