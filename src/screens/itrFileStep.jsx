"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Checkbox } from "@/components/ui/checkbox"
import { useRazorpay, RazorpayOrderOptions } from "react-razorpay";

import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { ChevronLeft, ChevronRight, FileText, Users, Calculator, CheckCircle, Upload, CircleAlert, Delete, DeleteIcon, Info } from "lucide-react"
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import { Link, useLocation, useNavigate } from "react-router-dom"
import { ProcessCompleteCard } from "./excelFileupload.jsx"
import { EnquiryFormStep } from "./enquiryFormSteps.jsx"
import { BaseUrl } from "../interceptor/baseUrl.js"
import { toast } from "react-toastify"
import axios from "axios"
import { getStorageValue } from "../interceptor/local.js"
import { useRazorpayPayment } from "../hooks/useRazorpayPayment.js"
import { EnquiryForm } from "./enquiryform.jsx"
export default function ITRWizard() {
  const location = useLocation()
  const navigate = useNavigate()
  const [planData, setItrPlanData] = useState()
  const [userData, setUserData] = useState()
  const [fileName, setFileName] = useState('')
  const [currentStep, setCurrentStep] = useState(1)
  const [stepHistory, setStepHistory] = useState([1]) // Track actual navigation path
  const { type } = location.state || {};

  console.log(planData, 'tneweenwype')

  // Reset form on component mount - moved to after formData declaration
  // Monitor customizeOptions changes - moved to after formData declaration

  useEffect(() => {


    if (type === "itrsteps") {
      setCurrentStep(3); // Or whatever step you want
    } else if (type == "consultancy") {
      setCurrentStep(2); // Or whatever step you want
    }
    else if (type == "otherservices") {
      setCurrentStep(25); // Or whatever step you want
    }
  }, [location.state]);

  useEffect(() => {
    const getPlanByITR = async () => {
      try {
        const accessToken = getStorageValue('accessToken');
        if (!accessToken) {
          toast.error("User not authenticated.");
          return;
        }
        const userId = localStorage.getItem('userId');
        if (!userId) {
          console.log('No user ID found');
          return;
        }

        const response = await axios.get(
          `${BaseUrl}api/v1/users/customer/myProfile/${userId}`,
          {
            headers: {
              Authorization: `Bearer ${accessToken}`
            }
          }
        );
        setUserData(response?.data?.data)

        // Fetch wallet balance
        const walletResponse = await axios.get(
          `${BaseUrl}api/v1/wallet/getMyWalletBalance?userId=${userId}`,
          {
            headers: {
              Authorization: `Bearer ${accessToken}`
            }
          }
        );

        const walletBalance = parseFloat(walletResponse?.data?.data) || 0;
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
  }, []);
  function PriceWithDiscount({ originalPrice, discountPercent }) {
    const price = parseFloat(originalPrice);
    const discount = parseFloat(discountPercent) || 0;
    const discountedPrice = Math.round(price * (1 - discount / 100));

    return (
      <div>
        <span className="line-through text-gray-400 mr-2">₹{price}</span>
        <span className="text-green-600 font-bold text-lg">₹{discountedPrice}</span>
      </div>
    );
  }


  const [formData, setFormData] = useState({
    selectedDocs: [], // Array of selected document names
    serviceType: "",
    customerType: "",
    residencyStatus: "",
    incomeTypes: "",
    isSalaryAmount: "",
    hasRentalIncome: "",
    capitalGains: "",
    isDirector: "",
    hasAgriIncome: "",
    agriAmount: "",
    tdsDeducted: "",
    businessConditions: [],
    itrType: "",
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
      "consultancyType": "",
      "description": "",
      "status": "PENDING",
      "comment": "",
      "amount": 500.00,
      "userId": 101,
      "paymentId": '',
      "consultDate": "",
      "consultTime": "",
      "durationInMinutes": ""
    },
    uploadedDocuments: [],
  })

  // Reset form on component mount
  useEffect(() => {
    // Don't call resetForm here as it might cause issues during initialization
    // Instead, just ensure we start with clean state
    console.log('Component mounted, formData initialized');
  }, []);

  // Monitor customizeOptions changes
  useEffect(() => {
    console.log('Customize options changed:', formData.customizeOptions);
  }, [formData.customizeOptions]);

  const customizeOptionsPrices = {
    "Smart Consulatancy": 199,
    "Smart Consultancy": 199, // for NRI customers
    // "Other Commitments": 101,
    "Income from Salary": 299,
    "Income from Salary ": 299, // in case of typo/spaces
    "Income from House Property": 300,
    "Income from House Property ": 300,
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
    "Buisness Income": 2000,
    "Intraday Trading": 1000,
    "Future and Option Trading": 1000,
    "Furture and Option Trading": 1000,
    "Other Source Income": 200,
    "Agriculture Income": 0,
    "Deduction": 200,
    "Deductions": 200,
    "NRI Customer": 1000, // NRI customer base price
  };

  const calculateCustomizePrice = (options) => {
    const total = options.reduce(
      (total, option) => total + (customizeOptionsPrices[option] || 0),
      0
    );
    console.log('Calculating customize price:', { options, total, prices: options.map(opt => customizeOptionsPrices[opt]) });
    return total;
  };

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

  const resetForm = () => {
    setFormData({
      selectedDocs: [],
      serviceType: "",
      customerType: "",
      residencyStatus: "",
      incomeTypes: "",
      isSalaryAmount: "",
      hasRentalIncome: "",
      capitalGains: "",
      isDirector: "",
      hasAgriIncome: "",
      agriAmount: "",
      tdsDeducted: "",
      businessConditions: [],
      itrType: "",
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
    });
    setCurrentStep(1);
  }


  const itrPlans = {
    itr1: {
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
    itr2: {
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
        "Agriculture Income",
        "Deduction"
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
        "Agriculture Income", "Deduction"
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
    itr1: {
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
    itr2: {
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
        "Future and Option Trading": [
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





  console.log(formData.customizeOptions, 'hii')

  const documents = {
    [formData.itrType]: formData.customizeOptions && formData.customizeOptions.length > 0
      ? (() => {
        const cleanedOptions = formData.customizeOptions.map(opt => opt.trim());

        return {
          categories: cleanedOptions,
          documents: cleanedOptions.reduce((acc, option) => {
            console.log(defaultDocuments, 'hiption');
            const docs =
              defaultDocuments[formData.itrType]?.documents?.[option] ||
              itrPlans[formData.itrType]?.tootlip?.find(t => t.key === option)?.value ||
              [];
            return { ...acc, [option]: docs };
          }, {})
        };
      })()
      : defaultDocuments[formData.itrType] || { categories: [], documents: {} }
  };


  // const defaultDocuments = {
  //   itr1: ["Income from Salary", "Income from House Property", "Capital Gain of 1.25 Lacs", "Other Source Income", " Agriculture Income", "Deductions"],
  //   itr2: ["Director Or Partner", "Unlisted Equity Shares", "Income from Salary", "Salary", "House Property", "Foreign Capital Gain or Foreign Assets", "Indian Capital Gain", "Other Source Income", " Agriculture Income", "Deductions"],
  //   itr3: ["Director or Partner", "Unlisted Equity Shares", " Income from Salary", "House Property", "Foreign Capital Gains / Foreign Assets", "Indian Capital Gains", "Professional Income", "Business Income", " Intraday Trading", "Futures and Option Trading", "Other Source Income", "Agriculture Income", "Deductions (80C to 80U)"],
  //   itr4: ["Salary", " House Property (only one)", " Capital Gains up to ₹1.25 Lakhs", " Presumptive Income (44AD / 44AE / 44ADA)", " 44AD: Business Income", "44AE: Transporters", "44ADA: Professional Income", " Other Source Income", " Agriculture Income", " Deductions (Chapter VI-A)"],
  // };


  // const documents = {
  //   [formData.itrType]: formData.customizeOptions && formData.customizeOptions.length > 0
  //     ? formData.customizeOptions
  //     : defaultDocuments[formData.itrType] || []
  // };



  // const docList =
  //  formData.itrType: formData.customizeOptions && formData.customizeOptions.length > 0
  //     ? formData.customizeOptions
  //     : documents[formData.itrType] || [];
  //     console.log(docList,'docList')






  const handleScrollontop = () => {

    window.scrollTo(0, 0); // Scroll to top on route change
  }
  const handleNext = (nextStep) => {


    setStepHistory((prev) => [...prev, nextStep])
    setCurrentStep(nextStep)
    handleScrollontop()


  }
  const [error, setError] = useState({})

  const handlenextToPaymentForm = () => {
    const errors = validateFields();
    setError(errors);

    if (Object.keys(errors).length > 0) {
      toast.error("Please fill in all required fields.");
      return;
    }


    if (type) {
      // if (!formData?.enquiryData?.message || !formData?.enquiryData?.durationInMinutes) {
      //   return alert('hi')
      // }
      setCurrentStep(15)
    } else {

    }
  }
  console.log(type, 'stepHistory')
  const handleBack = () => {
    // if (type == "itrsteps") {
    //   return navigate('/TaxFileDashboard')

    // }
    if (type == "consultancy") {
      return navigate('/TaxFileDashboard')
    }

    // Reset form data when going back from customize step (step 14)
    if (currentStep === 14) {
      console.log('Going back from customize step, resetting all values');
      resetToStep1();
      clearCustomizeStep();
    }

    if (stepHistory.length > 1) {
      const newHistory = [...stepHistory]

      newHistory.pop() // Remove current step

      const previousStep = newHistory[newHistory.length - 1]
      setStepHistory(newHistory)
      setCurrentStep(previousStep)
    }
    handleScrollontop()
  }

  const updateFormData = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }))
  }

  const updateEnquiryData = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      enquiryData: {
        ...prev.enquiryData,
        [field]: value,
      },
    }))
  }



  const determineITRType = () => {
    const {
      residencyStatus,
      incomeTypes,
      isSalaryAmount,
      hasRentalIncome,
      capitalGains,
      isDirector,
      hasAgriIncome,
      agriAmount,
      tdsDeducted,
      businessConditions,
      customerType,
    } = formData

    if (residencyStatus === "non-resident") {
      if (!incomeTypes) {
        return "itr2"
      }
      if (incomeTypes?.some((income) => ["business", "professional", "intraday", "futures"].includes(income))) {
        return "itr3"
      } else {
        return "itr2"
      }
    }
    if (residencyStatus === "resident") {
      if (customerType === "salary") {
        if (Number.parseInt(isSalaryAmount) <= 5000000) {
          if (hasRentalIncome === "no") {
            return "itr2"
          }
          if (hasRentalIncome === "yes") {
            if (capitalGains === "yes") {
              if (isDirector === "yes") {
                return "itr2"
              }
              if (isDirector === "no") {
                if (hasAgriIncome === "yes" && Number.parseInt(agriAmount) > 5000) {
                  return "itr2"
                }
                if (hasAgriIncome === "no" || Number.parseInt(agriAmount) <= 5000) {
                  if (tdsDeducted === "yes") {
                    return "itr2"
                  }
                  return "itr1"
                }
              }
            }
          }
        } else {
          return "itr2"
        }
      }

      if (["business", "professional"].includes(customerType)) {
        if (businessConditions.length > 0) {
          return "itr3"
        }
        return "itr4"
      }
    }

    return "itr2"
  }
  // Toggle document selection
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

  // Handle file upload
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
    console.log(fileName, 'fwwileName')
    e.preventDefault();
    const trimmedName = fileName.trim();

    if (!trimmedName || formData.selectedDocs.includes(trimmedName)) return;

    setFormData((prev) => ({
      ...prev,
      selectedDocs: [...prev.selectedDocs, trimmedName],
    }));
    setFileName("");
  };

  console.log(formData.itrType, 'formData.itrType')
  useEffect(() => {
    const getPlanByITR = async () => {
      try {

        const accessToken = getStorageValue('accessToken');
        if (!accessToken) {
          toast.error("User not authenticated.");
          return;
        }
        const isConsultancy = type == "consultancy"

        const response =

          await axios.get(
            `${BaseUrl}api/v1/plan-pricing/getPlanListByPlanName?planName=${isConsultancy ? "consultancy" : formData.itrType.toUpperCase()}`,
            {
              headers: {
                Authorization: `Bearer ${accessToken}`
              }
            }
          );
        setItrPlanData(response?.data?.data)

        // If it's consultancy, automatically select the first plan (0th item) and set discount
        if (isConsultancy && response?.data?.data && response.data.data.length > 0) {
          const firstPlan = response.data.data[0]; // 0th item from the list
          const price = parseFloat(firstPlan.price);
          updateFormData("paymentPlan", firstPlan.planId);
          updateFormData("totalPrice", price);
          updateFormData("planId", firstPlan.planId);

          // Calculate discount amount from percentage
          const discountPercentage = parseFloat(firstPlan.discount) || 0;
          const discountAmount = (price * discountPercentage) / 100;
          updateFormData("discount", discountAmount);

          console.log("Auto-selected consultancy plan (0th item):", firstPlan);
          console.log("Set totalPrice:", price);
          console.log("Set discount percentage:", discountPercentage);
          console.log("Calculated discount amount:", discountAmount);
        }

        console.log('User data:', response.data);
        // You can now set this data in state or context
      } catch (error) {
        console.log(error)
        console.error('Login failed:', error.response?.data || error.message);
      }
    };

    getPlanByITR();
  }, [formData.itrType.toUpperCase(), type]);

  const userId = localStorage.getItem('userId')
  const validateFields = () => {
    const data = formData.enquiryData;
    const errors = {};

    if (!data.consultancyType?.trim()) errors.consultancyType = "Please select a consultancy type.";
    if (!data.description?.trim()) errors.description = "Description is required.";
    if (!data.comment?.trim()) errors.comment = "Additional Notes is required.";
    if (!data.consultDate?.trim()) errors.consultDate = "Preferred Date is required.";
    if (!data.consultTime?.trim()) errors.consultTime = "Preferred Time is required.";
    if (!data.durationInMinutes) errors.durationInMinutes = "Expected duration is required.";

    return errors;
  };


  const handleSubmitConsultancy = () => {
    // Set the consultancy amount in formData
    const consultancyAmount = 300;
    updateFormData("totalPrice", consultancyAmount);

    initiatePayment(
      formData,
      async (razorpayResponse) => {
        try {
          const accessToken = getStorageValue('accessToken');
          if (!accessToken) {
            toast.error("User not authenticated.");
            return;
          }

          const now = new Date().toISOString();
          const staticAmount = 300;

          // Step 1: Call purchasePlan API to get paymentId
          const finalAmount = staticAmount; // assuming no discount
          const purchasePayload = {
            userId: Number(userId),
            planId: null, // if planId not relevant, send 0 or -1
            amount: parseFloat(staticAmount),
            finalAmount: parseFloat(finalAmount),
            status: "SUCCESS",
            transactionId: razorpayResponse.razorpay_payment_id,
            // razorpayOrderId: razorpayResponse.razorpay_order_id,
          };

          const paymentRes = await axios.post(
            `${BaseUrl}api/v1/payments/purchasePlan`,
            purchasePayload,
            {
              headers: {
                Authorization: `Bearer ${accessToken}`,
              },
            }
          );

          const paymentId = paymentRes?.data?.data?.paymentId;
          console.log(paymentRes, 'paymentId')
          if (!paymentId) {
            toast.error("Failed to fetch payment ID.");
            return;
          }

          // Step 2: Call create consultancy with paymentId
          const updatedConsultancyData = {
            consultancyType: formData?.enquiryData?.consultancyType,
            description: formData?.enquiryData?.description,
            status: "PENDING_FOR_STAFF_SELECTION",
            comment: formData?.enquiryData?.comment,
            amount: parseFloat(staticAmount),
            userId: Number(userId),
            paymentId, // set here
            consultDate: formData?.enquiryData?.consultDate,
            consultTime: formData?.enquiryData?.consultTime,
            durationInMinutes: Number(formData?.enquiryData?.durationInMinutes),
            // paymentDate: now,
          };

          const consultancyRes = await axios.post(
            `${BaseUrl}api/v1/consultancies/create`,
            updatedConsultancyData,
            {
              headers: {
                Authorization: `Bearer ${accessToken}`,
              },
            }
          );

          if (consultancyRes?.data?.success) {
            toast.success("Consultancy booked successfully!");
            handleNext(24);
          } else {
            toast.error("Consultancy creation failed.");
          }

        } catch (err) {
          console.error("Consultancy creation error:", err);
          toast.error("Payment succeeded, but booking failed.");
        }
      },
      (error) => {
        console.error("Payment failed:", error);
        toast.error("Payment failed. Please try again.");
      }
    );
  };



  const id = localStorage.getItem('userId')
  // Check if all selected docs are uploaded
  const areAllDocumentsUploaded = () => {
    return formData.selectedDocs.every(doc => formData.uploadedDocuments[doc]);
  };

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
    console.log(selectedPlan, 'selectedPlan')

    if (selectedPlan !== "customize") {
      // Find selected plan from backend list (e.g. Standard or Premium)
      const matchedPlan = planData?.find(
        (p) => p.planId === selectedPlan
      )
      console.log(matchedPlan, 'matchedPlan')
      if (matchedPlan) {
        const price = parseFloat(matchedPlan.price);
        updateFormData("totalPrice", price)
        updateFormData("planId", matchedPlan.planId)

        // Calculate discount amount from percentage
        const discountPercentage = parseFloat(matchedPlan.discount) || 0;
        const discountAmount = (price * discountPercentage) / 100;
        updateFormData("discount", discountAmount)
        console.log("Set discount percentage:", discountPercentage)
        console.log("Calculated discount amount:", discountAmount)

      }
    } else {
      // For customize, set totalPrice to 0 by default
      updateFormData("totalPrice", 0)
      updateFormData("discount", 0);
      updateFormData("planId", null);
    }
  }

  console.log(formData, 'formdata')


  const handleaddProcess = async () => {
    try {
      const accessToken = getStorageValue('accessToken');
      console.log(accessToken, 'accessToken')
      if (!accessToken) {
        toast.error("User not authenticated.");
        setLoading(false);
        return;
      }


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
        "customerType": formData?.customerType,
        "filingYear": filingYear,
        "status": "PENDING",
        "incomeTypes": incomeTypes,
        "planType": formData?.paymentPlan,
        "detectedITRForm": formData.itrType?.toUpperCase(),
        "amount": parseFloat(formData?.totalPrice) || 0,
        "comments": "Uploaded required documents",
        "staffId": null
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
      localStorage.setItem('applicationId', res?.data?.appId)


      localStorage.removeItem('selectedYear')
      toast.success("Profile updated successfully!");
    } catch (err) {
      toast.error("Failed to update profile. Please try again.");
      console.error(err);
    } finally {
    }
  };



  // const handleSubmittoPayment = async () => {
  //   const data = formData?.enquiryData;

  //   const price = formData?.totalPrice - formData?.discount
  //   const paymentPayload = {
  //     userId: id,
  //     planId: formData?.planId || null,
  //     couponId: null,
  //     couponDiscountAmount: formData?.paymentPlan == 'customize' ? formData?.discount : null,
  //     referralDiscountAmount: null,
  //     amount: formData?.totalPrice,
  //     finalAmount: price,
  //     status: "SUCCESS",
  //     paymentPlan: "MONTHLY",
  //     transactionId: "TXN123456789"
  //   };

  //   try {

  //     const paymentRes = await axios.post(
  //       `${BaseUrl}api/v1/payments/purchasePlan`,
  //       paymentPayload,
  //     );

  //     const temp = paymentRes.data?.data
  //     console.log(paymentRes, 'paymentRes')
  //     if (paymentRes.data.success) {
  //       toast.success("Payment successful!");
  //       handleaddProcess()
  //       const currentYear = new Date().getFullYear();
  //       const previousYear = currentYear - 1;
  //       const selectedYear = localStorage.getItem('selectedYear')
  //       const filingYear = selectedYear ? selectedYear : `${previousYear}-${currentYear}`;

  //       // Step 2: Create consultancy
  //       const updatedConsultancyData = {
  //         "userId": localStorage.getItem('userId'),
  //         "customerType": "INDIVIDUAL_RESIDENT",
  //         "filingYear": filingYear,
  //         "status": "PENDING",
  //         "incomeTypes": {
  //           "salary": 700000,
  //           "rentalIncome": 150000,
  //           "interestIncome": 50000
  //         },
  //         "planType": "Premium",
  //         "detectedITRForm": "ITR-2",
  //         "amount": 1200.00,
  //         "comments": "Uploaded required documents",
  //         "staffId": 2
  //       }

  //       handleNext(19)


  //       // const consultancyRes = await axios.post(
  //       //   `${BaseUrl}api/v1/consultancies/create`,
  //       //   updatedConsultancyData,
  //       //   {
  //       //     headers: {
  //       //       Authorization: `Bearer ${accessToken}`
  //       //     }
  //       //   }
  //       // );



  //       // if (consultancyRes.data.success) {
  //       //   toast.success("Consultancy booked successfully!");
  //       //   navigate('/success')
  //       // } else {
  //       //   toast.error("Failed to create consultancy.");
  //       // }
  //     } else {
  //       toast.error("Payment failed.");
  //     }
  //   } catch (err) {
  //     console.error("API error:", err);
  //     toast.error(err?.response?.data?.message || "An error occurred during the process.");
  //   }
  // };



  // const createConsultancy = async () => {
  //   const currentYear = new Date().getFullYear();
  //   const filingYear = localStorage.getItem('selectedYear') ||
  //     `${currentYear - 1}-${currentYear}`;

  //   const consultancyData = {
  //     userId,
  //     customerType: "INDIVIDUAL_RESIDENT",
  //     filingYear,
  //     status: "PENDING",
  //     incomeTypes: formData?.incomeTypes || {
  //       salary: 0,
  //       rentalIncome: 0,
  //       interestIncome: 0
  //     },
  //     planType: formData?.planType || "Basic",
  //     detectedITRForm: formData?.itrForm || "ITR-1",
  //     amount: finalAmount,
  //     comments: "Paid via Razorpay"
  //   };

  //   await axios.post(
  //     `${BaseUrl}api/v1/consultancies/create`,
  //     consultancyData
  //   );
  // };

  // const recordFailedPayment = async (error) => {
  //   await axios.post(`${BaseUrl}api/v1/payments/failed`, {
  //     userId,
  //     error: error.description,
  //     amount: finalAmount
  //   });
  // };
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
      if (error.response?.status === 404) {
        return { success: false, message: "Invalid coupon code" };
      }
      return { success: false, message: "Failed to validate coupon code" };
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
          discountAmount = (parseFloat(formData.totalPrice) * result.data.discountValue) / 100;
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
      const walletBalance = parseFloat(formData.walletBalance) || 0;

      if (walletBalance >= tenPercentOfFinal) {
        // If wallet balance is more than or equal to 10% of final amount, use 10% of final amount
        walletAmount = tenPercentOfFinal;
      } else {
        // If wallet balance is less than 10% of final amount, use entire wallet balance
        walletAmount = walletBalance;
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
    const basePrice = parseFloat(formData.totalPrice) || 0;
    const planDiscount = parseFloat(formData.discount) || 0;
    const couponDiscount = parseFloat(formData.couponDiscount) || 0;
    const walletAmount = parseFloat(formData.walletAmount) || 0;
    return basePrice - planDiscount - couponDiscount - walletAmount;
  };

  const { initiatePayment } = useRazorpayPayment({ userData: formData });


  const handleSubmittoPayment = async () => {
    const finalAmount = calculateFinalAmount();
    const accessToken = getStorageValue('accessToken');
    if (!accessToken) {
      toast.error("User not authenticated.");
      return;
    }

    // If wallet is being used, debit the wallet first
    if (formData.useWallet && formData.walletAmount > 0) {
      try {
        const walletDebitPayload = {
          userId: parseInt(userId),
          amount: parseFloat(formData.walletAmount),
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
          // Record payment in backend
          const paymentData = {
            userId,
            planId: formData.planId,
            couponId: formData.isCouponApplied && formData.couponId ? formData.couponId : null,
            couponDiscountAmount: parseFloat(formData?.couponDiscount) || 0,
            amount: parseFloat(formData.totalPrice),
            finalAmount,
            status: "SUCCESS",
            transactionId: razorpayResponse.razorpay_payment_id,
            // razorpayOrderId: razorpayResponse.razorpay_order_id,
          };

          await axios.post(`${BaseUrl}api/v1/payments/purchasePlan`, paymentData, {
            headers: {
              Authorization: `Bearer ${accessToken}`
            }
          });

          // Proceed to next step
          await handleaddProcess();
          handleNext(19);
          toast.success("Payment successful and recorded.");
        } catch (err) {
          console.error("Backend payment recording failed", err);
          toast.error("Payment was successful, but saving failed.");
        }
      },
      (error) => {
        console.error("Payment failed:", error);
        toast.error("Payment failed. Please try again.");
      }
    );
  };





  const UploadDocument = async () => {
    const uploadedDocs = formData.uploadedDocuments; // { adharcard: File, incomecertificate: File, ... }
    const darta = [];
    const payload = new FormData();

    const accessToken = getStorageValue('accessToken');
    if (!accessToken) {
      toast.error("User not authenticated.");
      return;
    }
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
    handleNext(22)
    // payload.append("userId", formData.userId);

    try {
      const response = await axios.post(`${BaseUrl}api/v1/application-files/uploadMultipleApplicationFiles  `, payload, {
        headers: {
          "Content-Type": "multipart/form-data",
          Authorization: `Bearer ${accessToken}`
        }
      });
      console.log("Upload successful", response.data);
    } catch (error) {
      console.error("Upload failed:", error);
    }
  };

  const renderStep = () => {
    switch (currentStep) {

      case 1:
        return (
          <Card className="w-full max-w-2xl mx-auto">
            <CardHeader className="text-center">
              <CardTitle className="text-blue-600 text-2xl">Customer Type</CardTitle>
              <CardDescription>Are you an individual or organization?</CardDescription>
            </CardHeader>
            <CardContent>
              <RadioGroup
                value={formData.customerType}
                onValueChange={(value) => updateFormData("customerType", value)}
                className="grid grid-cols-1 gap-4"
              >
                {/* Individual Option */}
                <label
                  htmlFor="individual"
                  className={`flex items-center space-x-3 p-4 border rounded-lg hover:bg-gray-50 cursor-pointer ${formData.customerType === "individual" ? "border-blue-500 ring-1 ring-blue-300" : ""
                    }`}
                >

                  <RadioGroupItem value="individual" id="individual" className="shrink-0" />
                  <span className="text-sm font-medium">Individual</span>
                </label>

                {/* Other than Individual Option */}
                <label
                  htmlFor="other-than-individual"
                  className={`flex items-center space-x-3 p-4 border rounded-lg hover:bg-gray-50 cursor-pointer ${formData.customerType === "other-than-individual" ? "border-blue-500 ring-1 ring-blue-300" : ""
                    }`}
                >
                  <RadioGroupItem value="other-than-individual" id="other-than-individual" className="shrink-0" />
                  <span className="text-sm font-medium">Other than Individual</span>
                </label>
              </RadioGroup>

              <div className="flex justify-between mt-6">
                <Button variant="outline" onClick={handleBack}>
                  <ChevronLeft className="mr-2 h-4 w-4" /> Back
                </Button>
                <Button
                  onClick={() => {
                    if (formData.customerType === "individual") {
                      handleNext(5);
                    } else {
                      setStepHistory([1])
                      handleNext(4);
                    }
                  }}
                  disabled={!formData.customerType}
                  className="bg-blue-600 hover:bg-blue-700"
                >
                  Next <ChevronRight className="ml-2 h-4 w-4" />
                </Button>
              </div>
            </CardContent>
          </Card>

        )

      case 2:
        return (
          <Card className="w-full max-w-2xl mx-auto h-[400px] overflow-auto">
            <CardHeader className="text-center">
              <CardTitle className="text-blue-600 text-2xl">Consultancy Form</CardTitle>
              <CardDescription>Please fill in your details</CardDescription>
            </CardHeader>
            <EnquiryFormStep error={error} handlenextToPaymentForm={handlenextToPaymentForm} handleBack={handleBack} handleNext={handleNext} updateEnquiryData={updateEnquiryData} formData={formData} />
          </Card>
        )

      case 3:

        return (
          <Card className="w-full max-w-2xl mx-auto">
            <CardHeader className="text-center">
              <CardTitle className="text-blue-600 text-2xl">Customer Type</CardTitle>
              <CardDescription>Are you an individual or organization?</CardDescription>
            </CardHeader>
            <CardContent>
              <RadioGroup
                value={formData.customerType}
                onValueChange={(value) => updateFormData("customerType", value)}
                className="grid grid-cols-1 gap-4"
              >
                {/* Individual Option */}
                <label
                  htmlFor="individual"
                  className={`flex items-center space-x-3 p-4 border rounded-lg hover:bg-gray-50 cursor-pointer ${formData.customerType === "individual" ? "border-blue-500 ring-1 ring-blue-300" : ""
                    }`}
                >

                  <RadioGroupItem value="individual" id="individual" className="shrink-0" />
                  <span className="text-sm font-medium">Individual</span>
                </label>

                {/* Other than Individual Option */}
                <label
                  htmlFor="other-than-individual"
                  className={`flex items-center space-x-3 p-4 border rounded-lg hover:bg-gray-50 cursor-pointer ${formData.customerType === "other-than-individual" ? "border-blue-500 ring-1 ring-blue-300" : ""
                    }`}
                >
                  <RadioGroupItem value="other-than-individual" id="other-than-individual" className="shrink-0" />
                  <span className="text-sm font-medium">Other than Individual</span>
                </label>
              </RadioGroup>

              <div className="flex justify-between mt-6">
                <Button variant="outline" onClick={handleBack}>
                  <ChevronLeft className="mr-2 h-4 w-4" /> Back
                </Button>
                <Button
                  onClick={() => {
                    if (formData.customerType === "individual") {
                      handleNext(5);
                    } else {
                      setStepHistory([1])
                      handleNext(4);
                    }
                  }}
                  disabled={!formData.customerType}
                  className="bg-blue-600 hover:bg-blue-700"
                >
                  Next <ChevronRight className="ml-2 h-4 w-4" />
                </Button>
              </div>
            </CardContent>
          </Card>

        )

      case 4:
        return (
          <Card className="w-full max-w-2xl mx-auto">
            <CardHeader className="text-center">
              <CardTitle className="text-blue-600 text-2xl">Organization Enquiry</CardTitle>
              <CardDescription>Please provide your organization details</CardDescription>
            </CardHeader>
            <EnquiryFormStep error={error} handlenextToPaymentForm={handlenextToPaymentForm} handleBack={handleBack} handleNext={handleNext} updateEnquiryData={updateEnquiryData} formData={formData} />
          </Card>
        )

      case 5:
        return (
          <Card className="w-full max-w-2xl mx-auto">
            <CardHeader className="text-center">
              <CardTitle className="text-blue-600 text-2xl">Residency Status</CardTitle>
              <CardDescription>Are you a Resident or Non-resident of India?</CardDescription>
            </CardHeader>
            <CardContent>
              <RadioGroup
                value={formData.residencyStatus}
                onValueChange={(value) => updateFormData("residencyStatus", value)}
                className="grid grid-cols-1 gap-4"
              >
                <Label
                  htmlFor="resident"
                  className="flex items-center justify-between gap-2 p-4 border rounded-lg hover:bg-gray-50 cursor-pointer"
                >
                  <div className="flex gap-2">
                    <RadioGroupItem value="resident" id="resident" />
                    <span className="text-sm font-medium">Resident</span>
                  </div>
                  <TooltipProvider>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <Button variant="ghost" size="sm" className="h-6 w-6 p-0 ml-1 text-gray-500">
                          <Info className="h-4 w-4" />
                        </Button>
                      </TooltipTrigger>
                      <TooltipContent className="max-w-[300px]">
                        <ul className="list-disc pl-4 space-y-1">
                          <li><strong>Resident:</strong> Stayed in India for 182+ days in current FY or 60+ days in current FY + 365+ days in last 4 years</li>
                        </ul>
                      </TooltipContent>
                    </Tooltip>
                  </TooltipProvider>

                </Label>



                <Label
                  htmlFor="non-resident"
                  className="flex items-center justify-between gap-2 p-4 border rounded-lg hover:bg-gray-50 cursor-pointer"
                >
                  <div className="flex gap-2">
                    <RadioGroupItem value="non-resident" id="non-resident" />
                    <span className="text-sm font-medium">Non-Resident</span>
                  </div>
                  <TooltipProvider>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <Button variant="ghost" size="sm" className="h-6 w-6 p-0 ml-1 text-gray-500">
                          <Info className="h-4 w-4" />
                        </Button>
                      </TooltipTrigger>
                      <TooltipContent className="max-w-[300px]">
                        <ul className="list-disc pl-4 space-y-1">
                          <li><strong>Non-Resident:</strong> Doesn't meet resident criteria</li>

                        </ul>
                      </TooltipContent>
                    </Tooltip>
                  </TooltipProvider>

                </Label>
              </RadioGroup>

              {/* Help tooltip at the bottom */}


              <div className="flex justify-between mt-6">
                <Button variant="outline" onClick={handleBack}>
                  <ChevronLeft className="mr-2 h-4 w-4" /> Back
                </Button>
                <Button
                  onClick={() =>
                    formData.residencyStatus === "non-resident" ? handleNext(6) : handleNext(7)
                  }
                  disabled={!formData.residencyStatus}
                  className="bg-blue-600 hover:bg-blue-700"
                >
                  Next <ChevronRight className="ml-2 h-4 w-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        )
      case 6:
        return (
          <Card className="w-full max-w-2xl mx-auto">
            <CardHeader className="text-center">
              <CardTitle className="text-blue-600 text-2xl">Income Sources (Non-Resident)</CardTitle>
              <CardDescription>Do you have any of the following income sources?</CardDescription>
            </CardHeader>


            <CardContent>
              <div className="space-y-4">
                {[
                  { id: "business", label: "Business Income" },
                  { id: "professional", label: "Professional Income" },
                  { id: "intraday", label: "Intraday Income" },
                  { id: "futures", label: "Future and Option Income" },
                ].map((income) => (
                  <Label
                    key={income.id}
                    htmlFor={income.id}
                    className="flex items-center space-x-3 p-3 border rounded-lg hover:bg-gray-50 cursor-pointer"
                  >
                    <Checkbox
                      id={income.id}
                      checked={formData.incomeTypes.includes(income.id)}
                      onCheckedChange={(checked) => {
                        if (checked) {
                          updateFormData("incomeTypes", [...formData.incomeTypes, income.id]);
                        } else {
                          updateFormData(
                            "incomeTypes",
                            formData.incomeTypes.filter((type) => type !== income.id)
                          );
                        }
                      }}
                    />
                    <span className="text-sm font-medium">{income.label}</span>
                  </Label>
                ))}
              </div>

              <div className="flex justify-between mt-6">
                <Button variant="outline" onClick={handleBack}>
                  <ChevronLeft className="mr-2 h-4 w-4" /> Back
                </Button>
                <Button
                  onClick={() => {
                    const itrType = determineITRType();
                    updateFormData("itrType", itrType);
                    handleNext(8);
                  }}
                  className="bg-blue-600 hover:bg-blue-700"
                >
                  Next <ChevronRight className="ml-2 h-4 w-4" />
                </Button>
              </div>
            </CardContent>
          </Card>

        )
      case 7:
        return (
          <Card className="w-full max-w-2xl mx-auto">
            <CardHeader className="text-center">
              <CardTitle className="text-blue-600 text-2xl">Income Type (Resident)</CardTitle>
              <CardDescription>What is your primary source of income?</CardDescription>
            </CardHeader>

            <CardContent>
              <RadioGroup
                value={formData.incomeTypes}
                onValueChange={(value) => updateFormData("incomeTypes", value)}
                className="grid grid-cols-1 gap-4"
              >
                <Label
                  htmlFor="salary"
                  className="flex items-center justify-between  space-x-3 p-4 border rounded-lg hover:bg-gray-50 cursor-pointer"
                >
                  <div className="flex gap-5">
                    <RadioGroupItem value="salary" id="salary" />
                    <span className="text-sm font-medium just">Salaried</span>
                  </div>
                  <TooltipProvider>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <Button variant="ghost" size="sm" className="h-6 w-6 p-0 ml-1 text-gray-500">
                          <Info className="h-4 w-4" />
                        </Button>
                      </TooltipTrigger>
                      <TooltipContent className="max-w-[300px]">
                        <p>
                          Fixed income received by an individual from an employer (as per a job contract). Includes salary, allowances, bonuses, and perks.
                        </p>
                      </TooltipContent>
                    </Tooltip>
                  </TooltipProvider>
                </Label>

                <Label
                  htmlFor="business"
                  className="flex items-center justify-between space-x-3 p-4 border rounded-lg hover:bg-gray-50 cursor-pointer"
                >
                  <div className="flex gap-5">
                    <RadioGroupItem value="business" id="business" />
                    <span className="text-sm font-medium">Business Income or Professional Income</span>
                  </div>
                  <TooltipProvider>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <Button variant="ghost" size="sm" className="h-6 w-6 p-0 ml-1 text-gray-500">
                          <Info className="h-4 w-4" />
                        </Button>
                      </TooltipTrigger>
                      <TooltipContent className="max-w-[300px]">
                        <p>
                          Income earned through self-employment, freelancing, business operations, or professional services
                        </p>
                      </TooltipContent>
                    </Tooltip>
                  </TooltipProvider>
                </Label>
              </RadioGroup>

              <div className="flex justify-between mt-6">
                <Button variant="outline" onClick={handleBack}>
                  <ChevronLeft className="mr-2 h-4 w-4" /> Back
                </Button>
                <Button
                  onClick={() => {
                    if (formData.incomeTypes === "salary") {
                      handleNext(8);
                    } else {
                      handleNext(13);
                    }
                  }}
                  disabled={!formData.incomeTypes}
                  className="bg-blue-600 hover:bg-blue-700"
                >
                  Next <ChevronRight className="ml-2 h-4 w-4" />
                </Button>
              </div>
            </CardContent>
          </Card>

        )

      case 8:
        if (formData.incomeTypes === "salary") {
          return (
            <Card className="w-full max-w-2xl mx-auto">
              <CardHeader className="text-center">
                <CardTitle className="text-blue-600 text-2xl">Salary Information</CardTitle>
                <CardDescription>Please provide your salary details</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="salary-amount" className="mb-5 flex items-center space-x-2">
                      <span>Total income Less than or equal to 50 Lakhs</span>
                      <TooltipProvider>
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <Button variant="outline" size="sm" className="p-1">
                              <CircleAlert className="h-5 w-5" />
                            </Button>
                          </TooltipTrigger>
                          <TooltipContent>
                            <p>
                              Total income = Gross Total Income - Deductions claimed under Chapter VI-A (like Section 80C, 80D, etc.)
                            </p>
                          </TooltipContent>
                        </Tooltip>
                      </TooltipProvider>
                    </Label>

                    <RadioGroup
                      value={formData.isSalaryAmount}
                      onValueChange={(value) => updateFormData("isSalaryAmount", value)}
                    >
                      <Label
                        htmlFor="salary-yes"
                        className="flex items-center space-x-2 p-4 border rounded-lg hover:bg-gray-50 cursor-pointer"
                      >
                        <RadioGroupItem value="yes" id="salary-yes" />
                        <span>Yes</span>
                      </Label>

                      <Label
                        htmlFor="salary-no"
                        className="flex items-center space-x-2 p-4 border rounded-lg hover:bg-gray-50 cursor-pointer"
                      >
                        <RadioGroupItem value="no" id="salary-no" />
                        <span>No</span>
                      </Label>
                    </RadioGroup>
                  </div>
                </div>

                <div className="flex justify-between mt-6">
                  <Button variant="outline" onClick={handleBack}>
                    <ChevronLeft className="mr-2 h-4 w-4" /> Back
                  </Button>
                  <Button
                    onClick={() => {
                      if (formData.isSalaryAmount === "no") {
                        updateFormData("itrType", "itr2");
                        handleNext(11)
                        setCurrentStep(11);
                      } else {
                        handleNext(9)

                        setCurrentStep(9);
                      }
                    }}
                    disabled={!formData.isSalaryAmount}
                    className="bg-blue-600 hover:bg-blue-700"
                  >
                    Next <ChevronRight className="ml-2 h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>

          )
        } else {
          return (
            <Card className="w-full max-w-2xl mx-auto">
              <CardHeader className="text-center">
                <CardTitle className="text-green-600 text-2xl">ITR Eligibility Found!</CardTitle>
                <CardDescription>Based on your income sources, you are eligible for {formData.itrType.toUpperCase()} </CardDescription>
              </CardHeader>
              <CardContent className="text-center">
                <div className="flex justify-center mb-4">
                  <CheckCircle className="h-16 w-16 text-green-600" />
                </div>
                <p className="text-lg mb-6">
                  We found that you are eligible for <strong> {formData.itrType.toUpperCase()} </strong> filing.
                </p>
                <div className="flex justify-between">
                  <Button variant="outline" onClick={handleBack}>
                    <ChevronLeft className="mr-2 h-4 w-4" /> Back
                  </Button>
                  {
                    console.log(formData.itrType, 'formData.itrType')
                  }
                  <Button
                    onClick={() => {
                      updateFormData("itrType", formData.itrType)
                      handleNext(11)
                    }}
                    className="bg-green-600 hover:bg-green-700"
                  >
                    Continue to Payment <ChevronRight className="ml-2 h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          )
        }

      case 9:
        return (
          <Card className="w-full max-w-2xl mx-auto">
            <CardHeader className="text-center">
              <CardTitle className="text-blue-600 text-2xl">Rental Income</CardTitle>
              <CardDescription>Do you have any rental income?
              </CardDescription>
            </CardHeader>
            <CardContent>
              <RadioGroup
                value={formData.hasRentalIncome}
                onValueChange={(value) => updateFormData("hasRentalIncome", value)}
                className="grid grid-cols-1 gap-4"
              >
                <Label
                  htmlFor="singlehouse"
                  className="flex items-center space-x-2 p-4 border rounded-lg hover:bg-gray-50 cursor-pointer"
                >
                  <RadioGroupItem value="singlehouse" id="singlehouse" />
                  <span>From a single house</span>
                </Label>

                <Label
                  htmlFor="multiplehouse"
                  className="flex items-center space-x-2 p-4 border rounded-lg hover:bg-gray-50 cursor-pointer"
                >
                  <RadioGroupItem value="multiplehouse" id="multiplehouse" />
                  <span>From   multiple houses</span>
                </Label>

                <Label
                  htmlFor="noincome"
                  className="flex items-center space-x-2 p-4 border rounded-lg hover:bg-gray-50 cursor-pointer"
                >
                  <RadioGroupItem value="noincome" id="noincome" />
                  <span>No Rental income</span>
                </Label>
              </RadioGroup>

              <div className="flex justify-between mt-6">
                <Button variant="outline" onClick={handleBack}>
                  <ChevronLeft className="mr-2 h-4 w-4" /> Back
                </Button>
                <Button
                  onClick={() => {
                    if (formData.hasRentalIncome === "singlehouse") {
                      updateFormData("itrType", "itr1");
                      handleNext(10);
                    } else if (formData.hasRentalIncome === "multiplehouse") {
                      updateFormData("itrType", "itr2");
                      handleNext(11);
                    } else if (formData.hasRentalIncome === "noincome") {
                      updateFormData("itrType", "itr1");
                      handleNext(10);
                    } else {
                      handleNext(10);
                    }
                  }}
                  disabled={!formData.hasRentalIncome}
                  className="bg-blue-600 hover:bg-blue-700"
                >
                  Next <ChevronRight className="ml-2 h-4 w-4" />
                </Button>
              </div>
            </CardContent>
          </Card>

        )

      case 10:
        return (
          <Card className="w-full max-w-2xl mx-auto h-[400px] overflow-scroll">
            <CardHeader className="text-center">
              <CardTitle className="text-blue-600 text-2xl">Capital Gains</CardTitle>
              <CardDescription>
                Do you have  Long term Capital Gain from Shares  and Mutual / Capital Gain from Land, Building and other Capital Assets.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <RadioGroup
                value={formData.capitalGains}
                onValueChange={(value) => updateFormData("capitalGains", value)}
                className="grid grid-cols-1 gap-4"
              >
                <Label
                  htmlFor="profit125"
                  className="flex items-center space-x-2 p-4 border rounded-lg hover:bg-gray-50 cursor-pointer"
                >
                  <RadioGroupItem value="profit125" id="profit125" />
                  <span>Long-term capital gains from shares and mutual funds: ₹1 to ₹1.25 lakh
                  </span>
                </Label>

                <Label
                  htmlFor="loss"
                  className="flex items-center space-x-2 p-4 border rounded-lg hover:bg-gray-50 cursor-pointer"
                >
                  <RadioGroupItem value="loss" id="loss" />
                  <span>Loss </span>
                </Label>
                <TooltipProvider>
                  <Label
                    htmlFor="more125"
                    className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50 cursor-pointer"
                  >
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="more125" id="more125" />
                      <span>Capital gains</span>
                    </div>

                    <Tooltip>
                      <TooltipTrigger asChild>
                        <button
                          type="button"
                          className="text-gray-500 hover:text-gray-700"
                          onClick={(e) => e.preventDefault()} // Prevent radio select on icon click
                        >
                          <Info className="w-4 h-4" />
                        </button>
                      </TooltipTrigger>
                      <TooltipContent className="max-w-xs text-sm">
                        Shares, Mutual Funds, Property and Other Assets
                      </TooltipContent>
                    </Tooltip>
                  </Label>
                </TooltipProvider>
                <Label
                  htmlFor="nocapital"
                  className="flex items-center space-x-2 p-4 border rounded-lg hover:bg-gray-50 cursor-pointer"
                >
                  <RadioGroupItem value="nocapital" id="nocapital" />
                  <span>No capital gains </span>
                </Label>
              </RadioGroup>

              <div className="flex justify-between mt-6">
                <Button variant="outline" onClick={handleBack}>
                  <ChevronLeft className="mr-2 h-4 w-4" /> Back
                </Button>
                <Button
                  onClick={() => {
                    if (formData.capitalGains === "profit125") {
                      updateFormData("itrType", "itr1");
                      handleNext(12);
                    } else if (formData.capitalGains === "loss" || formData.capitalGains === "more125") {
                      updateFormData("itrType", "itr2");
                      handleNext(11);
                    } else if (formData.capitalGains === "nocapital") {
                      updateFormData("itrType", "itr1");
                      handleNext(12);
                    } else {
                      handleNext(12);
                    }
                  }}
                  disabled={!formData.capitalGains}
                  className="bg-blue-600 hover:bg-blue-700"
                >
                  Next <ChevronRight className="ml-2 h-4 w-4" />
                </Button>
              </div>
            </CardContent>
          </Card>

        )

      case 11:
        return (
          <Card className="w-full mx-auto h-[400px] overflow-y-auto">
            <CardHeader className="text-center">
              <CardTitle className="text-blue-600 text-2xl">Payment Plans</CardTitle>
              <CardDescription>
                Choose your preferred payment plan for {formData.itrType?.toUpperCase()}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <RadioGroup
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

                                  {/* Plan name with safe spacing */}
                                  <div className="mt-2 pr-6">
                                      <p className="text-[#0284C7] break-words">
                                          {plan?.planName?.replace(/_/g, " + ")}
                                      </p>
                                  </div>

                                  {/* Price */}
                                  <div className="text-sm text-gray-600">
                                      <PriceWithDiscount
                                          originalPrice={plan.price}
                                          discountPercent={plan.discount || 0}
                                      />
                                  </div>

                                  {/* Discount */}
                                  <div className="text-sm text-gray-600">
                                      Discount {plan.discount}%
                                  </div>
                              </div>
                          </Label>
                      </div>
                  ))}

                <Label
                  htmlFor="customize"
                  className="flex items-center space-x-2 p-4 border rounded-lg hover:bg-gray-50 cursor-pointer"
                >
                  <RadioGroupItem value="customize" id="customize" />
                  <div>
                    <div className="font-semibold">Customized Plan</div>
                    <div className="text-sm text-gray-600">Select specific services</div>
                  </div>
                </Label>
              </RadioGroup>

              <div className="flex justify-between mt-6">
                <Button variant="outline" onClick={handleBack}>
                  <ChevronLeft className="mr-2 h-4 w-4" /> Back
                </Button>
                <Button
                  onClick={() => {
                    handleNext(formData.paymentPlan === "customize" ? 14 : 16);
                  }}
                  disabled={!formData.paymentPlan}
                  className="bg-blue-600 hover:bg-blue-700"
                >
                  Next <ChevronRight className="ml-2 h-4 w-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        )

      case 12:
        return (
          <Card className="w-full max-w-2xl mx-auto">
            <CardHeader className="text-center">
              <CardTitle className="text-blue-600 text-2xl">Director/Unlisted Shares</CardTitle>
              <CardDescription>Are you a Director in a company or do you hold any Unlisted Shares?
              </CardDescription>
            </CardHeader>
            <CardContent>
              <RadioGroup
                value={formData.isDirector}
                onValueChange={(value) => updateFormData("isDirector", value)}
                className="grid grid-cols-1 gap-4"
              >
                <Label
                  htmlFor="director-yes"
                  className="flex items-center space-x-2 p-4 border rounded-lg hover:bg-gray-50 cursor-pointer"
                >
                  <RadioGroupItem value="yes" id="director-yes" />
                  Yes
                </Label>
                <Label
                  htmlFor="director-no"
                  className="flex items-center space-x-2 p-4 border rounded-lg hover:bg-gray-50 cursor-pointer"
                >
                  <RadioGroupItem value="no" id="director-no" />
                  No
                </Label>
              </RadioGroup>

              <div className="flex justify-between mt-6">
                <Button variant="outline" onClick={handleBack}>
                  <ChevronLeft className="mr-2 h-4 w-4" /> Back
                </Button>
                <Button
                  onClick={() => {
                    if (formData.isDirector === "yes") {
                      updateFormData("itrType", "itr2");
                      handleNext(11);
                    } else {
                      handleNext(18); // Agriculture income question
                    }
                  }}
                  disabled={!formData.isDirector}
                  className="bg-blue-600 hover:bg-blue-700"
                >
                  Next <ChevronRight className="ml-2 h-4 w-4" />
                </Button>
              </div>
            </CardContent>
          </Card>

        )

      case 13:
        return (
          <Card className="w-full max-w-2xl mx-auto h-[400px] overflow-y-auto">
            <CardHeader className="text-center">
              <CardTitle className="text-blue-600 text-2xl">Business/Professional Conditions</CardTitle>
              <CardDescription>Do you have any of the following?</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4 ">
                {[
                  "Director in Company",
                  "Unlisted Shares",
                  "Professional Income > 50Lakh",
                  "Business income > 2 crore",
                  "Partner in Firm",
                  "Foreign Assets/Income",
                  "Agriculture Income > ₹5000",
                  "Total Income > ₹50L",
                  "Capital Gains",
                  "Brought Forward Losses",
                  "Deductions u/s 10AA, 80QQB, 80RRB",
                ].map((condition, index) => (
                  <Label
                    key={index}
                    htmlFor={`condition-${index}`}
                    className="flex items-center space-x-2 p-3 border rounded-lg cursor-pointer hover:bg-gray-50"
                  >
                    <Checkbox
                      id={`condition-${index}`}
                      checked={formData.businessConditions.includes(condition)}
                      onCheckedChange={(checked) => {
                        if (checked) {
                          updateFormData("businessConditions", [...formData.businessConditions, condition]);
                        } else {
                          updateFormData(
                            "businessConditions",
                            formData.businessConditions.filter((c) => c !== condition)
                          );
                        }
                      }}
                    />
                    <span className="text-sm">{condition}</span>
                  </Label>
                ))}
              </div>

              <div className="flex justify-between mt-6">
                <Button variant="outline" onClick={handleBack}>
                  <ChevronLeft className="mr-2 h-4 w-4" /> Back
                </Button>
                <Button
                  onClick={() => {
                    const itrType = formData.businessConditions.length > 0 ? "itr3" : "itr4";
                    updateFormData("itrType", itrType);
                    handleNext(11);
                  }}
                  className="bg-blue-600 hover:bg-blue-700"
                >
                  Next <ChevronRight className="ml-2 h-4 w-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        )
      case 14:
        return (
          <Card className="w-full max-w-2xl mx-auto h-[400px] overflow-auto">
            <CardHeader className="text-center">
              <CardTitle className="text-blue-600 text-2xl">Customize Your Plan</CardTitle>
              <CardDescription>Select the services you need</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4 ">
                {
                  formData?.residencyStatus == "non-resident" ? (
                    <>
                      {itrPlans[formData.itrType]?.deductionNonResidency?.map((option, index) => (
                        <Label
                          key={`${option}-${formData.customizeOptions.length}-${currentStep}`}
                          htmlFor={`customize-${index}`}
                          className="flex items-center space-x-2 p-3 border rounded-lg cursor-pointer hover:bg-gray-50"
                        >
                          <Checkbox
                            id={`customize-${index}`}
                            checked={formData.customizeOptions.includes(option)}
                            onCheckedChange={(checked) => {
                              let newOptions;
                              if (checked) {
                                newOptions = [...formData.customizeOptions, option];
                              } else {
                                newOptions = formData.customizeOptions.filter((o) => o !== option);
                              }
                              updateFormData("customizeOptions", newOptions);

                              // Calculate total price based on selected options
                              const totalPrice = calculateCustomizePrice(newOptions);
                              updateFormData("totalPrice", totalPrice);
                              updateFormData("discount", 0); // Reset discount for customize plan
                              updateFormData("planId", null); // Reset planId for customize plan
                            }}
                          />
                          <span className="flex-1">{option}</span>
                        </Label>
                      ))}
                    </>
                  ) : (
                    <>
                      {itrPlans[formData.itrType]?.customize?.map((option, index) => (
                        <Label
                          key={`${option}-${formData.customizeOptions.length}-${currentStep}`}
                          htmlFor={`customize-${index}`}
                          className="flex items-center space-x-2 p-3 border rounded-lg cursor-pointer hover:bg-gray-50"
                        >
                          <Checkbox
                            id={`customize-${index}`}
                            checked={formData.customizeOptions.includes(option)}
                            onCheckedChange={(checked) => {
                              let newOptions;
                              if (checked) {
                                newOptions = [...formData.customizeOptions, option];
                              } else {
                                newOptions = formData.customizeOptions.filter((o) => o !== option);
                              }
                              updateFormData("customizeOptions", newOptions);

                              // Calculate total price based on selected options
                              const totalPrice = calculateCustomizePrice(newOptions);
                              updateFormData("totalPrice", totalPrice);
                              updateFormData("discount", 0); // Reset discount for customize plan
                              updateFormData("planId", null); // Reset planId for customize plan
                            }}
                          />
                          <span className="flex-1">{option}</span>
                        </Label>
                      ))}
                    </>
                  )
                }

              </div>

              <div className="mt-6 p-4 bg-gray-50 rounded-lg">
                <div className="flex justify-between items-center">
                  <span className="font-semibold">Total Price:</span>
                  <span className="text-xl font-bold text-green-600">₹{formData.totalPrice}</span>
                </div>
              </div>

              <div className="flex justify-between mt-6">
                <Button variant="outline" onClick={handleBack}>
                  <ChevronLeft className="mr-2 h-4 w-4" /> Back
                </Button>
                <Button disabled={formData.customizeOptions?.length == 0} onClick={() => setCurrentStep(23)} className="bg-blue-600 hover:bg-blue-700">
                  Proceed to Payment <ChevronRight className="ml-2 h-4 w-4" />
                </Button>
              </div>
            </CardContent>
          </Card>

        )

      case 15:
        return (
          <Card className="w-full max-w-2xl mx-auto">
            <CardHeader className="text-center">
              <CardTitle className="text-green-600 text-2xl">Consultancy Form</CardTitle>
              <CardDescription>Please pay to proceed with your consultation request.</CardDescription>
            </CardHeader>
            <CardContent className="text-center">
              <div className="flex justify-center mb-4">
                <CheckCircle className="h-16 w-16 text-green-600" />
              </div>
              <div className="space-y-2 text-left bg-gray-50 p-4 rounded-lg">
                <div className="space-y-2">
                  <p>
                    <strong>Name:</strong> {userData?.firstName}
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
                {
                  type == "consultancy" && (
                    <>
                      <p>
                        <strong>Total Payment:</strong>{formData?.totalPrice.toFixed(2)}
                      </p>
                    </>
                  )
                }

              </div>

              <Button

                onClick={type == "consultancy" ? handleSubmitConsultancy : handleSubmittoPayment}

                // setStepHistory([1])
                // setCurrentStep(23)
                className="mt-6 bg-green-600 hover:bg-green-700"
              >
                Proceed To Payment
              </Button>
            </CardContent>
          </Card >
        )

      case 16:
        return (
          <Card className="w-full max-w-2xl mx-auto h-[400px] overflow-auto">
            <CardHeader className="text-center">
              <CardTitle className="text-green-600 text-2xl">Payment Summary</CardTitle>
              <CardDescription>Review your order and proceed to payment</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div className="bg-gray-50 p-4 rounded-lg">
                  <h3 className="font-semibold mb-3">Service Details</h3>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span>ITR Type:</span>
                      <span className="font-semibold">{formData.itrType?.toUpperCase()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Plan:</span>
                      <span className="font-semibold capitalize">
                        {formData.paymentPlan === "customize" ? "Customized" : formData.paymentPlan}
                      </span>
                    </div>

                    {formData.paymentPlan === "customize" && formData.customizeOptions.length > 0 && (
                      <div>
                        <div className="font-medium mb-1">Included Services:</div>
                        <ul className="space-y-1 pl-4">
                          {formData.customizeOptions.map((option, i) => (
                            <li key={i} className="text-sm flex justify-between">
                              <span>{option}</span>
                              <span className="font-semibold">(+₹{customizeOptionsPrices[option] || 0})</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                </div>

                <div className="bg-gray-50 p-4 rounded-lg">
                  <h3 className="font-semibold mb-3">Contact Information</h3>
                  <div className="space-y-2">
                    <p>
                      <strong>Name:</strong> {userData?.firstName}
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
                </div>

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
                                  `${formData.couponDiscount > 0 ? '₹' + formData.couponDiscount.toFixed(2) : '0'} discount applied`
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
                <div className="bg-gray-50 p-4 rounded-lg">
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
                            ₹{formData.walletAmount.toFixed(2)} will be deducted from your wallet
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
                        {console.log(`Total Price: ${formData.totalPrice}`)}
                      <span>₹{formData.totalPrice.toFixed(2)}</span>
                    </div>
                    {formData.discount > 0 && (
                      <div className="flex justify-between text-green-600">
                        <span>Plan Discount:</span>
                        <span>-₹{formData.discount.toFixed(2)}</span>
                      </div>
                    )}
                    {formData.couponDiscount > 0 && (
                      <div className="flex justify-between text-green-600">
                        <span>Coupon Discount:</span>
                        <span>-₹{formData.couponDiscount.toFixed(2)}</span>
                      </div>
                    )}
                    {formData.walletAmount > 0 && (
                      <div className="flex justify-between text-green-600">
                        <span>Wallet Amount:</span>
                        <span>-₹{formData.walletAmount.toFixed(2)}</span>
                      </div>
                    )}
                    <div className="border-t pt-2 flex justify-between items-center">
                      <span className="font-bold text-lg">Final Amount:</span>
                      <span className="text-2xl font-bold text-green-600">₹{calculateFinalAmount().toFixed(2)}</span>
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

      case 17:
        return (
          <Card className="w-full max-w-2xl mx-auto">
            <CardHeader className="text-center">
              <CardTitle className="text-green-600 text-2xl">Payment Successful!</CardTitle>
              <CardDescription>Your ITR filing process has been initiated</CardDescription>
            </CardHeader>
            <CardContent className="text-center">
              <div className="flex justify-center mb-4">
                <CheckCircle className="h-16 w-16 text-green-600" />
              </div>
              <div className="space-y-4">
                <p className="text-lg">Thank you for choosing our ITR filing service!</p>
                <div className="bg-green-50 p-4 rounded-lg">
                  <p className="text-sm">
                    <strong>Order ID:</strong> ITR{Date.now()}
                  </p>
                  <p className="text-sm">
                    <strong>Amount Paid:</strong> ₹{formData.totalPrice}
                  </p>
                </div>
              </div>
              {
                console.log(type, 'type')
              }

              <>
                <Button onClick={() => handleNext(19)} className="mt-6 bg-blue-600 hover:bg-blue-700">
                  Upload Documents <ChevronRight className="ml-2 h-4 w-4" />
                </Button>
              </>



            </CardContent>
          </Card>
        )

      case 18:
        return (
          <Card className="w-full max-w-2xl mx-auto">
            <CardHeader className="text-center">
              <CardTitle className="text-blue-600 text-2xl">Agriculture/Exempt  Income</CardTitle>
              <CardDescription>Do you have Agriculture/Exempt  income?</CardDescription>
            </CardHeader>
            <CardContent>
              <RadioGroup
                value={formData.hasAgriIncome}
                onValueChange={(value) => updateFormData("hasAgriIncome", value)}
                className="grid grid-cols-1 gap-4"
              >
                {[
                  { id: "agri-yes", label: "Yes, I have Agriculture/Exempt  income", value: "yes", i: "Agricultural/Exempt income includes earnings from farming activities or other tax-free sources like gifts, tax-free bonds, or certain dividends. These incomes are not taxed but must be reported in your ITR." },
                  { id: "agri-no", label: "No, I don't have Agriculture/Exempt  income", value: "no", i: "Agricultural/Exempt income includes earnings from farming activities or other tax-free sources like gifts, tax-free bonds, or certain dividends. These incomes are not taxed but must be reported in your ITR." },
                ].map(({ id, label, value, i }) => (
                  <Label
                    key={id}
                    htmlFor={id}
                    className="flex items-center  justify-between space-x-2 p-4 border rounded-lg cursor-pointer hover:bg-gray-50"
                  >
                    <div className="flex gap-5">
                      <RadioGroupItem id={id} value={value} />
                      <span>{label}</span>
                    </div>
                    <TooltipProvider>
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <Button variant="ghost" size="sm" className="h-6 w-6 p-0 ml-1 text-gray-500">
                            <Info className="h-4 w-4" />
                          </Button>
                        </TooltipTrigger>
                        <TooltipContent className="max-w-[300px]">
                          <p>
                            {i}
                          </p>
                        </TooltipContent>
                      </Tooltip>
                    </TooltipProvider>
                  </Label>
                ))}
              </RadioGroup>

              <div className="flex justify-between mt-6">
                <Button variant="outline" onClick={handleBack}>
                  <ChevronLeft className="mr-2 h-4 w-4" /> Back
                </Button>
                <Button
                  onClick={() => {
                    if (formData.hasAgriIncome === "yes") {
                      handleNext(20); // Agriculture amount question
                    } else {
                      handleNext(21); // TDS deduction question
                    }
                  }}
                  disabled={!formData.hasAgriIncome}
                  className="bg-blue-600 hover:bg-blue-700"
                >
                  Next <ChevronRight className="ml-2 h-4 w-4" />
                </Button>
              </div>
            </CardContent>
          </Card>

        )

      case 19:
        return (
          <Card className="w-full max-w-2xl mx-auto h-[400px] overflow-y-scroll">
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
                        ?.filter(doc => doc !== "Smart Consulatancy" && doc !== "Other Commitments")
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
                              "• Foreign Tax Credit certificate",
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
                    <Input placeholder="Additional File" onChange={(e) => setFileName(e.target.value)}></Input>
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
                  className="bg-green-600 hover:bg-green-700"
                  disabled={!areAllDocumentsUploaded()}
                >
                  Complete Process
                </Button>
              </div>
            </CardContent>
          </Card>
        )

      case 20:
        return (
          <Card className="w-full max-w-2xl mx-auto">
            <CardHeader className="text-center">
              <CardTitle className="text-blue-600 text-2xl">Agriculture/Exempt  Income Amount</CardTitle>
              <CardDescription>Is your Agriculture/Exempt  income more than ₹5,000?</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <Label htmlFor="agri-amount">Agriculture/Exempt  Income Amount (in Rupees)</Label>
                  <Input
                    id="agri-amount"
                    type="number"
                    min={0}
                    value={formData.agriAmount || ""}
                    onChange={(e) => {
                      const value = e.target.value;
                      // Accept only non-negative numbers, no decimals
                      if (/^\d*$/.test(value)) {
                        updateFormData("agriAmount", value);
                      }
                    }}
                    placeholder="Enter your Agriculture/Exempt  income"
                  />
                </div>
              </div>
              <div className="flex justify-between mt-6">
                <Button variant="outline" onClick={handleBack}>
                  <ChevronLeft className="mr-2 h-4 w-4" /> Back
                </Button>
                <Button
                  onClick={() => {
                    const amount = Number.parseInt(formData.agriAmount, 10);
                    if (amount > 5000) {
                      updateFormData("itrType", "itr2");
                      handleNext(11);
                    } else {
                      handleNext(21); // TDS deduction question
                    }
                  }}
                  disabled={!formData.agriAmount || Number.parseInt(formData.agriAmount, 10) < 0}
                  className="bg-blue-600 hover:bg-blue-700"
                >
                  Next <ChevronRight className="ml-2 h-4 w-4" />
                </Button>
              </div>
            </CardContent>
          </Card>

        )

      case 21:
        return (
          <Card className="w-full max-w-2xl mx-auto">
            <CardHeader className="text-center">
              <CardTitle className="text-blue-600 text-2xl">TDS Deduction</CardTitle>
              <CardDescription>Is your TDS deducted under Section 194N?</CardDescription>
            </CardHeader>
            <CardContent>
              <RadioGroup
                value={formData.tdsDeducted}
                onValueChange={(value) => updateFormData("tdsDeducted", value)}
                className="grid grid-cols-1 gap-4"
              >
                <label
                  htmlFor="tds-yes"
                  className="flex items-center justify-between space-x-2 p-4 border rounded-lg hover:bg-gray-50 cursor-pointer"
                >
                  <div className="flex gap-5">
                    <RadioGroupItem value="yes" id="tds-yes" />
                    <span>Yes, TDS is deducted u/s 194N</span>
                  </div>
                  <TooltipProvider>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <Button variant="ghost" size="sm" className="h-6 w-6 p-0 ml-1 text-gray-500">
                          <Info className="h-4 w-4" />
                        </Button>
                      </TooltipTrigger>
                      <TooltipContent className="max-w-[300px]">
                        <p>
                          TDS u/s 194N is deducted by banks if you withdraw more than ₹20 lakh in cash in a year.
                        </p>
                      </TooltipContent>
                    </Tooltip>
                  </TooltipProvider>
                </label>

                <label
                  htmlFor="tds-no"
                  className="flex items-center justify-between space-x-2 p-4 border rounded-lg hover:bg-gray-50 cursor-pointer"
                >
                  <div className="flex gap-5">
                    <RadioGroupItem value="no" id="tds-no" />
                    <span>No, TDS is not deducted u/s 194N</span>
                  </div>
                  <TooltipProvider>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <Button variant="ghost" size="sm" className="h-6 w-6 p-0 ml-1 text-gray-500">
                          <Info className="h-4 w-4" />
                        </Button>
                      </TooltipTrigger>
                      <TooltipContent className="max-w-[300px]">
                        <p>
                          TDS u/s 194N is deducted by banks if you withdraw more than ₹20 lakh in cash in a year.
                        </p>
                      </TooltipContent>
                    </Tooltip>
                  </TooltipProvider>
                </label>
              </RadioGroup>

              <div className="flex justify-between mt-6">
                <Button variant="outline" onClick={handleBack}>
                  <ChevronLeft className="mr-2 h-4 w-4" /> Back
                </Button>
                <Button
                  onClick={() => {
                    if (formData.tdsDeducted === "yes") {
                      updateFormData("itrType", "itr2");
                    } else {
                      updateFormData("itrType", "itr1");
                    }
                    handleNext(11);
                  }}
                  disabled={!formData.tdsDeducted}
                  className="bg-blue-600 hover:bg-blue-700"
                >
                  Next <ChevronRight className="ml-2 h-4 w-4" />
                </Button>
              </div>
            </CardContent>
          </Card>

        )

      case 22:
        return (
          // <Card className="w-full max-w-2xl mx-auto">
          //   <CardHeader className="text-center">
          //     <CardTitle className="text-green-600 text-2xl">Process Complete!</CardTitle>
          //     <CardDescription>Your ITR filing process has been completed successfully</CardDescription>
          //   </CardHeader>
          //   <CardContent className="text-center">
          //     <div className="flex justify-center mb-4">
          //       <CheckCircle className="h-16 w-16 text-green-600" />
          //     </div>
          //     <div className="space-y-4">
          //       <p className="text-lg">Thank you for using our ITR filing service!</p>
          //       <div className="bg-gray-50 p-4 rounded-lg text-left">
          //         <h3 className="font-semibold mb-2">What happens next:</h3>
          //         <ol className="list-decimal list-inside space-y-1 text-sm">
          //           <li>Our team will review your documents within 24 hours</li>
          //           <li>We will prepare your ITR based on the information provided</li>
          //           <li>You will receive a draft for review and approval</li>
          //           <li>After approval, we will file your ITR with the Income Tax Department</li>
          //           <li>You will receive the acknowledgment and ITR-V</li>
          //         </ol>
          //       </div>
          //       <div className="bg-green-50 p-4 rounded-lg">
          //         <p className="text-sm">
          //           <strong>ITR Type:</strong> {formData.itrType?.toUpperCase()}
          //         </p>
          //         <p className="text-sm">
          //           <strong>Order ID:</strong> ITR{Date.now()}
          //         </p>
          //         <p className="text-sm">
          //           <strong>Amount Paid:</strong> ₹{formData.totalPrice}
          //         </p>
          //       </div>
          //     </div>
          //     <Button
          //       onClick={() => {
          //         setStepHistory([1])
          //         setCurrentStep(1)
          //         setFormData({
          //           serviceType: "",
          //           customerType: "",
          //           residencyStatus: "",
          //           incomeTypes: [],
          //           salaryAmount: "",
          //           hasRentalIncome: "",
          //           capitalGains: "",
          //           isDirector: "",
          //           hasAgriIncome: "",
          //           agriAmount: "",
          //           tdsDeducted: "",
          //           businessConditions: [],
          //           itrType: "",
          //           paymentPlan: "",
          //           customizeOptions: [],
          //           totalPrice: 0,
          //           enquiryData: {
          //             name: "",
          //             email: "",
          //             phone: "",
          //             message: "",
          //           },
          //           uploadedDocuments: [],
          //         })
          //       }}
          //       className="mt-6 bg-blue-600 hover:bg-blue-700"
          //     >
          //       Start New Application
          //     </Button>
          //   </CardContent>
          // </Card>
          <ProcessCompleteCard handleNext={handleNext} formData={formData} setStepHistory={setStepHistory} setCurrentStep={setCurrentStep} setFormData={setFormData} />
        )
      case 23:
        return (
          <Card className="w-full max-w-2xl mx-auto h-[400px] overflow-auto">
            <CardHeader className="text-center">
              <CardTitle className="text-blue-600 text-2xl">Order Summary</CardTitle>
              <CardDescription>
                {/* Review your {itrConfigurations[itrType].name} filing details */}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div className="bg-gray-50 p-4 rounded-lg">
                  <h3 className="font-semibold mb-3">Service Details</h3>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span>ITR Type:</span>
                      <span className="font-semibold">{formData.itrType?.toUpperCase()}</span>
                    </div>

                    <div className="flex justify-between">
                      <span>Plan:</span>
                      <span className="font-semibold capitalize">
                        {formData.paymentPlan === "customize" ? "Customized" : formData.paymentPlan}
                      </span>
                    </div>

                    {formData.paymentPlan === "customize" && formData.customizeOptions.length > 0 && (
                      <div>
                        <div className="font-medium mb-1">Included Services:</div>
                        <ul className="space-y-1 pl-4">
                          {formData.customizeOptions.map((option, i) => (
                            <li key={i} className="text-sm flex justify-between">
                              <span>{option}</span>
                              <span className="font-semibold">(+₹{customizeOptionsPrices[option] || 0})</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                </div>

                <div className="bg-gray-50 p-4 rounded-lg">
                  <h3 className="font-semibold mb-3">Contact Information</h3>
                  <div className="space-y-2">
                    <p>
                      <strong>Name:</strong> {userData?.firstName}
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
                </div>

                {/* Coupon Code Section */}
                <div className="bg-gray-50 p-4 rounded-lg">
                  <h3 className="font-semibold mb-3">Apply Coupon Code</h3>
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="apply-coupon-23"
                      checked={formData.showCouponInput}
                      onCheckedChange={(checked) => {
                        updateFormData("showCouponInput", checked);
                        if (!checked) {
                          handleCouponRemove();
                        }
                      }}
                    />
                    <Label htmlFor="apply-coupon-23" className="text-sm">I have a coupon code</Label>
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
                                {staticCoupons[formData.couponCode.toUpperCase()]?.description}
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
                <div className="bg-gray-50 p-4 rounded-lg">
                  <h3 className="font-semibold mb-3">Use Wallet Balance</h3>
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="use-wallet-23"
                        checked={formData.useWallet}
                        onCheckedChange={handleWalletToggle}
                        disabled={formData.walletBalance <= 0}
                      />
                      <Label htmlFor="use-wallet-23" className="text-sm">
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
                            ₹{formData.walletAmount.toFixed(2)} will be deducted from your wallet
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
                      <span>₹{formData.totalPrice.toFixed(2)}</span>
                    </div>
                    {formData.discount > 0 && (
                      <div className="flex justify-between text-green-600">
                        <span>Plan Discount:</span>
                        <span>-₹{formData.discount.toFixed(2)}</span>
                      </div>
                    )}
                    {formData.couponDiscount > 0 && (
                      <div className="flex justify-between text-green-600">
                        <span>Coupon Discount:</span>
                        <span>-₹{formData.couponDiscount.toFixed(2)}</span>
                      </div>
                    )}
                    {formData.walletAmount > 0 && (
                      <div className="flex justify-between text-green-600">
                        <span>Wallet Amount:</span>
                        <span>-₹{formData.walletAmount.toFixed(2)}</span>
                      </div>
                    )}
                    <div className="border-t pt-2 flex justify-between items-center">
                      <span className="font-bold text-lg">Final Amount:</span>
                      <span className="text-2xl font-bold text-green-600">₹{calculateFinalAmount().toFixed(2)}</span>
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
      case 24:
        return (
          <Card className="w-full max-w-2xl mx-auto">
            <CardHeader className="text-center">
              <CardTitle className="text-green-600 text-2xl">Payment Successful!</CardTitle>
              <CardDescription>Your payment has been successful</CardDescription>
            </CardHeader>
            <CardContent className="text-center">
              <div className="flex justify-center mb-4">
                <CheckCircle className="h-16 w-16 text-green-600" />
              </div>
              <div className="space-y-4">
                <p className="text-lg">Thank you for creating a consultation request.</p>

              </div>
              <Button className="mt-6 bg-blue-600 hover:bg-blue-700">
                <Link to="/">
                  Back to Home
                </Link>

              </Button>




            </CardContent>
          </Card>
        )
      case 25:
        return (
          <Card className="w-full max-w-2xl mx-auto">
            <EnquiryForm />
          </Card>
        )


      default:
        return null
    }
  }


  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-teal-50 py-8 px-4 mt-[60px]">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-blue-600 mb-2">ITR Filing Wizard</h1>
          <p className="text-gray-600">Complete your Income Tax Return filing in simple steps</p>
        </div>

        <div className="mb-8">
          <div className="flex justify-center">
            <div className="flex items-center space-x-2">
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold ${currentStep >= 1 ? "bg-blue-600 text-white" : "bg-gray-200"
                  }`}
              >
                1
              </div>
              <div className={`w-16 h-1 ${currentStep > 1 ? "bg-blue-600" : "bg-gray-200"}`}></div>
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold ${currentStep >= 8 ? "bg-blue-600 text-white" : "bg-gray-200"
                  }`}
              >
                2
              </div>
              <div className={`w-16 h-1 ${currentStep > 11 ? "bg-blue-600" : "bg-gray-200"}`}></div>
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold ${currentStep >= 11 ? "bg-green-600 text-white" : "bg-gray-200"
                  }`}
              >
                3
              </div>
              <div className={`w-16 h-1 ${currentStep > 17 ? "bg-green-600" : "bg-gray-200"}`}></div>
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold ${currentStep >= 19 ? "bg-green-600 text-white" : "bg-gray-200"
                  }`}
              >
                4
              </div>
            </div>
          </div>
          <div className="flex justify-center mt-2">
            <div className="flex space-x-8 text-sm text-gray-600">
              <span>Service</span>
              <span>Details</span>
              <span>Payment</span>
              <span>Documents</span>
            </div>
          </div>
        </div>
        <div className="">
          {renderStep()}
        </div>
      </div>
    </div>
  )
}
