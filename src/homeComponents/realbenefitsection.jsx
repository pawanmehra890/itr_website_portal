"use client";
import { CheckCircle2 } from "lucide-react";
import { motion } from "framer-motion";

const RealBenefitsSection = () => {
  const benefits = [
    "Claim TDS Refund",
    "Avoid Penalties and Notices",
    "Easy Approval of Loans",
    "Responsibility towards nation",
    "Quick Visa Approval",
    "Build Financial Credibility"
  ];

  return (
    <section className=" px-4 bg-white mb-10">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-12 text-center"
        >
          <h2 className="text-3xl font-bold text-[#0F766E] mb-4">
            Top Reasons You Should File Your ITR Today
          </h2>
          <div className="w-20 h-1 bg-[#0284C7] mx-auto"></div>
        </motion.div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {benefits.map((benefit, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-[#f8fafc] p-6 rounded-lg border-l-4 border-[#0F766E] hover:shadow-md transition-shadow"
            >
              <div className="flex items-start gap-4">
                <CheckCircle2 className="h-6 w-6 mt-1 text-[#0284C7] flex-shrink-0" />
                <h3 className="text-lg font-medium text-gray-800">{benefit}</h3>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA Section */}
        {/* <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="mt-16 bgblue p-8 rounded-xl text-center text-white"
        >
          <h3 className="text-2xl font-bold mb-4">Become A Partner</h3>
          <ul className="max-w-2xl mx-auto space-y-3 text-left mb-6">
            <li className="flex items-start gap-3">
              <CheckCircle2 className="h-5 w-5 mt-0.5 text-[#FFD700]" />
              <span>Earn from all our services including registrations</span>
            </li>
            <li className="flex items-start gap-3">
              <CheckCircle2 className="h-5 w-5 mt-0.5 text-[#FFD700]" />
              <span>Accelerated growth through targeted business network</span>
            </li>
            <li className="flex items-start gap-3">
              <CheckCircle2 className="h-5 w-5 mt-0.5 text-[#FFD700]" />
              <span>Earn up to Rs. 20 lakh per year</span>
            </li>
            <li className="flex items-start gap-3">
              <CheckCircle2 className="h-5 w-5 mt-0.5 text-[#FFD700]" />
              <span>Training and education on all services</span>
            </li>
          </ul>
                          <button className="bg-white text-[#0F766E] hover:bg-teal-50 hover:text-teal-700 hover:border-teal-200 px-6 py-3 rounded-full font-bold transition-all duration-300 hover:scale-105 hover:shadow-lg border border-transparent">
            Join Us As Partner
          </button>
        </motion.div> */}
      </div>
    </section>
  );
};

export default RealBenefitsSection;