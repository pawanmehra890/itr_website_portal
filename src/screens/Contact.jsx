import React from 'react';
import { EnquiryForm } from './enquiryform.jsx';
import {
  MapPin,
  Phone,
  Clock,
  Shield,
  Target,
  Users,
  Lightbulb,
  Lock,
  CheckCircle,
  FileText,
  Zap,
  UserCheck,
  AlertTriangle,
  BookOpen,
  TrendingUp,
} from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
const Contact = () => {
  const coreValues = [
    {
      icon: Shield,
      title: "Integrity",
      description:
        "We conduct our services with the highest level of honesty and ethical standards, ensuring complete transparency in all client dealings.",
    },
    {
      icon: Target,
      title: "Accuracy",
      description:
        "We are committed to delivering precise, error-free tax filing and compliance solutions through expert review and smart technology.",
    },
    {
      icon: Users,
      title: "Customer-Centricity",
      description:
        "Our clients are at the heart of everything we do. We strive to provide personalized service and timely support to meet their unique needs.",
    },
    {
      icon: Lightbulb,
      title: "Innovation",
      description:
        "We embrace technology to simplify complex tax and legal procedures, making financial compliance faster and easier for everyone.",
    },
    {
      icon: Lock,
      title: "Confidentiality",
      description:
        "We ensure strict data security and confidentiality of all financial and personal information shared with us.",
    },
    {
      icon: CheckCircle,
      title: "Accountability",
      description:
        "We take full responsibility for the quality and outcome of our services, standing by our promise of guaranteed results and support.",
    },
  ]

  const objectives = [
    {
      icon: FileText,
      description:
        "To make income tax filing and compliance accessible, simple, and affordable for individuals, freelancers, and businesses across India.",
    },
    {
      icon: Zap,
      description:
        "To offer a technology-driven platform that automates processes and reduces human error in tax filing, GST, and MCA services.",
    },
    {
      icon: UserCheck,
      description:
        "To connect users with certified CAs, advisors, and consultants for accurate financial guidance and decision-making.",
    },
    {
      icon: AlertTriangle,
      description:
        "To help users stay compliant with Indian tax laws and business regulations, avoiding penalties and ensuring peace of mind.",
    },
    {
      icon: BookOpen,
      description:
        "To raise awareness and educate clients about the benefits of financial discipline, timely tax filing, and smart planning.",
    },
    {
      icon: TrendingUp,
      description:
        "To continuously enhance our services by listening to user feedback and staying updated with the latest government regulations.",
    },
  ]
  return (
    <div className="bg-gray-50 lg:pt-0 pt-10">
      <section className="py-10 bg-transparent sm:py-16 lg:py-24">
        <div className="container px-4 mx-auto sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:items-stretch md:grid-cols-2 gap-x-12 lg:gap-x-10 gap-y-10">
            <div className="">
              <div>
                <h2 className="text-3xl font-bold leading-tight text-gray-900 sm:text-4xl lg:leading-tight lg:text-5xl">
                  Get Expert Help with Your Indian Tax Filing
                </h2>
                <p className="max-w-xl mx-auto mt-4 text-base leading-relaxed text-gray-700">
                  Our CA professionals can help you navigate India's complex tax laws, maximize deductions, and ensure timely filing of ITR.
                </p>

                <img
                  className="relative z-10 max-w-xs mx-auto -mb-16 md:hidden"
                  src="https://cdn.rareblocks.xyz/collection/celebration/images/contact/4/curve-line-mobile.svg"
                  alt=""
                />


              </div>

              <div className="hidden md:mt-auto md:block">
                <div className="flex items-center">
                  {[...Array(5)].map((_, i) => (
                    <svg
                      key={i}
                      className="w-6 h-6 text-yellow-400"
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 20 20"
                      fill="currentColor"
                    >
                      <path
                        d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"
                      />
                    </svg>
                  ))}
                </div>

                <blockquote className="mt-6">
                  <p className="text-lg leading-relaxed text-gray-700">
                    "The team helped me save ₹82,500 in taxes by identifying deductions I didn't know about. Their knowledge of Section 80C and other tax-saving instruments is exceptional."
                  </p>
                </blockquote>

                <div className="flex items-center mt-8">
                  <img
                    className="flex-shrink-0 object-cover w-10 h-10 rounded-full"
                    src="https://cdn.rareblocks.xyz/collection/celebration/images/contact/4/avatar.jpg"
                    alt=""
                  />
                  <div className="ml-4">
                    <p className="text-base font-semibold text-gray-900">Pooja Sharma</p>
                    <p className="mt-px text-sm text-gray-600">Small Business Owner, Mumbai</p>
                  </div>
                </div>
              </div>
            </div>

            <EnquiryForm />

            <div className="md:hidden">
              <div className="flex items-center">
                {[...Array(5)].map((_, i) => (
                  <svg
                    key={i}
                    className="w-6 h-6 text-yellow-400"
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                  >
                    <path
                      d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"
                    />
                  </svg>
                ))}
              </div>

              <blockquote className="mt-6">
                <p className="text-lg leading-relaxed text-gray-700">
                  "The team helped me save ₹82,500 in taxes by identifying deductions I didn't know about. Their knowledge of Section 80C and other tax-saving instruments is exceptional."
                </p>
              </blockquote>

              <div className="flex items-center mt-8">
                <img
                  className="flex-shrink-0 object-cover w-10 h-10 rounded-full"
                  src="https://cdn.rareblocks.xyz/collection/celebration/images/contact/4/avatar.jpg"
                  alt=""
                />
                <div className="ml-4">
                  <p className="text-base font-semibold text-gray-900">Rahul Sharma</p>
                  <p className="mt-px text-sm text-gray-600">Small Business Owner, Mumbai</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Google Maps Section */}
      <section className="py-10 bg-white sm:py-16">
        <div className="max-w-7xl px-4 mx-auto sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold leading-tight text-center text-gray-900 sm:text-4xl lg:text-5xl">
            Visit Our Office
          </h2>
          <p className="max-w-xl mx-auto mt-4 text-base text-center text-gray-600">
            Near  Metro Station 50 , Noida
          </p>

          <div className="mt-10 overflow-hidden rounded-lg shadow-lg">

            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3503.9005940771603!2d77.3768175752122!3d28.572747586793614!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cef9c8ab18a4f%3A0xd4e1f2bee2052460!2sSpectrum%20Metro%20Mall!5e0!3m2!1sen!2sin!4v1751127430676!5m2!1sen!2sin"
              width="100%"
              height="450"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="TAX FILE INDIA Office Location"
            ></iframe>
          </div>

          <div className="grid grid-cols-1 mt-10 sm:grid-cols-3 gap-y-8 sm:gap-x-8">
            <div className="p-6 bg-white border border-gray-200 rounded-lg shadow-sm">
              <div className="flex items-center">
                <svg className="w-8 h-8 text-primary" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <h3 className="ml-3 text-lg font-medium text-gray-900">Our Address</h3>
              </div>
              <p className="mt-4 text-base text-gray-600">
                1316A, Tower A Spectrum Metro Mall,<br />
                Sector 75, Near Metro Station Sector 50,<br />
                NOIDA, Uttar Pradesh, INDIA
              </p>
            </div>

            <div className="p-6 bg-white border border-gray-200 rounded-lg shadow-sm">
              <div className="flex items-center">
                <svg className="w-8 h-8 text-primary" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                <h3 className="ml-3 text-lg font-medium text-gray-900">Contact Us</h3>
              </div>
              <p className="mt-4 text-base text-gray-600">
                <p className="mt-4 text-base text-gray-600">
                  Customer care: <a href="tel:+918069069445" className="text-blue-600 hover:text-blue-800 underline">+91 8069069445</a><br />
                  <svg className="inline w-4 h-4 mr-1" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 32 32">
                    <path d="M19.11 17.24c-.29-.15-1.7-.84-1.97-.94-.26-.1-.46-.15-.65.14s-.75.94-.92 1.13c-.17.19-.34.22-.63.07s-1.23-.45-2.34-1.45c-.86-.76-1.44-1.69-1.61-1.97s-.02-.44.12-.59c.13-.14.29-.36.43-.54.15-.18.19-.3.29-.5.1-.2.05-.37-.02-.52-.07-.15-.65-1.57-.9-2.14-.24-.58-.49-.5-.67-.51h-.57c-.19 0-.5.07-.76.37s-1 1-1 2.43 1.02 2.82 1.16 3.02c.14.19 2.01 3.19 4.88 4.47.68.29 1.21.46 1.62.59.68.22 1.3.19 1.78.12.54-.08 1.7-.7 1.94-1.37.24-.67.24-1.24.17-1.37-.06-.13-.26-.21-.55-.36zM16.01 2.67c-7.38 0-13.34 5.96-13.34 13.34 0 2.36.61 4.55 1.69 6.48l-1.78 6.5 6.65-1.75c1.86.99 3.98 1.56 6.28 1.56 7.38 0 13.34-5.96 13.34-13.34S23.39 2.67 16.01 2.67zM16 26.91c-1.99 0-3.85-.54-5.44-1.48l-.39-.23-3.95 1.04 1.06-3.85-.25-.4c-.99-1.6-1.56-3.48-1.56-5.5 0-5.65 4.6-10.25 10.25-10.25 5.65 0 10.25 4.6 10.25 10.25 0 5.65-4.6 10.25-10.25 10.25z" />
                  </svg>
                  <a href="https://wa.me/917303166773" target="_blank" rel="noopener noreferrer" className="text-green-600 hover:text-green-800 underline">+91 7303166773</a><br />
                  Email: <a href="mailto:Support@taxfileindia.in" className="text-blue-600 hover:text-blue-800 underline">Support@taxfileindia.in</a>
                </p>
              </p>
            </div>

            <div className="p-6 bg-white border border-gray-200 rounded-lg shadow-sm">
              <div className="flex items-center">
                <svg className="w-8 h-8 text-primary" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <h3 className="ml-3 text-lg font-medium text-gray-900">Working Hours</h3>
              </div>
              <p className="mt-4 text-base text-gray-600">
                Mon to Sat: 10 A.M – 8 P.M<br />
                Sun: 10 A.M – 3 P.M
              </p>
            </div>
          </div>
        </div>
        <div className='max-w-7xl mt-[50px] mx-auto'>
          <div className="mb-20">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Core Values of TAX FILE INDIA</h2>
              <p className="text-lg text-gray-600">The principles that guide our commitment to excellence</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {coreValues.map((value, index) => {
                const IconComponent = value.icon
                return (
                  <Card
                    key={index}
                    className="p-6 bg-white border border-gray-200 shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
                  >
                    <CardContent className="p-0">
                      <div className="flex items-center mb-4">
                        <div className="p-3 bg-blue-100 rounded-lg">
                          <IconComponent className="w-6 h-6 text-blue-600" />
                        </div>
                        <h3 className="ml-3 text-xl font-semibold text-gray-900">{value.title}</h3>
                      </div>
                      <p className="text-gray-600 leading-relaxed">{value.description}</p>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          </div>

          {/* Objectives Section */}
          <div className="mb-12">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">🎯 Objectives of TAX FILE INDIA</h2>
              <p className="text-lg text-gray-600">Our mission-driven goals for serving you better</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {objectives.map((objective, index) => {
                const IconComponent = objective.icon
                return (
                  <Card
                    key={index}
                    className="p-6 bg-white border border-gray-200 shadow-sm hover:shadow-md transition-shadow"
                  >
                    <CardContent className="p-0">
                      <div className="flex items-start">
                        <div className="p-2 bg-green-100 rounded-lg mr-4 mt-1">
                          <IconComponent className="w-5 h-5 text-green-600" />
                        </div>
                        <p className="text-gray-700 leading-relaxed flex-1">{objective.description}</p>
                      </div>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          </div>

        </div>
      </section>

    </div>
  );
};

export default Contact;