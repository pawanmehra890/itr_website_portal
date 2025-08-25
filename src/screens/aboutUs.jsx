"use client"

import { useState } from "react"
import { FileText, Users, Award, Clock, Shield, CheckCircle, Star, ChevronRight, ArrowRight, Heart, Target, Lightbulb, User, Lock, MessageCircle } from "lucide-react"
import TestimonialSlider from "../homeComponents/testinomial.jsx"
import { Link, Links } from "react-router-dom"

const AboutUsPage = () => {
  const [activeTestimonial, setActiveTestimonial] = useState(0)

  const testimonials = [
    {
      name: "Sarah Johnson",
      position: "CFO, TechCorp Inc.",
      content:
        "Working with this team has transformed our IT filing processes. We've reduced errors by 75% and saved countless hours on compliance tasks.",
      avatar: "/person1.jpeg",
    },
    {
      name: "Michael Chen",
      position: "Operations Director, Innovate LLC",
      content:
        "Their attention to detail and expertise in IT filing regulations has been invaluable. Our audit process is now seamless thanks to their systems.",
      avatar: "/placeholder.svg?height=80&width=80",
    },
    {
      name: "Jessica Williams",
      position: "IT Manager, Global Solutions",
      content:
        "The team consistently delivers beyond expectations. Their IT filing solutions have helped us maintain perfect compliance for 3 years running.",
      avatar: "/placeholder.svg?height=80&width=80",
    },
  ]

  const services = [
    {
      icon: <FileText className="h-10 w-10 textblue" />,
      title: "Document Management",
      description: "Comprehensive digital filing systems that organize and secure your critical IT documentation.",
    },
    {
      icon: <Shield className="h-10 w-10 textgreen" />,
      title: "Compliance Solutions",
      description: "Stay ahead of regulatory requirements with our specialized IT compliance filing services.",
    },
    {
      icon: <Clock className="h-10 w-10 textblue" />,
      title: "Automated Workflows",
      description:
        "Streamline your IT filing processes with custom automated workflows that save time and reduce errors.",
    },
    {
      icon: <CheckCircle className="h-10 w-10 textgreen" />,
      title: "Audit Preparation",
      description: "Be audit-ready at all times with our meticulous IT filing and documentation systems.",
    },
  ]

  const team = [
    {
      name: "CA Amit Kumar Gupta",
      position: "Consultant & Advisor",
      bio: "Offers consulting on taxation, GST, and financial planning for startups and SMEs. Focused on practical, client-centric strategies.",
      image: "/place.jpg",

    },
    {
      name: "Anita Gupta",
      position: "Sales Executive",
      bio: "Identifies potential clients and maintains long-term relationships. Expert in negotiating high-value deals and driving market growth.",
      image: "/place.jpg",

    },
    {
      name: "Abhivyakti Gupta",
      position: "Marketing Associate",
      bio: "Supports marketing campaigns and conducts in-depth research. Helps create impactful, data-driven brand content.",
      image: "/person1.jpeg",
    },
    {
      name: "Khushbu Gupta",
      position: "Director",
      bio: "Leads strategy and operations for long-term growth. Oversees cross-functional teams and promotes innovation.",
      image: "/place.jpg",

    },
    {
      name: "Vedansh Bishwari",
      position: "Technical Lead",
      bio: "Leads the dev team with strong mentoring, setting standards and aligning tech with business goals.",
      image: "/person3.jpeg",
    },
    {
      name: "Anjali Reja",
      position: "Customer Care Executive",
      bio: "Handles queries and complaints, ensuring top-tier customer satisfaction and service quality.",
      image: "/person2.jpeg",

    },
    {
      name: "Shivam Singh",
      position: "Marketing Executive",
      bio: "Plans and manages digital campaigns, leveraging creativity and data to grow brand reach.",
      image: "/person4.jpeg",

    },
    {
      name: "CA Shobhna Gupta",
      position: "Consultant & Advisor",
      bio: "Specialist in ITR filing, audits, and tax representation. Combines precision with deep regulatory insight.",
      image: "/place.jpg",

    },
    {
      name: "CA Neeraj",
      position: "Consultant & Advisor",
      bio: "Expert in corporate taxation and accounting systems. Known for detail-oriented and tailored client service.",
      image: "/place.jpg",

    },
    {
      name: "Adv. Pankaj Chauhan",
      position: "Consultant",
      bio: "Handles legal issues related to tax and compliance. Offers legal drafting and representation support.",
      image: "/place.jpg",

    },
    {
      name: "Adv. Saurabh Anand",
      position: "Tax Associate",
      bio: "Helps clients with tax prep and research, ensuring accuracy and timely filing.",
      image: "/place.jpg",

    },
    {
      name: "CA Priyanshu Jain",
      position: "Consultant & Advisor",
      bio: "Delivers expert advice on direct taxation, financial structure, and compliance optimization.",
      image: "/place.jpg",

    },
  ];


  const stats = [
    { value: "98%", label: "Client Retention" },
    { value: "15+", label: "Years Experience" },
    { value: "500+", label: "Projects Completed" },
    { value: "24/7", label: "Support Available" },
  ]

  return (
    <div className="min-h-screen bg-white mt-[50px]">
      {/* Section 1: Hero Section */}
      <section className="relative bgblue py-20 px-4 sm:px-6 lg:px-8">
        <div className="absolute inset-0 bgblue to-blue-500 opacity-90"></div>
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
              Your Trusted Partner in ITR Filing Solutions
            </h1>
            <p className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto mb-10">
              We simplify complex ITR documentation and compliance processes so you can focus on what matters most -
              growing your business.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Link to='/service'>
                <button className="bggreen hover:bg-green-700 text-white font-medium py-3 px-8 rounded-lg transition duration-300 transform hover:scale-105">
                  Our Services
                </button>
              </Link>
              <Link to='/contact'>
                <button className="bg-white hover:bg-gray-100 textblue font-medium py-3 px-8 rounded-lg transition duration-300 transform hover:scale-105">
                  Contact Us
                </button>
              </Link>
            </div>
          </div>
        </div>
        <div
          className="absolute bottom-0 left-0 right-0 h-16 bg-white"
          style={{ clipPath: "polygon(0 100%, 100% 100%, 100% 0)" }}
        ></div>
      </section>

      {/* Section 2: Our Mission */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold textblue mb-6">Our Mission & Vision</h2>
              <p className="text-gray-700 mb-6 text-lg">
                Founded in 2008, we set out with a clear mission: to transform how businesses handle their IT filing
                requirements. We recognized the challenges organizations face with documentation, compliance, and
                security in an increasingly digital world.
              </p>
              <p className="text-gray-700 mb-8 text-lg">
                Our vision is to be the global leader in IT filing solutions, setting the standard for efficiency,
                compliance, and security in digital documentation management.
              </p>
              <div className="flex items-center">
                <div className="mr-4 p-3 rounded-full bggreen">
                  <Award className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h3 className="font-semibold textgreen text-xl">Excellence in Service</h3>
                  <p className="text-gray-600">Committed to delivering exceptional results</p>
                </div>
              </div>
              <div className="h-0.5 bg-gray-200 my-6"></div>
              <div className="flex items-center">
                <div className="mr-4 p-3 rounded-full bgblue">
                  <Users className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h3 className="font-semibold textblue text-xl">Client-Centered Approach</h3>
                  <p className="text-gray-600">Your success is our top priority</p>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat, index) => (
                <div
                  key={index}
                  className="bg-gray-50 p-6 rounded-lg text-center shadow-sm hover:shadow-md transition duration-300"
                >
                  <div className={`text-4xl font-bold mb-2 ${index % 2 === 0 ? "textblue" : "textgreen"}`}>
                    {stat.value}
                  </div>
                  <div className="text-gray-600">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Our Services */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold textgreen mb-6">Our Specialized Services</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We offer comprehensive IT filing solutions tailored to your industry's specific requirements and
              compliance needs.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <div key={index} className="bg-white p-8 rounded-lg shadow-sm hover:shadow-md transition duration-300">
                <div className="mb-4">{service.icon}</div>
                <h3 className={`text-xl font-semibold mb-3 ${index % 2 === 0 ? "textblue" : "textgreen"}`}>
                  {service.title}
                </h3>
                <p className="text-gray-600">{service.description}</p>
                <div className="mt-6">
                  <a
                    href="#"
                    className={`inline-flex items-center ${index % 2 === 0 ? "textblue" : "textgreen"} hover:underline`}
                  >
                    Learn more <ChevronRight className="h-4 w-4 ml-1" />
                  </a>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-16 text-center">
            <Link
              to='/service'
              className="inline-flex items-center bgblue hover:bg-blue-600 text-white font-medium py-3 px-8 rounded-lg transition duration-300"
            >
              View all services <ArrowRight className="h-4 w-4 ml-2" />
            </Link>
          </div>
        </div>
      </section>
      <section className="w-full py-12 md:py-24 lg:py-32 bg-gradient-to-br from-slate-50 to-blue-50">
        <div className="px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
            <div className="text-sm text-purple-600 font-semibold uppercase tracking-wide">How We Work</div>
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl text-gray-900">Our Core Values</h2>
            <p className="max-w-[800px] text-gray-600 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              They define how we operate, support our users, and build trust. These six values are embedded in every decision, product, and service we offer.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Customer First */}
            <div className="flex flex-col items-center text-center space-y-4 p-6 bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow">
              <div className="p-4 rounded-full bg-purple-100">
                <Heart className="h-8 w-8 text-purple-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900">Customer First, Always</h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                ✅ We prioritize your needs at every step. Whether it's tax filing or expert advice, we're here to simplify your financial journey and deliver peace of mind.
              </p>
            </div>

            {/* Accuracy */}
            <div className="flex flex-col items-center text-center space-y-4 p-6 bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow">
              <div className="p-4 rounded-full bg-purple-100">
                <Target className="h-8 w-8 text-purple-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900">Accurate Filing </h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                🔒 Precision drives our process. From form detection to final submission, every document and detail is reviewed with utmost care.
              </p>
            </div>

            {/* Simplify Complex */}
            <div className="flex flex-col items-center text-center space-y-4 p-6 bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow">
              <div className="p-4 rounded-full bg-purple-100">
                <Lightbulb className="h-8 w-8 text-purple-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900">Simplify the Complex</h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                🧠 We take the confusion out of tax and compliance. Clear steps, smart automation, and user-friendly tools make your tasks easy and understandable.
              </p>
            </div>

            {/* People & Technology */}
            <div className="flex flex-col items-center text-center space-y-4 p-6 bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow">
              <div className="p-4 rounded-full bg-purple-100">
                <User className="h-8 w-8 text-purple-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900">Powered by People & Technology</h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                🤝 Our team of CAs, consultants, and tech experts work together to provide the perfect blend of human insight and digital speed.
              </p>
            </div>

            {/* Reliable */}
            <div className="flex flex-col items-center text-center space-y-4 p-6 bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow">
              <div className="p-4 rounded-full bg-purple-100">
                <MessageCircle className="h-8 w-8 text-purple-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900">Reliable. Responsive. Responsible.</h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                🔄 We don't just offer services — we build relationships. Count on us for timely updates, expert help, and ongoing support.
              </p>
            </div>

            {/* Trust & Transparency */}
            <div className="flex flex-col items-center text-center space-y-4 p-6 bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow">
              <div className="p-4 rounded-full bg-purple-100">
                <Lock className="h-8 w-8 text-purple-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900">Built on Trust and Transparency</h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                🔐 Your data is safe with us. We operate with full transparency, secure systems, and a commitment to ethical practices.
              </p>
            </div>
          </div>
        </div>
      </section>
      {/* Section 4: Our Team */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold textblue mb-6">Meet Our Leadership Team</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our experienced team brings decades of expertise in IT, compliance, and business operations to solve your
              most complex filing challenges.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-10">
            {team.map((member, index) => (
              <div
                key={index}
                className="bg-gray-50 rounded-lg overflow-hidden shadow-sm hover:shadow-md transition duration-300"
              >
                <div className="h-64 overflow-hidden">
                  <img
                    src={member.image || "/placeholder.svg"}
                    alt={member.name}
                    className="w-full h-full object-cover object-center"
                  />
                </div>
                <div className="p-6">
                  <h3 className={`text-xl font-semibold mb-1 ${index % 2 === 0 ? "textblue" : "textgreen"}`}>
                    {member.name}
                  </h3>
                  <p className="text-gray-500 mb-4">{member.position}</p>
                  <p className="text-gray-600 text-sm">{member.bio}</p>
                </div>
              </div>
            ))}

          </div>

        </div>
      </section>

      {/* Section 5: Testimonials */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bgblue relative">
        <div className="absolute inset-0 bgblue opacity-90"></div>
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">What Our Clients Say</h2>
            <p className="text-xl text-white/90 max-w-3xl mx-auto">
              Don't just take our word for it. Here's what our clients have to say about our IT filing solutions.
            </p>
          </div>
          <TestimonialSlider />
          {/* <div className="mt-16 text-center">
            <a
              href="#"
              className="inline-flex items-center bg-white hover:bg-gray-100 textblue font-medium py-3 px-8 rounded-lg transition duration-300"
            >
              Read more success stories <ArrowRight className="h-4 w-4 ml-2" />
            </a>
          </div> */}
        </div>
      </section>


    </div>
  )
}

export default AboutUsPage
