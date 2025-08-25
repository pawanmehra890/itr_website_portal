import React, { useState } from "react";


const faqs = [
    {
        question: "1. What is ITR and why should I file it?",
        answer:
            "ITR (Income Tax Return) is a form used to declare your income, deductions, and taxes paid to the Income Tax Department. Filing ITR is mandatory if your income exceeds the threshold and is beneficial even if not mandatory for getting refunds, visa applications, and financial records.",
    },
    {
        question: "2. Who is required to file an Income Tax Return?",
        answer:
            "Individuals earning above ₹2.5 lakh per year (₹3 lakh for senior citizens), freelancers, businesses, NRIs, or anyone with capital gains or foreign income must file an ITR.",
    },
    {
        question: "3. What documents do I need to file my ITR?",
        answer:
            "Common documents include Form 16, PAN, Aadhaar, salary slips, bank statements, investment proofs, trading reports, Form 26AS, and rent receipts (if applicable).",
    },
    {
        question: "4. How do I know which ITR form is right for me?",
        answer:
            "Our platform uses smart form detection. You can answer a few simple questions, and we’ll automatically determine the correct ITR form for you.",
    },
    {
        question: "5. What is the deadline to file ITR for this year?",
        answer:
            "For Financial Year 2024–25 (Assessment Year 2025–26), the deadline to file Income Tax Return (ITR) for individuals not requiring audit is 31st July 2025. However, deadlines may be extended by the Income Tax Department, so it's advisable to check for the latest updates.",
    },
    {
        question: "6. Can I file ITR if I missed the deadline?",
        answer:
            "Yes, you can file a belated return before 31st December of the assessment year, but a late fee may apply.",
    },
    {
        question: "7. What’s the difference between automatic and manual ITR filing on your website?",
        answer:
            "In automatic filing, our system guides you step-by-step to detect the right ITR. In manual filing, you can directly select ITR-1, 2, 3, or 4 if you already know what to file.",
    },
    {
        question: "8. Can I file my ITR if I have multiple income sources like salary + stock trading?",
        answer:
            "Absolutely! Our platform supports multiple income types like salary, business, capital gains (stocks, mutual funds), rental income, and more.",
    },
    {
        question: "9. Is it safe to upload my financial documents on your platform?",
        answer:
            "Yes, we use bank-grade encryption and secure servers to protect your data. Your privacy and confidentiality are our top priority.",
    },
    {
        question: "10. What is e-verification and how do I complete it?",
        answer:
            "E-verification is the process of confirming your ITR online via Aadhaar OTP, net banking, or EVC. Our team assists you throughout the process.",
    },
    {
        question: "11. What is the difference between ITR-1, 2, 3, and 4?",
        answer:
            "ITR-1: For salaried individuals with one house property\n\nITR-2: For capital gains, multiple house properties, or foreign income\n\nITR-3: For professionals, business income, or partners in a firm\n\nITR-4: For presumptive income taxpayers under Section 44AD, 44ADA, etc.",
    },
    {
        question: "12. What are your pricing plans?",
        answer:
            "We offer both Normal and Premium plans. Pricing depends on the complexity of your income. View our Plans & Pricing page for full details.",
    },
    {
        question: "13. Do you provide CA consultation for tax planning or queries?",
        answer:
            "Yes! Our e-CA and Consultancy services connect you with expert Chartered Accountants for personalized tax advice, planning, and dispute support.",
    },
    {
        question: "14. Do you provide GST and MCA compliance services too?",
        answer:
            "Yes. We provide GST registration, return filing, and MCA services like company registration, ROC filing, and more.",
    },
    {
        question: "15. How long does it take to file my ITR through your platform?",
        answer:
            "For simple cases, it can be done within 24–48 hours once all documents are uploaded. Premium services offer priority processing.",
    },
    {
        question: "16. Can I file ITR as an NRI (Non-Resident Indian)?",
        answer:
            "Yes, we support NRI filings and guide you on the necessary documents and income declaration rules applicable to non-residents.",
    },
    {
        question: "17. How do I track the status of my ITR?",
        answer:
            "After filing, you can track your ITR status through our dashboard or on the official Income Tax portal.",
    },
    {
        question: "18. What if I receive a notice from the Income Tax Department?",
        answer:
            "Our Consultancy team can help you respond to notices, explain discrepancies, and handle the process professionally.",
    },
    {
        question: "19. What payment methods do you accept?",
        answer:
            "We accept all major payment methods including UPI, credit/debit cards, and net banking. All payments are securely processed.",
    },
    {
        question: "20. How can I contact your support team?",
        answer:
            "You can reach us via the Contact Us page, live chat, or contact our customer care at +91 8069069445, WhatsApp us at +91 7303166773, or email us at Support@taxfileindia.in. Our team is available to assist you with any query.",
    },
];

export default function FaqPage() {
    const [openIndex, setOpenIndex] = useState(null);

    const toggle = (index) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <div className="max-w-4xl mx-auto p-4">
            <h1 className="text-3xl font-bold text-center mb-6 text-gray-800">
                Frequently Asked Questions (ITR)
            </h1>
            <div className="space-y-4">
                {faqs.map((faq, index) => (
                    <div key={index} className="border border-gray-300 rounded-xl">
                        <button
                            onClick={() => toggle(index)}
                            className="w-full flex justify-between items-center text-left px-4 py-3 font-medium text-gray-800 focus:outline-none"
                        >
                            {faq.question}
                            <span>{openIndex === index ? "−" : "+"}</span>
                        </button>
                        {openIndex === index && (
                            <div className="px-4 pb-4 text-sm text-gray-700 whitespace-pre-line">
                                {faq.answer}
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
}
