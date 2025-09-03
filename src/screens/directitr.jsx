"use client"
import React, { useEffect } from "react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Checkbox } from "@/components/ui/checkbox"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { ChevronLeft, ChevronRight, FileText, CheckCircle, Upload, Info, DeleteIcon, Loader2 } from "lucide-react"
import { useParams } from "react-router-dom"
import { ProcessCompleteCard } from "./excelFileupload.jsx"
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import { BaseUrl } from "../interceptor/baseUrl.js"
import { getStorageValue } from "../interceptor/local.js"
import axios from "axios"
import { toast } from "react-toastify"
import { useRazorpayPayment } from "../hooks/useRazorpayPayment.js"

function PriceWithDiscount({ originalPrice, discountPercent }) {
  const discountedPrice = Math.round(originalPrice * (1 - discountPercent / 100));

  return (
    <div>
      <span className="line-through text-gray-400 mr-2">₹{originalPrice}</span>
      <span className="text-green-600 font-bold text-lg">₹{discountedPrice}</span>
    </div>
  );
}

export default function DirectItr() {
  const [userData, setUserData] = useState()
  const [planData, setItrPlanData] = useState()
  const [fileName, setFileName] = useState('')
  const { itrType } = useParams()
  console.log(itrType, 'itrType')
  const [currentStep, setCurrentStep] = useState(1)
  const [formData, setFormData] = useState({
    selectedDocs: [], // Array of selected document names
    paymentPlan: "",
    customizeOptions: [],
    totalPrice: 0,
    planId: "",
    discount: "",
    couponCode: "",
    couponDiscount: 0,
    isCouponApplied: false,
    showCouponInput: false,
    couponId: null,
    walletBalance: 0,
    useWallet: false,
    walletAmount: 0,
    showWalletInput: false,

    enquiryData: {
      name: "",
      email: "",
      phone: "",
      message: "",
    },
    uploadedDocuments: [],
  })
  const id = getStorageValue('userId')

  // Reset form on component mount
  useEffect(() => {
    resetForm();
  }, []);

  // Monitor customizeOptions changes
  useEffect(() => {
    console.log('Customize options changed:', formData.customizeOptions);
  }, [formData.customizeOptions]);

  // Monitor paymentPlan changes
  useEffect(() => {
    console.log('Payment plan changed:', formData.paymentPlan);
  }, [formData.paymentPlan]);

  useEffect(() => {
    const getPlanByITR = async () => {
      const accessToken = getStorageValue('accessToken');
      if (!accessToken) {
        toast.error("User not authenticated.");
        return;
      }
      try {

        const response = await axios.get(
          `${BaseUrl}api/v1/plan-pricing/getPlanListByPlanName?planName=${itrType?.toLowerCase()}`,
          {
            headers: {
              Authorization: `Bearer ${accessToken}`
            }
          }
        );
        setItrPlanData(response?.data?.data)

        // Reset form data when ITR type changes
        resetForm();

        console.log('User data:', response.data);
        // You can now set this data in state or context
      } catch (error) {
        console.log(error)
        console.error('Login failed:', error.response?.data || error.message);
      }
    };

    getPlanByITR();
  }, [itrType]);


  useEffect(() => {
    const getPlanByITR = async () => {
      try {
        const accessToken = getStorageValue('accessToken');
        if (!accessToken) {
          toast.error("User not authenticated.");
          return;
        }

        const response = await axios.get(
          `${BaseUrl}api/v1/users/customer/myProfile/${id}`,
          {
            headers: {
              Authorization: `Bearer ${accessToken}`
            }
          }
        );
        setUserData(response?.data?.data)

        // Fetch wallet balance
        const walletResponse = await axios.get(
          `${BaseUrl}api/v1/wallet/getMyWalletBalance?userId=${id}`,
          {
            headers: {
              Authorization: `Bearer ${accessToken}`
            }
          }
        );

        const walletBalance = walletResponse?.data?.data || 0;
        updateFormData("walletBalance", walletBalance);

        console.log('User data:', response.data);
        console.log('Wallet balance:', walletBalance);
        // You can now set this data in state or context
      } catch (error) {
        console.log(error)
        console.error('Login failed:', error.response?.data || error.message);
      }
    };

    getPlanByITR();
  }, [itrType]);

  const handleScrollontop = () => {

    window.scrollTo(0, 0); // Scroll to top on route change
  }

  const { initiatePayment } = useRazorpayPayment({ userData: userData });

  const handleSubmittoPayment = async () => {
    const finalAmount = calculateFinalAmount();
    const enquiryData = formData?.enquiryData;
    const accessToken = getStorageValue('accessToken');
    if (!accessToken) {
      toast.error("User not authenticated.");
      return;
    }

    // If wallet is being used, debit the wallet first
    if (formData.useWallet && formData.walletAmount > 0) {
      try {
        const walletDebitPayload = {
          userId: parseInt(id),
          amount: formData.walletAmount,
          description: "ITR Filing payment deduction"
        };

        const walletResponse = await axios.post(
          `${BaseUrl}api/v1/wallet/customerDebitWallet`,
          walletDebitPayload,
          {
            headers: {
              Authorization: `Bearer ${accessToken}`
            }
          }
        );

        if (walletResponse.data?.success) {
          toast.success(`Wallet debited: ₹${(Number(formData.walletAmount) || 0).toFixed(2)}`);
        } else {
          toast.error("Failed to debit wallet. Please try again.");
          return;
        }
      } catch (error) {
        console.error("Wallet debit error:", error);
        toast.error("Failed to debit wallet. Please try again.");
        return;
      }
    }

    initiatePayment(
      formData,
      async (razorpayResponse) => {
        try {
          const paymentPayload = {
            userId: id,
            planId: formData?.planId,
            couponId: formData.isCouponApplied && formData.couponId ? formData.couponId : null,
            couponDiscountAmount: formData?.couponDiscount || 0,
            referralDiscountAmount: null,
            amount: formData?.totalPrice,
            finalAmount: finalAmount,
            status: "SUCCESS",
            paymentPlan: "MONTHLY",
            transactionId: razorpayResponse.razorpay_payment_id,
            // orderId: razorpayResponse.razorpay_order_id, // Add order ID from Razorpay
          };

          const paymentRes = await axios.post(`${BaseUrl}api/v1/payments/purchasePlan`, paymentPayload
            ,
            {
              headers: {
                Authorization: `Bearer ${accessToken}`
              }
            }
          );
          if (paymentRes.data?.success) {
            toast.success("Payment successful!");

            await handleaddProcess(paymentRes);
            handleNext(19);
            // Then trigger consultancy creation
            const updatedConsultancyData = {
              userId: localStorage.getItem("userId"),
              customerType: "INDIVIDUAL_RESIDENT",
              filingYear: "2023-24",
              status: "PENDING",
              incomeTypes: {
                salary: 700000,
                rentalIncome: 150000,
                interestIncome: 50000,
              },
              planType: "Premium",
              detectedITRForm: "ITR-2",
              amount: 1200.0,
              comments: "Uploaded required documents",
              staffId: 2,
            };

            // TODO: Call consultancy creation API here
            console.log("Now create consultancy:", updatedConsultancyData);
          } else {
            toast.error("Payment failed.");
          }
        } catch (err) {
          console.error("API error:", err);
          toast.error(err?.response?.data?.message || "An error occurred while recording payment.");
        }
      },
      (error) => {
        console.error("Razorpay failed:", error);
        toast.error("Payment process cancelled or failed.");
      }
    );
  };



  const handleaddProcess = async (paymentRes) => {
    try {
      const accessToken = getStorageValue('accessToken');
      console.log(accessToken, 'accessToken')
      if (!accessToken) {
        toast.error("User not authenticated.");
        setLoading(false);
        return;
      }
      const paymentId = paymentRes?.data?.data?.paymentId


      const incomeTypes = {};

      Object.entries(formData).forEach(([key, value]) => {
        // Exclude nested objects
        const isExcludedKey = ["enquiryData", "uploadedDocuments", "selectedDocs", "customizeOptions"].includes(key);

        if (isExcludedKey || value === "" || value === null || value === undefined) return;

        // If it's an array, join it into a string
        if (Array.isArray(value) && value.length > 0) {
          incomeTypes[key] = value.join(', ');
        }

        // If it's a primitive string/number/boolean
        if (typeof value === "string" || typeof value === "number" || typeof value === "boolean") {
          incomeTypes[key] = value;
        }
      });
      const currentYear = new Date().getFullYear();
      const previousYear = currentYear - 1;
      const selectedYear = localStorage.getItem('selectedYear')
      const filingYear = selectedYear ? selectedYear : `${previousYear}-${currentYear}`;


      const payload = {
        "userId": Number(id),
        "customerType": "Direct ITR",
        "filingYear": currentYear,
        "status": "PENDING",
        "incomeTypes": incomeTypes,
        "planType": formData?.paymentPlan,
        "detectedITRForm": itrType?.toUpperCase(),
        "amount": formData?.totalPrice,
        "comments": "Uploaded required documents",
        "staffId": null,
        "paymentId": paymentId || null
      }
      console.log(payload, 'payloadpayload')

      const res = await axios.post(
        `${BaseUrl}api/v1/applications/create`,
        payload,
        {
          headers: {
            Authorization: `Bearer ${accessToken}`
          }
        }

      );
      console.log(res, 'resres')
      localStorage.setItem('applicationId', res?.data?.appId)
      localStorage.removeItem('selectedYear')
      toast.success("Profile updated successfully!");
    } catch (err) {
      toast.error("Failed to update profile. Please try again.");
      console.error(err);
    } finally {
    }
  };
  const [loading, setLoading] = useState(false)
  const UploadDocument = async () => {
    setLoading(true)
    const uploadedDocs = formData.uploadedDocuments; // { adharcard: File, incomecertificate: File, ... }
    const darta = [];
    const payload = new FormData();
    const accessToken = getStorageValue('accessToken');
    // Example: you can set staffId dynamically or keep it null
    const staffId = 302; // or null, or get from somewhere

    Object.entries(uploadedDocs).forEach(([key, file]) => {
      darta.push({
        applicationId: Number(localStorage.getItem('applicationId')),
        customerId: Number(id),
        staffId: null,
        status: "UPLOADED",
        comment: `${file.name} for ITR FILLING`,
        fileCategory: `${file.name}` // e.g., "adharcard"
      });
      payload.append("files", file); // append each file
    });

    payload.append("dataList", JSON.stringify(darta));
    toast.success("Document uploaded successfully !");
    // payload.append("userId", formData.userId);

    try {
      const response = await axios.post(`${BaseUrl}api/v1/application-files/uploadMultipleApplicationFiles  `, payload, {
        headers: {
          "Content-Type": "multipart/form-data",
          Authorization: `Bearer ${accessToken}`
        }
      });
      console.log("Upload successful", response.data);
      handleNext(6)
    } catch (error) {
      console.error("Upload failed:", error);
    } finally {
      setLoading(false)
    }
  };
  // ITR Type specific configurations
  var itrConfigurations = {
    "Salary_House Property_Other Source(ITR1)": {
      name: "Salary+House Property+Other Source(ITR1)",

      description: "For individuals with income from salary, one house property, and other sources",
      plans: {
        standard: {
          price: 500,
          features: [
            "Salary income",
            "One house property",
            "Other sources income (interest, etc.)",
            "Basic deductions"
          ]
        },
        premium: {
          price: 1000,
          features: [
            "Everything in Standard",
            "Deduction optimization",
            "Tax saving suggestions",
            "Priority support"
          ]
        },
        customize: {
          options: [
            { name: "consultancy", price: 100 },
            { name: "Salary income", price: 100 },
            { name: "House property", price: 150 },
            { name: "Capital gains (up to 1.25L)", price: 200 },
            { name: "Other source income", price: 100 },
            { name: "Agriculture income", price: 150 },
            { name: "Deduction optimization", price: 200 }
          ]
        }
      },
      documents: ["Income from Salary", "Income from House Property", "Capital Gain ≤ ₹1.25 Lakhs (Shares/MF)", "Other Source Income", " Agricultural Income", "Deductions (Chapter VI-A)"],

    },
    "Salary_HouseProperty_Capital Gain_Other Source(ITR2)": {
      name: "Salary+HouseProperty+Capital Gain+Other Source(ITR2)",
      description: "For individuals and HUFs not having income from business or profession",
      plans: {
        standard: {
          price: 800,
          features: [
            "Salary income",
            "Multiple house properties",
            "Capital gains",
            "Foreign income/assets"
          ]
        },
        premium: {
          price: 1500,
          features: [
            "Everything in Standard",
            "NRI taxation support",
            "Director/Partner income",
            "Unlisted shares handling"
          ]
        },
        customize: {
          basePrice: 500,
          options: [
            { name: "consultancy", price: 100 },
            { name: "NRI Customer", price: 200 },
            { name: "Director or Partner", price: 250 },
            { name: "Unlisted equity Shares", price: 300 },
            { name: "Salary income", price: 150 },
            { name: "House property", price: 200 },
            { name: "Foreign assets/income", price: 350 },
            { name: "Indian Capital Gain", price: 250 }
          ]
        }
      },
      documents: [" Director in a Company", " Partner in a Firm (without remuneration)", "Unlisted Equity Shares", "Salary", "House Property (self-occupied or let out", " Foreign Capital Gain or Foreign Assets", "Indian Capital Gains (Shares, MF, Property)", "Other Source Income", " Agricultural Income (for exemption)", "Deductions (Chapter VI-A)"]
    },
    "Salary_HouseProperty_ForeignCapital_OtherSource(ITR2)": {
      name: "Salary+HouseProperty+ForeignCapital+OtherSource(ITR2)",
      description: "For individuals and HUFs having income from business or profession",
      plans: {
        standard: {
          price: 1200,
          features: [
            "Business income",
            "Professional income",
            "Trading income",
            "Basic bookkeeping"
          ]
        },
        premium: {
          price: 2000,
          features: [
            "Everything in Standard",
            "Advanced bookkeeping",
            "Trading analysis",
            "Business deductions"
          ]
        },
        customize: {
          basePrice: 800,
          options: [
            { name: "consultancy", price: 100 },
            { name: "Professional Income", price: 300 },
            { name: "Business Income", price: 400 },
            { name: "Intraday Trading", price: 350 },
            { name: "Future and Option Trading", price: 400 },
            { name: "Salary income", price: 200 },
            { name: "House property", price: 250 }
          ]
        }
      },
      documents: ["Director or Partner", "Unlisted Equity Shares", "Salary", "House Property (Rental or Self)", "Foreign Capital Gains / Foreign Assets", "Indian Capital Gains", "Professional Income (44ADA or Normal)", "Business Income (44AD or Normal)", " Intraday Trading (Speculative Income)", "Futures and Options (F&O)", "Other Source Income", "Agricultural Income", "Deductions (80C to 80U)"]
    },
    "Salary_HouseProperty_CapitalGain(Indian_Foreign)_OtherSource(ITR2)": {
      name: "Salary+HouseProperty+CapitalGain(Indian Foreign)+OtherSource(ITR2)",
      description: "For individuals, HUFs and firms with presumptive income (44AD/44AE/44ADA)",
      plans: {
        standard: {
          price: 1000,
          features: [
            "Presumptive income filing",
            "Business income (44AD/44AE/44ADA)",
            "Salary income",
            "Basic deductions"
          ]
        },
        premium: {
          price: 1800,
          features: [
            "Everything in Standard",
            "Advanced bookkeeping",
            "Tax optimization",
            "Business deductions"
          ]
        },
        customize: {
          basePrice: 600,
          options: [
            { name: "consultancy", price: 100 },
            { name: "44AD/44AE/44ADA", price: 300 },
            { name: "Salary income", price: 200 },
            { name: "House property", price: 250 },
            { name: "Capital gains (up to 1.25L)", price: 300 },
            { name: "Other source income", price: 200 }
          ]
        }
      },
      documents: ["Salary", " House Property (only one)", " Capital Gains up to ₹1.25 Lakhs", " Presumptive Income (44AD / 44AE / 44ADA)", " 44AD: Business Income", "44AE: Transporters", "44ADA: Professional Income", " Other Source Income", " Agricultural Income (< ₹5,000)", " Deductions (Chapter VI-A)"]
    }
  }


  const customizeOptionsPrices = {
    // "Smart Consulatancy": 199,
    // "Smart Consultancy": 199, // for ITR-2/3 deductionNonResidency
    // "Other Commitments": 101,
    "NRI Customer": 1000,

    "Income from Salary": 299,

    "Income from Salary ": 299, // with trailing space for ITR-1
    "Income from House Property": 300,
    "Income from House Property ": 300, // with trailing space for ITR-1
    "House Property": 300, // for ITR-2/3
    "Capital Gain of 1.25 Lacs": 300,
    "Capital Gain upto 1.25 Lacs": 300,
    "Presumptive Income 44AD/44AE/44ADA": 1500,
    "Director or Partner": 200,
    "Unlisted equity Shares": 200,
    "Foreign Capital Gain or Foreign Assets": 1500,
    "Indian Capital Gain": 1000,
    "Professional Income": 1000,
    "Business Income": 2000,
    "Buisness Income": 2000, // typo in ITR-3
    "Intraday Trading": 1000,
    "Future and Option Trading": 1000,
    "Furture and Option Trading": 1000, // typo in ITR-3
    "Other Source Income": 200,
    "Agriculture Income": 0,
    "Deduction": 200,
    "Deductions": 200, // for ITR-3
    // "NRI Customer": 0, // for ITR-2/3 deductionNonResidency
    "44AD/44AE/44ADA": 300,
    "Capital gains (up to 1.25L)": 300,
    "Other source income": 200,
  };

  const calculateCustomizePrice = (options) => {
    const total = options.reduce(
      (total, option) => total + (customizeOptionsPrices[option] || 0),
      0
    );
    console.log('Calculating customize price:', { options, total, prices: options.map(opt => customizeOptionsPrices[opt]) });
    return total;
  };


  const itrPlans = {
    "Salary_House Property_Other Source(ITR1)": {
      standard: 799,
      premium: 1099,
      customize: [
        // "Smart Consulatancy",
        // "Other Commitments",
        "Income from Salary ",
        "Income from House Property ",
        "Capital Gain of 1.25 Lacs",
        "Other Source Income",
        "Agriculture Income",
        "Deduction",
      ],

    },
    "Salary_HouseProperty_Capital Gain_Other Source(ITR2)": {
      standard: 4999,
      premium: 3999,
      customize: [
        // "Smart Consulatancy",
        // "Other Commitments",
        "Director or Partner",
        "Unlisted equity Shares",
        "Income from Salary",
        "House Property",
        "Foreign Capital Gain or Foreign Assets",
        "Indian Capital Gain",
        "Other Source Income",
        "Agriculture Income",
        "Deduction",
      ],

      deductionNonResidency: [
        "NRI Customer",
        // "Smart Consultancy",
        // "Other Commitments",
        "Director or Partner",
        "Unlisted equity Shares",
        "Income from Salary",
        "House Property",
        "Foreign Capital Gain or Foreign Assets",
        "Indian Capital Gain",
        "Other Source Income",
        "Agriculture Income", "Deduction"
      ]

    },
    "Salary_HouseProperty_ForeignCapital_OtherSource(ITR2)": {
      standard: 4999,
      premium: 3999,
      customize: [
        // "Smart Consulatancy",
        // "Other Commitments",
        "Director or Partner",
        "Unlisted equity Shares",
        "Income from Salary",
        "House Property",
        "Foreign Capital Gain or Foreign Assets",
        "Indian Capital Gain",
        "Other Source Income",
        "Agriculture Income",
        "Deduction",
      ],

      deductionNonResidency: [
        "NRI Customer",
        // "Smart Consultancy",
        // "Other Commitments",
        "Director or Partner",
        "Unlisted equity Shares",
        "Income from Salary",
        "House Property",
        "Foreign Capital Gain or Foreign Assets",
        "Indian Capital Gain",
        "Other Source Income",
        "Agriculture Income", "Deduction"
      ]

    },
    "Salary_HouseProperty_CapitalGain(Indian_Foreign)_OtherSource(ITR2)": {
      standard: 4999,
      premium: 3999,
      customize: [
        // "Smart Consulatancy",
        // "Other Commitments",
        "NRI Customer",
        "Director or Partner",
        "Unlisted equity Shares",
        "Income from Salary",
        "House Property",
        "Foreign Capital Gain or Foreign Assets",
        "Indian Capital Gain",
        "Other Source Income",
        "Agriculture Income",
        "Deduction",
      ],

      deductionNonResidency: [
        "NRI Customer",
        // "Smart Consultancy",
        // "Other Commitments",
        "Director or Partner",
        "Unlisted equity Shares",
        "Income from Salary",
        "House Property",
        "Foreign Capital Gain or Foreign Assets",
        "Indian Capital Gain",
        "Other Source Income",
        "Agriculture Income", "Deduction"
      ]

    },
    itr3: {
      standard: 5999,
      premium: 4999,
      customize: [
        // "Smart Consulatancy",
        // "Other Commitments",
        "Director or Partner",
        "Unlisted equity Shares",
        "Income from Salary",
        "House Property",
        "Foreign Capital Gain or Foreign Assets",
        "Indian Capital Gain",
        "Professional Income",
        "Business Income",
        "Intraday Trading",
        "Future and Option Trading",
        "Other Source Income",
        "Agriculture Income",
        "Deduction",
      ],
      deductionNonResidency: [
        "NRI Customer",
        // "Smart Consulatancy",
        // "Other Commitments",
        "Director or Partner",
        "Unlisted equity Shares",
        "Income from Salary",
        "House Property",
        "Foreign Capital Gain or Foreign Assets",
        "Indian Capital Gain",
        "Professional Income",
        "Buisness Income",
        "Intraday Trading",
        "Furture and Option Trading",
        "Other Source Income",
        "Agriculture Income", "Deductions"
      ]
    },
    itr4: {
      standard: 2599,
      premium: 1999,
      customize: [
        // "Smart Consulatancy",
        // "Other Commitments",
        "Income from Salary",
        "Income from House Property",
        "Capital Gain upto 1.25 Lacs",
        "Presumptive Income 44AD/44AE/44ADA",
        "Other Source Income",
        "Agriculture Income",
        "Deduction",
      ],
    },
  }
  const defaultDocuments = {
    "Salary_House Property_Other Source(ITR1)": {
      categories: [
        "Income from Salary",
        "Income from House Property",
        "Capital Gain of 1.25 Lacs",
        "Other Source Income",
        "Agriculture Income",
        "Deduction"
      ],
      documents: {
        "Income from Salary": ["Form 16", "Salary Slips"],
        "Income from House Property": [
          "Rent Agreement (if let-out)",
          "Rent Receipts",
          "Home Loan Interest Certificate",
          "Municipal Tax Receipts"
        ],
        "Capital Gain of 1.25 Lacs": ["Capital Gain Report from broker/MF", "Profit and Loss Statement"],
        "Other Source Income": [
          "Bank Interest Certificates (Savings, FD)",
          "Dividend Statements (Mutual Fund, Equity)",
          "Pension slip if applicable"
        ],
        "Agriculture Income": ["Land Ownership Proof", "Sale Receipts of produce or crops (if available)"],
        "Deduction": [
          "80C: LIC Premium Receipts, PPF, ELSS, NSC, Tuition Fee Receipts, Home Loan Principal Certificate",
          "80D: Health Insurance Premium Receipts",
          "80G: Donation Receipts with 80G Certificate",
          "80TTA: Savings Bank Interest Statement",
          "80CCD(1B): NPS Contribution Proof"
        ]
      }
    },
    "Salary_HouseProperty_Capital Gain_Other Source(ITR2)": {
      categories: [
        "Director or Partner",
        "Unlisted equity Shares",
        "Income from Salary",
        "House Property",
        "Foreign Capital Gain or Foreign Assets",
        "Indian Capital Gain",
        "Other Source Income",
        "Agriculture Income",
        "Deduction"
      ],
      documents: {
        "Director or Partner": [
          "Director Identification Number (DIN)",
          "Company Name & PAN",
          "Partnership Deed",
          "Profit/Loss Sharing Ratio",
          "Capital A/c Statement (from firm)"
        ],
        "Unlisted equity Shares": [
          "Shareholding Register or Company Allotment Letter",
          "Purchase/Sale Agreement",
          "Valuation Report (if applicable)"
        ],
        "Income from Salary": ["Form 16", "Salary Slips"],
        "House Property": [
          "Rent Agreement (if rented)",
          "Rental Receipts",
          "Municipal Tax Receipts",
          "Home Loan Interest Certificate"
        ],
        "Foreign Capital Gain or Foreign Assets": [
          "Sale Agreement of foreign assets",
          "Bank Advice / Wire Transfer Proof",
          "Foreign Broker Notes",
          "Form 67 (for DTAA)",
          "Foreign Tax Return or Tax Paid Certificate",
          "Schedule FA Details (asset type, country, income)"
        ],
        "Indian Capital Gain": [
          "Capital Gain Report from broker/MF",
          "Profit and Loss Statement",
          "For Property - Sale and Purchase deed of Property"
        ],
        "Other Source Income": [
          "Bank Interest Certificates (FD, Savings)",
          "Dividend Statement",
          "Pension Receipts",
          "Gift Deed (if received)",
          "Family Pension Proof"
        ],
        "Agriculture Income": [
          "Land Ownership Documents",
          "Crop Sale Receipts",
          "Krishi Mandi Bills",
          "Location & size of land"
        ],
        "Deduction": [
          "80C: LIC Premium, PPF, ELSS, NSC, Tuition Fees, etc.",
          "80D: Health Insurance Receipt",
          "80G: Donation Receipts with 80G Certificate",
          "80E: Education Loan Interest Certificate",
          "80CCD/NPS, 80TTA, etc.: Relevant statements and receipts"
        ]
      }
    },
    "Salary_HouseProperty_ForeignCapital_OtherSource(ITR2)": {
      categories: [
        "Director or Partner",
        "Unlisted equity Shares",
        "Income from Salary",
        "House Property",
        "Foreign Capital Gain or Foreign Assets",
        "Indian Capital Gain",
        "Other Source Income",
        "Agriculture Income",
        "Deduction"
      ],
      documents: {
        "Director or Partner": [
          "Director Identification Number (DIN)",
          "Company Name & PAN",
          "Partnership Deed",
          "Profit/Loss Sharing Ratio",
          "Capital A/c Statement (from firm)"
        ],
        "Unlisted equity Shares": [
          "Shareholding Register or Company Allotment Letter",
          "Purchase/Sale Agreement",
          "Valuation Report (if applicable)"
        ],
        "Income from Salary": ["Form 16", "Salary Slips"],
        "House Property": [
          "Rent Agreement (if rented)",
          "Rental Receipts",
          "Municipal Tax Receipts",
          "Home Loan Interest Certificate"
        ],
        "Foreign Capital Gain or Foreign Assets": [
          "Sale Agreement of foreign assets",
          "Bank Advice / Wire Transfer Proof",
          "Foreign Broker Notes",
          "Form 67 (for DTAA)",
          "Foreign Tax Return or Tax Paid Certificate",
          "Schedule FA Details (asset type, country, income)"
        ],
        "Indian Capital Gain": [
          "Capital Gain Report from broker/MF",
          "Profit and Loss Statement",
          "For Property - Sale and Purchase deed of Property"
        ],
        "Other Source Income": [
          "Bank Interest Certificates (FD, Savings)",
          "Dividend Statement",
          "Pension Receipts",
          "Gift Deed (if received)",
          "Family Pension Proof"
        ],
        "Agriculture Income": [
          "Land Ownership Documents",
          "Crop Sale Receipts",
          "Krishi Mandi Bills",
          "Location & size of land"
        ],
        "Deduction": [
          "80C: LIC Premium, PPF, ELSS, NSC, Tuition Fees, etc.",
          "80D: Health Insurance Receipt",
          "80G: Donation Receipts with 80G Certificate",
          "80E: Education Loan Interest Certificate",
          "80CCD/NPS, 80TTA, etc.: Relevant statements and receipts"
        ]
      }
    },
    "Salary_HouseProperty_CapitalGain(Indian_Foreign)_OtherSource(ITR2)": {
      categories: [
        "Director or Partner",
        "Unlisted equity Shares",
        "Income from Salary",
        "House Property",
        "Foreign Capital Gain or Foreign Assets",
        "Indian Capital Gain",
        "Other Source Income",
        "Agriculture Income",
        "Deduction"
      ],
      documents: {
        "Director or Partner": [
          "Director Identification Number (DIN)",
          "Company Name & PAN",
          "Partnership Deed",
          "Profit/Loss Sharing Ratio",
          "Capital A/c Statement (from firm)"
        ],
        "Unlisted equity Shares": [
          "Shareholding Register or Company Allotment Letter",
          "Purchase/Sale Agreement",
          "Valuation Report (if applicable)"
        ],
        "Income from Salary": ["Form 16", "Salary Slips"],
        "House Property": [
          "Rent Agreement (if rented)",
          "Rental Receipts",
          "Municipal Tax Receipts",
          "Home Loan Interest Certificate"
        ],
        "Foreign Capital Gain or Foreign Assets": [
          "Sale Agreement of foreign assets",
          "Bank Advice / Wire Transfer Proof",
          "Foreign Broker Notes",
          "Form 67 (for DTAA)",
          "Foreign Tax Return or Tax Paid Certificate",
          "Schedule FA Details (asset type, country, income)"
        ],
        "Indian Capital Gain": [
          "Capital Gain Report from broker/MF",
          "Profit and Loss Statement",
          "For Property - Sale and Purchase deed of Property"
        ],
        "Other Source Income": [
          "Bank Interest Certificates (FD, Savings)",
          "Dividend Statement",
          "Pension Receipts",
          "Gift Deed (if received)",
          "Family Pension Proof"
        ],
        "Agriculture Income": [
          "Land Ownership Documents",
          "Crop Sale Receipts",
          "Krishi Mandi Bills",
          "Location & size of land"
        ],
        "Deduction": [
          "80C: LIC Premium, PPF, ELSS, NSC, Tuition Fees, etc.",
          "80D: Health Insurance Receipt",
          "80G: Donation Receipts with 80G Certificate",
          "80E: Education Loan Interest Certificate",
          "80CCD/NPS, 80TTA, etc.: Relevant statements and receipts"
        ]
      }
    },
    itr3: {
      categories: [
        "Director or Partner",
        "Unlisted equity Shares",
        "Income from Salary",
        "House Property",
        "Foreign Capital Gain or Foreign Assets",
        "Indian Capital Gain",
        "Professional Income",
        "Business Income",
        "Intraday Trading",
        "Futures and Option Trading",
        "Other Source Income",
        "Agriculture Income",
        "Deduction"
      ],
      documents: {
        "Director or Partner": [
          "Director Identification Number (DIN)",
          "Company Name & PAN",
          "Board Resolution (if applicable)"
        ],
        "Unlisted equity Shares": [
          "Shareholding Register or Statement",
          "Purchase/Sale Agreement",
          "Valuation Report (if applicable)"
        ],
        "Income from Salary": [
          "Form 16",
          "Salary Slips",
          "Employment Contract (if applicable)",
          "26AS Statement"
        ],
        "House Property": [
          "Rent Agreement",
          "Rent Receipts",
          "Interest Certificate on Home Loan",
          "Municipal Tax Receipts"
        ],
        "Foreign Capital Gain or Foreign Assets": [
          "Sale Agreement of foreign assets",
          "Broker Contract Notes",
          "Bank Advice",
          "Form 67",
          "Foreign Tax Return"
        ],
        "Indian Capital Gain": [
          "Purchase & Sale Deeds",
          "Demat Statement",
          "Broker Contract Notes",
          "Capital Gain Statement"
        ],
        "Professional Income": [
          "Invoices Raised",
          "Bank Statements",
          "Expense Proofs",
          "26AS",
          "Books of Account (if audited)"
        ],
        "Business Income": [
          "Profit & Loss Statement",
          "Balance Sheet",
          "Bank Statements",
          "Purchase/Sale Invoices",
          "GST Returns (if applicable)"
        ],
        "Intraday Trading": [
          "Brokerage Statements",
          "Contract Notes",
          "Demat Account Statement",
          "Profit/Loss Statement"
        ],
        "Futures and Option Trading": [
          "Brokerage Statements",
          "Contract Notes",
          "Demat Account Statement",
          "Derivative Trading Report"
        ],
        "Other Source Income": [
          "Interest Certificates",
          "Dividend Statements",
          "Pension Documents (if applicable)"
        ],
        "Agriculture Income": [
          "Land Ownership Proof",
          "Crop Sale Receipts",
          "Expense Records"
        ],
        "Deduction": [
          "Investment Proofs (LIC, PPF, etc.)",
          "Medical Insurance Premium Receipts",
          "Education Loan Interest Certificate",
          "Donation Receipts with 80G Certificate"
        ]
      }
    },
    itr4: {
      categories: [
        "Salary",
        "Income from House Property",
        "Capital Gain upto 1.25 Lacs",
        "Presumptive Income 44AD/44AE/44ADA",
        "44AD: Business Income",
        "44AE: Transporters",
        "44ADA: Professional Income",
        "Other Source Income",
        "Agriculture Income",
        "Deductions (Chapter VI-A)"
      ],
      documents: {
        "Salary": [
          "Form 16",
          "Salary Slips",
          "Employment Contract (optional)",
          "Form 26AS for TDS verification"
        ],
        "Income from House Property": [
          "Rent Agreement (if let out)",
          "Rent Receipts",
          "Municipal Tax Receipts",
          "Interest Certificate on Home Loan"
        ],
        "Capital Gain upto 1.25 Lacs": [
          "Capital Gain Report from broker/MF",
          "Profit and Loss Statement",
          "Purchase/Sale Documents"
        ],
        "Presumptive Income 44AD/44AE/44ADA": [
          "Sales Register or Turnover Summary",
          "Bank Statements",
          "Invoices (optional)",
          "GST Returns (if registered)",
          "Declaration opting for presumptive scheme"
        ],
        "44AD: Business Income": [
          "Sales Register or Turnover Summary",
          "Bank Statements",
          "Invoices (optional)",
          "GST Returns (if registered)"
        ],
        "44AE: Transporters": [
          "RC Book copy",
          "Number of vehicles owned",
          "Proof of ownership",
          "Trip Sheets/Log Books (optional)"
        ],
        "44ADA: Professional Income": [
          "Invoices raised",
          "Payment receipts or bank credits",
          "26AS for TDS",
          "Declaration under 44ADA"
        ],
        "Income from Salary": [
          "Bank Statements",
          "Interest Certificates (Savings A/c, FD, etc.)",
          "Dividend Statement",
          "Pension Receipts (if applicable)"
        ],
        "Other Source Income": [
          "Bank Statements",
          "Interest Certificates (Savings A/c, FD, etc.)",
          "Dividend Statement",
          "Pension Receipts (if applicable)"
        ],
        "Agriculture Income": [
          "Land Ownership Proof",
          "Crop Sale Receipts (if available)",
          "Expense Records"
        ],
        "Deduction": [
          "Section 80C: LIC Premiums, ELSS, PPF, NSC, Tuition Fee Receipts, etc.",
          "Section 80D: Health Insurance Premium Receipts",
          "Section 80G: Donation Receipts with 80G Certificate",
          "Section 80TTA: Bank Interest Statement",
          "Section 80E, 80CCD, etc.: Education Loan Interest Certificate, NPS Statement"
        ]
      }
    }
  };

  const toggleDocSelection = (doc) => {
    setFormData(prev => {
      if (prev.selectedDocs.includes(doc)) {
        // Remove document and its upload if unchecked
        const { [doc]: removed, ...remainingUploads } = prev.uploadedDocuments;
        return {
          ...prev,
          selectedDocs: prev.selectedDocs.filter(d => d !== doc),
          uploadedDocuments: remainingUploads
        };
      } else {
        return {
          ...prev,
          selectedDocs: [...prev.selectedDocs, doc]
        };
      }
    });
  };

  const handleNext = () => {
    setCurrentStep(prev => prev + 1)
    handleScrollontop()
  }
  console.log(currentStep)

  const handleBack = () => {
    resetForm()
    if (itrType) {
      return setCurrentStep(1)
    }

    // Reset form data when going back to step 1 (plan selection)
    if (currentStep === 2) {
      console.log('Going back from step 2, resetting all values');
      // Reset everything including paymentPlan to empty string
      setFormData(prev => ({
        ...prev,
        paymentPlan: "",
        customizeOptions: [],
        totalPrice: 0,
        planId: "",
        discount: "",
        couponCode: "",
        couponDiscount: 0,
        isCouponApplied: false,
        showCouponInput: false,
        couponId: null,
        useWallet: false,
        walletAmount: 0,
        showWalletInput: false,
        selectedDocs: [], // Also reset selected documents
        uploadedDocuments: {}, // Also reset uploaded documents
      }));
      console.log('Reset to step 1 - all values cleared including paymentPlan');

      // Force a small delay to ensure state is updated before proceeding
      setTimeout(() => {
        setCurrentStep(prev => prev - 1);
        handleScrollontop();
      }, 100);
      return; // Exit early to prevent immediate step change
    }

    setCurrentStep(prev => prev - 1)
    handleScrollontop()
  }

  const updateFormData = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value,
    }))
  }

  const updateEnquiryData = (field, value) => {
    setFormData(prev => ({
      ...prev,
      enquiryData: {
        ...prev.enquiryData,
        [field]: value,
      },
    }))
  }



  const handlePlanSelect = (selectedPlan) => {
    console.log('Plan selection changed to:', selectedPlan);

    // Reset all fields when plan changes
    updateFormData("couponCode", "");
    updateFormData("couponDiscount", 0);
    updateFormData("isCouponApplied", false);
    updateFormData("couponId", null);
    updateFormData("showCouponInput", false);

    // Reset wallet fields
    updateFormData("useWallet", false);
    updateFormData("walletAmount", 0);
    updateFormData("showWalletInput", false);

    // Reset customize options when switching plans
    updateFormData("customizeOptions", []);
    console.log('Customize options reset to empty array');

    updateFormData("paymentPlan", selectedPlan)
    if (selectedPlan !== "customize") {
      const matchedPlan = planData.find(
        (p) => p.planId === selectedPlan
      )
      console.log("Selected Plan:", selectedPlan)
      console.log("Matched Plan:", matchedPlan)
      if (matchedPlan) {
        updateFormData("totalPrice", matchedPlan.price)
        updateFormData("planId", matchedPlan.planId)
        // Calculate discount amount from percentage
        const discountPercentage = matchedPlan.discount || 0;
        const discountAmount = (matchedPlan.price * discountPercentage) / 100;
        updateFormData("discount", discountAmount)
        console.log("Set totalPrice:", matchedPlan.price)
        console.log("Set planId:", matchedPlan.planId)
        console.log("Set discount percentage:", discountPercentage)
        console.log("Calculated discount amount:", discountAmount)
      }
    } else {
      updateFormData("totalPrice", 0)
      updateFormData("discount", 0)
      updateFormData("planId", null)
    }
  }

  // Check if all selected docs are uploaded
  const areAllDocumentsUploaded = () => {
    return formData.selectedDocs.every(doc => formData.uploadedDocuments[doc]);
  };

  const handleCustomizeOption = (option, isChecked) => {
    if (isChecked) {
      const newOptions = [...formData.customizeOptions, option]
      const newPrice = itrConfigurations[itrType].plans.customize.basePrice +
        newOptions.reduce((sum, opt) => sum + opt.price, 0)
      updateFormData("customizeOptions", newOptions)
      updateFormData("totalPrice", newPrice)
    } else {
      const newOptions = formData.customizeOptions.filter(opt => opt.name !== option.name)
      const newPrice = itrConfigurations[itrType].plans.customize.basePrice +
        newOptions.reduce((sum, opt) => sum + opt.price, 0)
      updateFormData("customizeOptions", newOptions)
      updateFormData("totalPrice", newPrice)
    }
  }

  const handleFileUpload = (doc, e) => {
    const file = e.target.files[0];
    if (file) {
      setFormData(prev => ({
        ...prev,
        uploadedDocuments: {
          ...prev.uploadedDocuments,
          [doc]: file
        }
      }));
    }
  };
  const documents = {
    [formData.itrType]: formData.customizeOptions && formData.customizeOptions.length > 0
      ? (() => {
        const cleanedOptions = formData.customizeOptions.map(opt => opt.trim());
        console.log(cleanedOptions, 'cleanedOptions')
        return {
          categories: cleanedOptions,
          documents: cleanedOptions.reduce((acc, option) => {
            console.log(defaultDocuments, 'hiption');
            const docs =
              defaultDocuments[itrType]?.documents?.[option] ||
              itrPlans[itrType]?.tootlip?.find(t => t.key === option)?.value ||
              [];
            return { ...acc, [option]: docs };
          }, {})
        };
      })()
      : defaultDocuments[itrType] || { categories: [], documents: {} }
  };

  const handleDeleteDoc = (docName) => {
    setFormData((prev) => {
      const updatedDocs = prev.selectedDocs.filter((d) => d !== docName);
      const { [docName]: _, ...remainingFiles } = prev.uploadedDocuments;

      return {
        ...prev,
        selectedDocs: updatedDocs,
        uploadedDocuments: remainingFiles,
      };
    });
  };

  const handleClick = (e) => {
    e.preventDefault();
    const trimmedName = fileName.trim();

    if (!trimmedName || formData.selectedDocs.includes(trimmedName)) return;

    setFormData((prev) => ({
      ...prev,
      selectedDocs: [...prev.selectedDocs, trimmedName],
    }));
    setFileName("");
  };
  const resetForm = () => {
    setFormData({
      selectedDocs: [],
      paymentPlan: "",
      customizeOptions: [],
      totalPrice: 0,
      planId: "",
      discount: "",
      couponCode: "",
      couponDiscount: 0,
      isCouponApplied: false,
      showCouponInput: false,
      couponId: null,
      walletBalance: 0,
      useWallet: false,
      walletAmount: 0,
      showWalletInput: false,
      enquiryData: {
        name: "",
        email: "",
        phone: "",
        message: "",
      },
      uploadedDocuments: [],
    })
    setCurrentStep(1)
  }

  const resetToStep1 = () => {
    console.log('Before reset - customizeOptions:', formData.customizeOptions);
    setFormData(prev => ({
      ...prev,
      paymentPlan: "",
      customizeOptions: [],
      totalPrice: 0,
      planId: "",
      discount: "",
      couponCode: "",
      couponDiscount: 0,
      isCouponApplied: false,
      showCouponInput: false,
      couponId: null,
      useWallet: false,
      walletAmount: 0,
      showWalletInput: false,
      selectedDocs: [], // Also reset selected documents
    }));
    console.log('Reset to step 1 - all values cleared');
  }

  const clearCustomizeStep = () => {
    console.log('Clearing customize step completely');
    setFormData(prev => ({
      ...prev,
      customizeOptions: [],
      totalPrice: 0,
      discount: 0,
      planId: null,
    }));
  }

  // Static coupon codes for testing (will be replaced with API)
  const staticCoupons = {
    "WELCOME10": { discountPercent: 10, description: "Welcome discount 10% off" },
    "SAVE20": { discountPercent: 20, description: "Save 20% on your order" },
    "FIRST50": { discountPercent: 50, description: "First time user 50% off" },
    "ITR2024": { discountPercent: 15, description: "ITR 2024 special discount" },
    "TAXSAVE": { discountPercent: 25, description: "Tax saving season discount" }
  };

  const validateCouponCode = async (couponCode) => {
    try {
      const accessToken = getStorageValue('accessToken');
      if (!accessToken) {
        toast.error("User not authenticated.");
        return { success: false, message: "Authentication required" };
      }

      const response = await axios.get(
        `${BaseUrl}api/v1/coupons/validate/${couponCode.toUpperCase()}`,
        {
          headers: {
            Authorization: `Bearer ${accessToken}`
          }
        }
      );

      const couponData = response.data;

      // Check if coupon is active
      if (couponData.status !== "ACTIVE") {
        return { success: false, message: "Coupon is not active" };
      }

      // Check if usage limit exceeded
      if (couponData.usageCount >= couponData.maxUsageLimit) {
        return { success: false, message: "Coupon usage limit exceeded" };
      }

      // Check validity dates
      const now = new Date();
      const validFrom = new Date(couponData.validFrom[0], couponData.validFrom[1] - 1, couponData.validFrom[2], couponData.validFrom[3], couponData.validFrom[4]);
      const validTill = new Date(couponData.validTill[0], couponData.validTill[1] - 1, couponData.validTill[2], couponData.validTill[3], couponData.validTill[4]);

      if (now < validFrom || now > validTill) {
        return { success: false, message: "Coupon is not valid at this time" };
      }
      return {
        success: true,
        data: {
          couponId: couponData.couponId,
          couponCode: couponData.code,
          discountType: couponData.discountType,
          discountValue: couponData.discountValue,
          description: `${couponData.discountType === 'PERCENTAGE' ? couponData.discountValue + '%' : '₹' + couponData.discountValue} discount`
        }
      };
    } catch (error) {
      console.error('Coupon validation error:', error);
      return toast.error("Invalid coupon code")
    }
  };

  const handleCouponApply = async () => {
    if (!formData.couponCode.trim()) {
      toast.error("Please enter a coupon code");
      return;
    }

    try {
      const result = await validateCouponCode(formData.couponCode);

      if (result.success) {
        let discountAmount;

        if (result.data.discountType === 'PERCENTAGE') {
          // Calculate percentage discount
          discountAmount = (formData.totalPrice * result.data.discountValue) / 100;
        } else {
          // Fixed amount discount
          discountAmount = result.data.discountValue;
        }

        // Check if applying this coupon would make the final amount negative
        const currentFinalAmount = calculateFinalAmount();
        const newFinalAmount = currentFinalAmount - discountAmount;

        if (newFinalAmount < 0) {
          toast.error("Coupon not applicable: Final amount would be negative");
          return;
        }

        updateFormData("couponDiscount", discountAmount);
        updateFormData("isCouponApplied", true);
        updateFormData("couponId", result.data.couponId);
        toast.success(`Coupon applied! ${result.data.description}`);
      } else {
        updateFormData("couponDiscount", 0);
        updateFormData("isCouponApplied", false);
        updateFormData("couponId", null);
        toast.error(result.message);
      }
    } catch (error) {
      toast.error("Failed to validate coupon code");
    }
  };

  const handleCouponRemove = () => {
    updateFormData("couponCode", "");
    updateFormData("couponDiscount", 0);
    updateFormData("isCouponApplied", false);
    updateFormData("showCouponInput", false);
    updateFormData("couponId", null);
    toast.success("Coupon removed");
  };

  const handleWalletToggle = () => {
    const newUseWallet = !formData.useWallet;
    updateFormData("useWallet", newUseWallet);

    if (newUseWallet) {
      // Calculate wallet amount based on conditions
      const finalAmount = calculateFinalAmount();
      let walletAmount = 0;

      // Calculate 10% of final amount
      const tenPercentOfFinal = finalAmount * 0.1;

      if (formData.walletBalance >= tenPercentOfFinal) {
        // If wallet balance is more than or equal to 10% of final amount, use 10% of final amount
        walletAmount = tenPercentOfFinal;
      } else {
        // If wallet balance is less than 10% of final amount, use entire wallet balance
        walletAmount = formData.walletBalance;
      }

      updateFormData("walletAmount", walletAmount);
      toast.success(`Wallet amount applied: ₹${(Number(walletAmount) || 0).toFixed(2)}`);
    } else {
      updateFormData("walletAmount", 0);
      toast.success("Wallet amount removed");
    }
  };

  const handleWalletRemove = () => {
    updateFormData("useWallet", false);
    updateFormData("walletAmount", 0);
    updateFormData("showWalletInput", false);
    toast.success("Wallet amount removed");
  };

  const calculateFinalAmount = () => {
    const basePrice = formData.totalPrice;
    const planDiscount = formData.discount || 0;
    const couponDiscount = formData.couponDiscount || 0;
    const walletAmount = formData.walletAmount || 0;
    return basePrice - planDiscount - couponDiscount - walletAmount;
  };

  const renderStep = () => {
    console.log('Rendering step:', currentStep, 'Payment plan:', formData.paymentPlan, 'Customize options:', formData.customizeOptions);
    switch (currentStep) {
      case 1: // Plan Selection
        return (
          <Card className="w-full max-w-2xl mx-auto h-[70vh] overflow-y-auto">
            <CardHeader className="text-center">
              <CardTitle className="text-blue-600 text-2xl">
                {itrConfigurations[itrType].name}
              </CardTitle>
              <CardDescription >
                {itrConfigurations[itrType].description}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <RadioGroup
                key={`plan-selection-${formData.paymentPlan}-${currentStep}-${JSON.stringify(formData.customizeOptions)}`}
                value={formData.paymentPlan}
                onValueChange={handlePlanSelect}
                className="grid grid-cols-1 gap-4"
              >


                  {Array.isArray(planData) && planData?.map((plan) => (
                      <div
                          key={plan.planId}
                          className="flex items-center space-x-4 p-4 border rounded-lg hover:bg-gray-50"
                      >
                          <RadioGroupItem value={plan.planId} id={plan.planId} />
                          <Label
                              htmlFor={plan.planId}
                              className="cursor-pointer flex-1 flex items-center relative"
                          >
                              <div className="w-full">
                                  <div className="font-semibold flex items-center gap-2 relative">
                                      {plan.planType} Plan
                                      {plan.planType === "Premium" && (
                                          <TooltipProvider>
                                              <Tooltip>
                                                  <TooltipTrigger asChild>
                  <span className="right-0 top-5 absolute text-gray-500 cursor-pointer">
                    <Info className="w-4 h-4" />
                  </span>
                                                  </TooltipTrigger>
                                                  <TooltipContent className="max-w-xs p-3">
                                                      <div className="text-black font-bold mb-1">Premium Service</div>
                                                      <ul className="list-disc pl-5 text-xs text-white space-y-1">
                                                          <li><span className="font-semibold">CA Assisted Tax Filing Services</span></li>
                                                          <li>24-Business Hrs Tax Return Filing Guarantee*</li>
                                                          <li>Consultancy Charges @Rs. 199, Full waive off consultancy fees if you file with us.</li>
                                                          <li><span className="font-semibold">Free Assistance with Income Tax notices and related litigation and reply to department**</span></li>
                                                          <li><span className="font-semibold">Post-filing support for up to 3 years</span></li>
                                                          <li>No Extra Charges for refund Processing</li>
                                                          <li>Satisfaction Guarantee, otherwise full refund of fee within 30 days</li>
                                                      </ul>
                                                  </TooltipContent>
                                              </Tooltip>
                                          </TooltipProvider>
                                      )}
                                  </div>

                                  {/* Plan name with padding so it never overlaps the info button */}
                                  <p className="text-[#0284C7] mt-1 break-words pr-6">
                                      {plan?.planName?.replace(/_/g, " + ")}
                                  </p>

                                  <div className="text-sm text-gray-600">
                                      <PriceWithDiscount
                                          originalPrice={plan.price}
                                          discountPercent={plan.discount || 0}
                                      />
                                  </div>

                                  <div className="text-sm text-gray-600">
                                      Discount {plan.discount}%
                                  </div>
                              </div>
                          </Label>
                      </div>
                  ))}

                <div className="flex items-center space-x-4 p-4 border rounded-lg hover:bg-gray-50">
                  <RadioGroupItem value="customize" id="customize" />
                  <Label htmlFor="customize" className="cursor-pointer flex-1">
                    <div>
                      <div className="font-semibold">Customized Plan</div>
                      <div className="text-sm text-gray-600">
                        {/* Base price: ₹{itrConfigurations[itrType].plans.customize.basePrice} */}
                      </div>
                      <div className="text-xs text-gray-500 mt-1">
                        Select specific services you need
                      </div>
                    </div>
                  </Label>
                </div>
              </RadioGroup>

              <div className="flex justify-between mt-6">
                <Button variant="outline" disabled>
                  <ChevronLeft className="mr-2 h-4 w-4" /> Back
                </Button>
                <Button
                  onClick={handleNext}
                  disabled={!formData.paymentPlan}
                  className="bg-blue-600 hover:bg-blue-700"
                >
                  Next <ChevronRight className="ml-2 h-4 w-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        )

      case 2: // Customize Plan (if selected)
        return formData.paymentPlan === "customize" ? (
          <Card className="w-full max-w-2xl mx-auto  h-[70vh] overflow-auto ">
            <CardHeader className="text-center">
              <CardTitle className="text-blue-600 text-2xl">Customize Your Plan</CardTitle>
              <CardDescription>Select the services you need</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4 ">

                {itrPlans[itrType]?.customize?.map((option, index) => (
                  <Label
                    key={`${option}-${formData.customizeOptions.length}-${currentStep}`}
                    htmlFor={`customize-${index}`}
                    className="flex items-center space-x-2 p-3 border rounded-lg cursor-pointer hover:bg-gray-50"
                  >
                    <Checkbox
                      id={`customize-${index}`}

                      // Calculate total price based on selected options
                      checked={formData.customizeOptions.includes(option)}
                      onCheckedChange={(checked) => {
                        let newOptions;
                        if (checked) {
                          newOptions = [...formData.customizeOptions, option];
                        } else {
                          newOptions = formData.customizeOptions.filter((o) => o !== option);
                        }
                        updateFormData("customizeOptions", newOptions);
                        const totalPrice = calculateCustomizePrice(newOptions);
                        updateFormData("totalPrice", totalPrice);
                        updateFormData("discount", 0); // Reset discount for customize plan
                        updateFormData("planId", null); // Reset planId for customize plan
                      }}
                    />

                    <span className="flex-1">{option}</span>
                  </Label>
                ))}

              </div>

              <div className="mt-[50px] p-4 rounded-lg">
                <div className="flex justify-between items-center">
                  <span className="font-semibold">Total Price:</span>
                  <span className="text-xl font-bold text-green-600">₹{(Number(formData.totalPrice) || 0).toFixed(2)}</span>
                </div>
                <div className="text-sm text-gray-600 mt-1">
                  {/* Selected options: {formData.customizeOptions.join(', ')} */}
                </div>
              </div>

              <div className="flex justify-between mt-6">
                <Button variant="outline" onClick={handleBack}>
                  <ChevronLeft className="mr-2 h-4 w-4" /> Back
                </Button>
                <Button disabled={formData.customizeOptions?.length == 0} onClick={() => handleNext(16)} className="bg-blue-600 hover:bg-blue-700">
                  Proceed to Payment <ChevronRight className="ml-2 h-4 w-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ) : (
          handleNext() || null
        )



      case 3: // Order Summary
        return (
          <Card className="w-full max-w-2xl mx-auto h-[70vh] overflow-auto">
            <CardHeader className="text-center">
              <CardTitle className="text-blue-600 text-2xl">Order Summary</CardTitle>
              <CardDescription>
                {/* Review your {itrConfigurations[itrType].name} filing details */}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">


                {/* <div className="bg-gray-50 p-4 rounded-lg">
                  <h3 className="font-semibold mb-3">Contact Information</h3>
                  <div className="space-y-2">
                    <p>
                      <strong>Name:</strong> {userData?.fullName}
                    </p>
                    <p>
                      <strong>Email:</strong> {userData?.email}
                    </p>
                    <p>
                      <strong>Phone:</strong> {userData?.mobileNumber}
                    </p>
                    {formData.enquiryData.message && (
                      <p>
                        <strong>Notes:</strong> {formData.enquiryData.message}
                      </p>
                    )}
                  </div>
                </div> */}

                {/* Coupon Code Section */}
                <div className="bg-gray-50 p-4 rounded-lg">
                  <h3 className="font-semibold mb-3">Apply Coupon Code</h3>
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="apply-coupon"
                      checked={formData.showCouponInput}
                      onCheckedChange={(checked) => {
                        updateFormData("showCouponInput", checked);
                        if (!checked) {
                          handleCouponRemove();
                        }
                      }}
                    />
                    <Label htmlFor="apply-coupon" className="text-sm">I have a coupon code</Label>
                  </div>



                  {formData.showCouponInput && (
                    <div className="mt-3 space-y-3">
                      <div className="flex space-x-2">
                        <Input
                          placeholder="Enter coupon code"
                          value={formData.couponCode}
                          onChange={(e) => updateFormData("couponCode", e.target.value)}
                          className="flex-1"
                        />
                        <Button
                          onClick={handleCouponApply}
                          disabled={!formData.couponCode.trim()}
                          size="sm"
                          className="bg-blue-600 hover:bg-blue-700"
                        >
                          Apply
                        </Button>
                      </div>

                      {formData.isCouponApplied && (
                        <div className="bg-green-50 p-3 rounded-lg">
                          <div className="flex items-center justify-between">
                            <div>
                              <p className="text-sm font-medium text-green-800">
                                Coupon Applied: {formData.couponCode}
                              </p>
                              <p className="text-xs text-green-600">
                                {formData.isCouponApplied ?
                                  `${formData.couponDiscount > 0 ? '₹' + (Number(formData.couponDiscount) || 0).toFixed(2) : '0'} discount applied`
                                  : 'Coupon applied successfully'
                                }
                              </p>
                            </div>
                            <Button
                              onClick={handleCouponRemove}
                              variant="outline"
                              size="sm"
                              className="text-red-600 hover:text-red-700"
                            >
                              Remove
                            </Button>
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </div>

                {/* Wallet Section */}
                <div className="bg-gray-50 p-2 rounded-lg">
                  <h3 className="font-semibold mb-3">Use Wallet Balance</h3>
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="use-wallet"
                        checked={formData.useWallet}
                        onCheckedChange={handleWalletToggle}
                        disabled={formData.walletBalance <= 0}
                      />
                      <Label htmlFor="use-wallet" className="text-sm">
                        Use wallet balance (Available: ₹{(Number(formData.walletBalance) || 0).toFixed(2)})
                      </Label>
                    </div>
                  </div>

                  {formData.walletBalance <= 0 && (
                    <p className="text-sm text-gray-500 mb-3">
                      No wallet balance available. Earn rewards by referring friends!
                    </p>
                  )}

                  {formData.useWallet && formData.walletAmount > 0 && (
                    <div className="bg-green-50 p-3 rounded-lg">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm font-medium text-green-800">
                            Wallet Amount Applied
                          </p>
                          <p className="text-xs text-green-600">
                            ₹{(Number(formData.walletAmount) || 0).toFixed(2)} will be deducted from your wallet
                          </p>
                        </div>
                        <Button
                          onClick={handleWalletRemove}
                          variant="outline"
                          size="sm"
                          className="text-red-600 hover:text-red-700"
                        >
                          Remove
                        </Button>
                      </div>
                    </div>
                  )}
                </div>

                <div className="bg-blue-50 p-4 rounded-lg">
                  <h3 className="font-semibold mb-3">Price Breakdown</h3>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span>Base Price:</span>
                      <span>₹{(Number(formData.totalPrice) || 0).toFixed(2)}</span>
                    </div>
                    {formData.discount > 0 && (
                      <div className="flex justify-between text-green-600">
                        <span>Plan Discount:</span>
                        <span>-₹{(Number(formData.discount) || 0).toFixed(2)}</span>
                      </div>
                    )}
                    {formData.couponDiscount > 0 && (
                      <div className="flex justify-between text-green-600">
                        <span>Coupon Discount:</span>
                        <span>-₹{(Number(formData.couponDiscount) || 0).toFixed(2)}</span>
                      </div>
                    )}
                    {formData.walletAmount > 0 && (
                      <div className="flex justify-between text-green-600">
                        <span>Wallet Amount:</span>
                        <span>-₹{(Number(formData.walletAmount) || 0).toFixed(2)}</span>
                      </div>
                    )}
                    <div className="border-t pt-2 flex justify-between items-center">
                      <span className="font-bold text-lg">Final Amount:</span>
                      <span className="text-2xl font-bold text-green-600">₹{(Number(calculateFinalAmount()) || 0).toFixed(2)}</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex justify-between mt-6">
                <Button variant="outline" onClick={handleBack}>
                  <ChevronLeft className="mr-2 h-4 w-4" /> Back
                </Button>
                <Button onClick={handleSubmittoPayment} className="bg-green-600 hover:bg-green-700">
                  Proceed to Payment
                </Button>
              </div>
            </CardContent>
          </Card>
        )

      case 4: // Payment Success
        return (
          <Card className="w-full max-w-2xl mx-auto h-[70vh] overflow-auto">
            <CardHeader className="text-center">
              <CardTitle className="text-green-600 text-2xl">Payment Successful!</CardTitle>
              <CardDescription>
                Your {itrConfigurations[itrType].name} filing process has been initiated
              </CardDescription>
            </CardHeader>
            <CardContent className="text-center">
              <div className="flex justify-center mb-4">
                <CheckCircle className="h-16 w-16 text-green-600" />
              </div>

              <div className="space-y-4">
                <p className="text-lg">
                  Thank you for choosing our {itrConfigurations[itrType].name} filing service!
                </p>

                <div className="bg-green-50 p-4 rounded-lg text-left">
                  <p className="font-semibold">Order Details:</p>
                  <div className="mt-2 space-y-1">
                    {/* <p className="text-sm">
                      <strong>Order ID:</strong> ITR{Date.now().toString().slice(-6)}
                    </p> */}
                    <p className="text-sm">
                      <strong>Service:</strong> {itrConfigurations[itrType]?.name}
                    </p>
                    <p className="text-sm">
                      <strong>Amount Paid:</strong> ₹{(Number(calculateFinalAmount()) || 0).toFixed(2)}
                    </p>
                    <p className="text-sm">
                      {
                        console.log(userData, 'userData')
                      }
                      <strong>Customer:</strong> {userData?.fullName}
                    </p>
                  </div>
                </div>

                <p className="text-sm text-gray-600 mt-4">
                  Our tax expert will contact you shortly to proceed with your filing.
                </p>
              </div>

              <Button onClick={handleNext} className="mt-6 bg-blue-600 hover:bg-blue-700">
                Upload Documents <ChevronRight className="ml-2 h-4 w-4" />
              </Button>
            </CardContent>
          </Card>
        )

      case 5: // Document Upload
        return (
          <Card className="w-full max-w-2xl mx-auto h-[70vh] overflow-auto">
            <CardHeader className="text-center">
              <CardTitle className="text-blue-600 text-2xl">Upload Documents</CardTitle>
              <CardDescription>
                Please upload the required documents for {formData.itrType?.toUpperCase()}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {/* Required Documents List with Checkboxes */}
                <div className="bg-blue-50 p-4 rounded-lg">

                  <h3 className="font-semibold mb-2">Select Documents to Upload</h3>
                  <ul className="space-y-2">
                    {
                      documents[formData.itrType]?.categories
                        ?.filter(doc => !["Smart Consulatancy", "Other Commitments"].includes(doc))
                        ?.map((doc) => {
                          const nriDocuments = {
                            "NRI Customer": [
                              "Proof of Non-Resident Status:",
                              "• Self-declaration of days stayed in India",
                              "• Passport with visa pages",
                              "• Entry/exit stamp summary",
                              "",
                              "Foreign Income Documentation:",
                              "• Payslips/Employment Contract",
                              "• Foreign tax return/certificate",
                              "• Foreign bank statements",
                              "",
                              "Foreign Assets Disclosure:",
                              "• Schedule FA details",
                              "• Foreign property documentation",
                              "",
                              "DTAA Claim Requirements:",
                              "• Form 67",
                              "• Tax Residency Certificate",
                              "• Foreign Tax Credit certificate"
                            ]
                          };

                          const isNriOption = doc === "NRI Customer";
                          return (
                            <li key={doc} className="flex items-center">
                              <label className="flex items-center space-x-3">
                                <input
                                  type="checkbox"
                                  checked={formData.selectedDocs.includes(doc)}
                                  onChange={() => toggleDocSelection(doc)}
                                  className="h-4 w-4 text-blue-600 rounded focus:ring-blue-500"
                                />
                                <div className="flex items-center gap-2">
                                  <span className="text-sm">{doc}</span>
                                  {isNriOption && (
                                    <TooltipProvider>
                                      <Tooltip>
                                        <TooltipTrigger asChild>
                                          <Info className="h-4 w-4 text-gray-500 hover:text-blue-500" />
                                        </TooltipTrigger>
                                        <TooltipContent className="max-w-[300px] p-4">
                                          <h4 className="font-bold mb-2 text-blue-600">NRI Document Requirements</h4>
                                          <ul className="space-y-1 text-sm gap-2">
                                            {nriDocuments["NRI Customer"].map((item, i) => (
                                              item.startsWith("•") ? (
                                                <li key={i} className="ml-4 text-[10px]">{item}</li>
                                              ) : item ? (
                                                <li key={i} className="font-semibold text-[10px]">{item}</li>
                                              ) : (
                                                <br key={i} />
                                              )
                                            ))}
                                          </ul>
                                          <p className="mt-2 text-xs text-white">
                                            These documents will be required if you select NRI status
                                          </p>
                                        </TooltipContent>
                                      </Tooltip>
                                    </TooltipProvider>
                                  )}
                                  {documents[formData.itrType]?.documents?.[doc]?.length > 0 && (
                                    <TooltipProvider>
                                      <Tooltip>
                                        <TooltipTrigger asChild>
                                          <Info className="h-4 w-4 ml-2 text-gray-500" />
                                        </TooltipTrigger>
                                        <TooltipContent className="max-w-[200px]">
                                          <p className="font-semibold mb-1">Required for {doc}:</p>
                                          <ul className="list-disc pl-4 space-y-1">
                                            {documents[formData.itrType]?.documents[doc].map((item, i) => (
                                              <li key={i}>{item}</li>
                                            ))}
                                          </ul>
                                        </TooltipContent>
                                      </Tooltip>
                                    </TooltipProvider>
                                  )}
                                </div>
                              </label>
                            </li>
                          );
                        })
                    }
                  </ul>
                </div>

                <div className="flex justify-between gap-5">
                  <div className="flex-1">
                    <Input placeholder="Additional File" value={fileName} onChange={(e) => setFileName(e.target.value)}></Input>
                  </div>
                  <div className="">
                    <Button onClick={handleClick}>Add Additional File</Button>
                  </div>
                </div>

                {/* Dynamic Upload Sections for Selected Documents */}
                {formData.selectedDocs.map((doc) => (
                  <div key={doc} className="space-y-2 ">
                    <div className="flex items-center">
                      <h4 className="font-medium">{doc}


                      </h4>
                      {!documents[formData.itrType]?.categories?.includes(doc) && (
                        <button
                          onClick={() => handleDeleteDoc(doc)}
                          className="text-red-500 hover:text-red-700 text-sm ml-2"
                        >
                          <DeleteIcon />
                        </button>
                      )}
                    </div>
                    <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">

                      <Upload className="h-10 w-10 text-gray-400 mx-auto mb-3" />
                      <p className="text-gray-600 mb-2">Upload {doc}</p>


                      <input
                        type="file"
                        id={`file-upload-${doc}`}
                        onChange={(e) => handleFileUpload(doc, e)}
                        className="hidden"
                      />
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => document.getElementById(`file-upload-${doc}`).click()}
                      >
                        Select File
                      </Button>
                      {formData.uploadedDocuments[doc] && (
                        <div className="mt-2 text-sm text-green-600 flex items-center justify-center">
                          <FileText className="h-4 w-4 mr-1" />
                          {formData.uploadedDocuments[doc].name}
                        </div>
                      )}
                    </div>
                  </div>
                ))}

                <div className="">

                </div>

                {/* Uploaded Documents Summary */}
                {Object.keys(formData.uploadedDocuments).length > 0 && (
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h3 className="font-semibold mb-2">Uploaded Documents</h3>
                    <ul className="space-y-1">
                      {Object.entries(formData.uploadedDocuments).map(([docName, file]) => (
                        <li key={docName} className="text-sm flex items-center">
                          <FileText className="h-4 w-4 mr-2" />
                          <span className="font-medium">{docName}:</span> {file.name}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              <div className="flex justify-between mt-6">
                <Button variant="outline" onClick={handleBack} disabled>
                  <ChevronLeft className="mr-2 h-4 w-4" /> Back
                </Button>
                <Button
                  onClick={UploadDocument}
                  // onClick={() => handleNext(22)}
                  className="bg-green-600 hover:bg-green-700"
                  disabled={!areAllDocumentsUploaded()}
                >
                  {
                    loading ? <Loader2 className="h-4 w-4 mr-2 animate-spin" /> : "Complete Process"
                  }
                </Button>
              </div>
            </CardContent>
          </Card>
        )

      case 6: // Final Confirmation
        return (
          <Card className="w-full max-w-2xl mx-auto h-[70vh] overflow-auto">
            {/* <CardHeader className="text-center">
              <CardDescription>
                Your {itrConfigurations[itrType].name} filing is in progress
              </CardDescription>
            </CardHeader> */}
            {/* <CardContent className="text-center">
              <div className="flex justify-center mb-4">
                <CheckCircle className="h-16 w-16 text-green-600" />
              </div>
              
              <div className="space-y-4">
                <p className="text-lg">
                  Thank you for completing the process. Our tax expert will now verify your documents 
                  and prepare your {itrConfigurations[itrType].name} filing.
                </p>
                
                <div className="bg-green-50 p-4 rounded-lg text-left">
                  <p className="font-semibold">Next Steps:</p>
                  <ul className="list-disc list-inside space-y-1 mt-2 text-sm">
                    <li>Document verification (within 24 hours)</li>
                    <li>Tax expert will contact you for any clarifications</li>
                    <li>Draft ITR will be shared for your review</li>
                    <li>Final submission to Income Tax Department</li>
                  </ul>
                </div>
                
                <p className="text-sm text-gray-600 mt-4">
                  You'll receive regular updates on your registered email and phone number.
                </p>
              </div>
              
              <Button
                onClick={resetForm}
                className="mt-6 bg-blue-600 hover:bg-blue-700"
              >
                Start New ITR Filing
              </Button>
            </CardContent> */}
            <ProcessCompleteCard />
          </Card>
        )

      default:
        return null
    }
  }

  return (
    <div className="min-h-screen mt-[50px] bg-gradient-to-br from-blue-50 to-teal-50 pt-6 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center ">
          <h1 className="text-3xl font-bold text-blue-600 ">
            {/* {itrConfigurations[itrType].name} Filing */}
          </h1>

        </div>

        {/* Progress Stepper */}
        <div className="mb-8">
          <div className="flex justify-center">
            <div className="flex items-center">
              {[1, 2, 3, 4, 5, 6].map((step, index) => (
                <React.Fragment key={step}>
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold ${currentStep >= step ? "bg-blue-600 text-white" : "bg-gray-200"
                      }`}
                  >
                    {step}
                  </div>
                  {index < 5 && (
                    <div
                      className={`w-12 h-1 ${currentStep > step ? "bg-blue-600" : "bg-gray-200"}`}
                    ></div>
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>
          <div className="flex justify-center mt-2 text-xs text-gray-600 space-x-1">
            <span className={currentStep >= 1 ? "font-semibold" : ""}>Plan</span>
            <span>•</span>
            <span className={currentStep >= 3 ? "font-semibold" : ""}>Contact</span>
            <span>•</span>
            <span className={currentStep >= 4 ? "font-semibold" : ""}>Review</span>
            <span>•</span>
            <span className={currentStep >= 5 ? "font-semibold" : ""}>Payment</span>
            <span>•</span>
            <span className={currentStep >= 6 ? "font-semibold" : ""}>Documents</span>
            <span>•</span>
            <span className={currentStep >= 7 ? "font-semibold" : ""}>Complete</span>
          </div>
        </div>
        {renderStep()}
      </div>
    </div>
  )
}