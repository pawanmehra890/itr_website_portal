"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { Clock, CreditCard, FileText, HelpCircle, Info, Users, Briefcase, Wallet, Loader2 } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { Link, NavLink, useNavigate } from "react-router-dom"
import { Element } from "react-scroll"
import { BaseUrl } from "../interceptor/baseUrl.js"
import { getStorageValue } from "../interceptor/local.js"
import axios from "axios"
import { toast } from "react-toastify"

export default function PlansSection() {
  const token = localStorage.getItem('accessToken')
  const [selectedPlan, setSelectedPlan] = useState(null)
  const [applications, setApplications] = useState([])
  const [loadingApplications, setLoadingApplications] = useState(false)
  const [dynamicPlans, setDynamicPlans] = useState([])
  const [loadingPlans, setLoadingPlans] = useState(true)

  const fetchPlanPricing = async () => {
    try {
      setLoadingPlans(true);
      const itrTypesLabel = ['Salary+House Property+Other Source(ITR1)', 'Salary+HouseProperty+Capital Gain+Other Source(ITR2)', 'Salary+HouseProperty+ForeignCapital+OtherSource(ITR2)', 'Salary+HouseProperty+CapitalGain(Indian_Foreign)+OtherSource(ITR2)'];

      const itrTypes = ['Salary_House Property_Other Source(ITR1)', 'Salary_HouseProperty_Capital Gain_Other Source(ITR2)', 'Salary_HouseProperty_ForeignCapital_OtherSource(ITR2)', 'Salary_HouseProperty_CapitalGain(Indian_Foreign)_OtherSource(ITR2)', 'ITR3', 'ITR4'];
      const planPromises = itrTypes.map(async (itrType) => {
        try {
          const response = await axios.get(
            `${BaseUrl}api/v1/plan-pricing/getPlanListByPlanName?planName=${itrType}`
          );
          return {
            itrType: itrType.toLowerCase(),
            data: response?.data?.data || []
          };
        } catch (error) {
          console.error(`Failed to fetch pricing for ${itrType}:`, error);
          return {
            itrType: itrType.toLowerCase(),
            data: []
          };
        }
      });

      const planResults = await Promise.all(planPromises);
      console.log('Plan pricing data:', planResults);
      return planResults;
    } catch (error) {
      console.error('Failed to fetch plan pricing:', error);
      return [];
    } finally {
      setLoadingPlans(false);
    }
  };



  const generateDynamicPlans = (applicationsData, planPricingData) => {
    if (!Array.isArray(applicationsData) || applicationsData.length === 0) {
      // Show plans with default pricing if API data is not available
      return plans
        .map(plan => {
          const pricingData = planPricingData.find(p => p.itrType === plan.id.toLowerCase());
          if (pricingData && pricingData.data.length > 0) {
            const premiumPlan = pricingData.data.find(p => p.planType?.toLowerCase() === 'premium');
            const standardPlan = pricingData.data.find(p => p.planType?.toLowerCase() === 'standard');

            // Calculate final price after discount
            const getFinalPrice = (planData) => {
              if (!planData) return 0;
              const basePrice = planData.price || 0;
              const discountPercentage = planData.discount || 0;
              const discountAmount = (basePrice * discountPercentage) / 100;
              return basePrice - discountAmount;
            };

            return {
              ...plan,
              premiumCharge: getFinalPrice(premiumPlan) || plan.premiumCharge,
              normalCharge: getFinalPrice(standardPlan) || plan.normalCharge,
              planData: pricingData.data
            };
          }
          // If no API data, show plan with default pricing
          return {
            ...plan,
            planData: []
          };
        });
    }

    // Group applications by ITR type and calculate average amounts
    const itrStats = applicationsData.reduce((acc, app) => {
      const itrType = app.detectedITRForm?.toLowerCase() || 'itr1';
      if (!acc[itrType]) {
        acc[itrType] = {
          count: 0,
          totalAmount: 0,
          planTypes: new Set(),
          customerTypes: new Set()
        };
      }
      acc[itrType].count++;
      acc[itrType].totalAmount += app.amount || 0;
      acc[itrType].planTypes.add(app.planType || 'standard');
      acc[itrType].customerTypes.add(app.customerType || 'INDIVIDUAL_RESIDENT');
      return acc;
    }, {});

    // Show all plans with API pricing if available, otherwise use default pricing
    const dynamicPlansData = plans
      .map(plan => {
        const itrType = plan.id;
        const stats = itrStats[itrType];
        const pricingData = planPricingData.find(p => p.itrType === itrType.toLowerCase());

        let premiumCharge = plan.premiumCharge;
        let normalCharge = plan.normalCharge;
        let planData = [];

        // Use API pricing if available
        if (pricingData && pricingData.data.length > 0) {
          const premiumPlan = pricingData.data.find(p => p.planType?.toLowerCase() === 'premium');
          const standardPlan = pricingData.data.find(p => p.planType?.toLowerCase() === 'standard');

          // Calculate final price after discount
          const getFinalPrice = (planData) => {
            if (!planData) return 0;
            const basePrice = planData.price || 0;
            const discountPercentage = planData.discount || 0;
            const discountAmount = (basePrice * discountPercentage) / 100;
            return basePrice - discountAmount;
          };

          premiumCharge = getFinalPrice(premiumPlan) || plan.premiumCharge;
          normalCharge = getFinalPrice(standardPlan) || plan.normalCharge;
          planData = pricingData.data;
        }

        if (stats) {
          return {
            ...plan,
            premiumCharge,
            normalCharge,
            applicationCount: stats.count,
            popularPlanType: Array.from(stats.planTypes)[0] || 'standard',
            customerType: Array.from(stats.customerTypes)[0] || 'INDIVIDUAL_RESIDENT',
            planData
          };
        }

        return {
          ...plan,
          premiumCharge,
          normalCharge,
          planData
        };
      });

    return dynamicPlansData;
  };

  useEffect(() => {
    const loadData = async () => {
      const [planPricingData] = await Promise.all([
        fetchPlanPricing(),
      ]);

      // Generate plans after both APIs are loaded
      const updatedPlans = generateDynamicPlans(applications, planPricingData);
      setDynamicPlans(updatedPlans);
    };

    loadData();
  }, []);

  useEffect(() => {
    if (applications.length > 0) {
      // Re-generate plans when applications data is available
      const loadPlanPricing = async () => {
        const planPricingData = await fetchPlanPricing();
        const updatedPlans = generateDynamicPlans(applications, planPricingData);
        setDynamicPlans(updatedPlans);
      };
      loadPlanPricing();
    }
  }, [applications]);

  // Define the default plans data
  const plans = [
    {
      "newLabel": "ITR 1",
      id: "Salary_House Property_Other Source(ITR1)",
      category: "Salary_House Property_Other Source(ITR1)",
      label: "Salary + House Property + Other Source(ITR1)",
      title: "Home Service & Smart Consultancy",
      premiumCharge: 1099,
      normalCharge: 799,
      icon: <FileText className="h-10 w-10 text-[#0284C7]" />,
      description: "For salaried individuals with income up to ₹50 lakhs",
      details: [
        "Salary",
        "House Property",
        "Capital Gain of 1.25 Lacs",
        "Other Source Income",
        "Agriculture Income",
        "Deduction",
      ],
    },
    {
      "newLabel": "ITR 2",
      id: "Salary_HouseProperty_Capital Gain_Other Source(ITR2)",
      category: "Salary_HouseProperty_Capital Gain_Other Source(ITR2)",
      label: "Salary + House Property + Capital Gain + Other Source(ITR2)",
      title: "Home Service & Smart Consultancy",
      premiumCharge: 3999,
      normalCharge: 2999,
      icon: <Users className="h-10 w-10 text-[#0284C7]" />,
      description: "For individuals with capital gains and house property",
      details: [
        "Salary",
        "House Property",
        "Capital Gains",
        "Other Source Income",
        "Agriculture Income",
        "Deduction",
      ],
    },
    {
      "newLabel": "ITR 2",

      id: "Salary_HouseProperty_ForeignCapital_OtherSource(ITR2)",
      category: "Salary_HouseProperty_ForeignCapital_OtherSource(ITR2)",
      label: "Salary + House Property + Foreign Capital + Other Source(ITR2)",

      title: "Home Service & Smart Consultancy",
      premiumCharge: 4999,
      normalCharge: 3999,
      icon: <Users className="h-10 w-10 text-[#0284C7]" />,
      description: "For individuals with foreign capital and assets",
      details: [
        "Salary",
        "House Property",
        "Foreign Capital Gains",
        "Foreign Assets",
        "Other Source Income",
        "Deduction",
      ],
    },
    {
      "newLabel": "ITR 2",

      id: "Salary_HouseProperty_CapitalGain(Indian_Foreign)_OtherSource(ITR2)",
      category: "Salary_HouseProperty_CapitalGain(Indian_Foreign)_OtherSource(ITR2)",
      label: "Salary + House Property + Capital Gain(Indian Foreign) + Other Source(ITR2)",

      title: "Home Service & Smart Consultancy",
      premiumCharge: 5499,
      normalCharge: 4499,
      icon: <Users className="h-10 w-10 text-[#0284C7]" />,
      description: "For individuals with both Indian and foreign capital gains",
      details: [
        "Salary",
        "House Property",
        "Indian Capital Gains",
        "Foreign Capital Gains",
        "Other Source Income",
        "Deduction",
      ],
    },

    // {
    //   id: "itr3",
    //   category: "ITR 3",
    //   title: "Home Service & Smart Consultancy",
    //   premiumCharge: 5999,
    //   normalCharge: 4999,
    //   icon: <Briefcase className="h-10 w-10 text-[#0284C7]" />,
    //   description: "For individuals with business income",
    //   details: [
    //     "NRI Customer",
    //     "Director or Partner",
    //     "Unlisted equity Shares",
    //     "Salary",
    //     "House Property",
    //     "Foreign Capital Gain or Foreign Assets",
    //     "Indian Capital Gain",
    //     "Professional Income",
    //     "Business Income",
    //     "Intraday Trading",
    //     "Future and Option Trading",
    //     "Other Source Income",
    //     "Agriculture Income",
    //     "Deduction",
    //   ],
    // },
    // {
    //   id: "itr4",
    //   category: "ITR 4",
    //   title: "Home Service & Smart Consultancy",
    //   premiumCharge: 2599,
    //   normalCharge: 1999,
    //   icon: <Wallet className="h-10 w-10 text-[#0284C7]" />,
    //   description: "For presumptive income from business & profession",
    //   details: [
    //     "Salary",
    //     "House Property",
    //     "Capital Gain upto 1.25 Lacs",
    //     "44AD/44AE/44ADA",
    //     "Other Source Income",
    //     "Agriculture Income",
    //     "Deduction",
    //   ],
    // },
  ]

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 },
  }


  const navigate = useNavigate()
  const handlenavigate = (key) => {
    const token = getStorageValue('accessToken')
    if (!token) {
      navigate('/SignIn')
      return
    }
    navigate(`/DirectItr/${key}`)
  }


  return (
    <Element name="planSection">
      <section className="py-16 bg-gradient-to-b from-slate-50 to-white">
        <div className="container px-4 md:px-6 mx-auto">
          <motion.div
            className="flex flex-col items-center justify-center space-y-4 text-center mb-2"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl mb-1">Plans / Pricing</h2>
            <p className="max-w-[700px] text-gray-500 md:text-xl/relaxed mb-1">
              Choose the right plan for your tax filing needs
            </p>
          </motion.div>

          <Tabs defaultValue="all" className="w-full mb-8">
            {/* <div className="flex justify-center mb-6">
            <TabsList className="grid h-auto w-full max-w-md grid-cols-5 bg-slate-50 p-1">
              {tabs.map((item) => (
                <TabsTrigger
                  key={item.value}
                  value={item.value}
                  className="relative rounded-md px-3 py-2 text-sm font-medium transition-all data-[state=active]:text-white text-black data-[state=active]:bg-[#0284C7]"
                >
                  <span className="z-10">{item.label}</span>
                  <span className="absolute inset-0 rounded-md data-[state=active]:bg-blue-100/50 data-[state=active]:border-b-2 data-[state=active]:border-b-[#0284C7] hover:bg-gray-100/50" />
                </TabsTrigger>
              ))}
            </TabsList>
          </div> */}

            <div className="flex justify-center space-x-6 mb-2">
              <div className="flex items-center space-x-2">
                <Clock className="h-5 w-5 text-[#0284C7]" />
                <span className="text-sm font-medium">Premium: 1 Business Day</span>
              </div>
              <div className="flex items-center space-x-2">
                <Clock className="h-5 w-5 text-gray-500" />
                <span className="text-sm font-medium">Standard: 3-5 Business Days</span>
              </div>
            </div>

            <TabsContent value="all">
              {loadingPlans ? (
                <div className="flex justify-center items-center py-12">
                  <div className="flex items-center space-x-2">
                    <Loader2 className="animate-spin h-6 w-6 text-blue-600" />
                    <span className="text-gray-600">Loading dynamic pricing...</span>
                  </div>
                </div>
              ) : (
                <motion.div
                  className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
                  variants={container}
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true, amount: 0.1 }}
                >
                  {dynamicPlans.map((plan) => (
                    <PlanCard key={plan.id} plan={plan} onMoreInfo={() => setSelectedPlan(plan)} variants={item} />
                  ))}
                </motion.div>
              )}
            </TabsContent>

            <TabsContent value="itr1">
              {loadingPlans ? (
                <div className="flex justify-center items-center py-12">
                  <div className="flex items-center space-x-2">
                    <Loader2 className="animate-spin h-6 w-6 text-blue-600" />
                    <span className="text-gray-600">Loading ITR-1 pricing...</span>
                  </div>
                </div>
              ) : (
                <motion.div
                  className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
                  variants={container}
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true, amount: 0.1 }}
                >
                  {
                    console.log(dynamicPlans, 'dynamic')
                  }
                  {dynamicPlans
                    .filter((plan) => plan.id === "itr1")
                    .map((plan) => (
                      <PlanCard key={plan.id} plan={plan} onMoreInfo={() => setSelectedPlan(plan)} variants={item} />
                    ))}
                </motion.div>
              )}
            </TabsContent>

            <TabsContent value="itr2">
              {loadingPlans ? (
                <div className="flex justify-center items-center py-12">
                  <div className="flex items-center space-x-2">
                    <Loader2 className="animate-spin h-6 w-6 text-blue-600" />
                    <span className="text-gray-600">Loading ITR-2 pricing...</span>
                  </div>
                </div>
              ) : (
                <motion.div
                  className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
                  variants={container}
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true, amount: 0.1 }}
                >
                  {dynamicPlans
                    .filter((plan) => plan.id === "itr2")
                    .map((plan) => (
                      <PlanCard key={plan.id} plan={plan} onMoreInfo={() => setSelectedPlan(plan)} variants={item} />
                    ))}
                </motion.div>
              )}
            </TabsContent>

            <TabsContent value="itr3">
              {loadingPlans ? (
                <div className="flex justify-center items-center py-12">
                  <div className="flex items-center space-x-2">
                    <Loader2 className="animate-spin h-6 w-6 text-blue-600" />
                    <span className="text-gray-600">Loading ITR-3 pricing...</span>
                  </div>
                </div>
              ) : (
                <motion.div
                  className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
                  variants={container}
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true, amount: 0.1 }}
                >
                  {dynamicPlans
                    .filter((plan) => plan.id === "itr3")
                    .map((plan) => (
                      <PlanCard key={plan.id} plan={plan} onMoreInfo={() => setSelectedPlan(plan)} variants={item} />
                    ))}
                </motion.div>
              )}
            </TabsContent>
            <TabsContent value="itr4">
              {loadingPlans ? (
                <div className="flex justify-center items-center py-12">
                  <div className="flex items-center space-x-2">
                    <Loader2 className="animate-spin h-6 w-6 text-blue-600" />
                    <span className="text-gray-600">Loading ITR-4 pricing...</span>
                  </div>
                </div>
              ) : (
                <motion.div
                  className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
                  variants={container}
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true, amount: 0.1 }}
                >
                  {dynamicPlans
                    .filter((plan) => plan.id === "itr4")
                    .map((plan) => (
                      <PlanCard key={plan.id} plan={plan} onMoreInfo={() => setSelectedPlan(plan)} variants={item} />
                    ))}
                </motion.div>
              )}
            </TabsContent>
          </Tabs>

          <motion.div
            className="p-6 bg-slate-50 rounded-lg border border-slate-200 max-w-3xl mx-auto mt-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
          >
            <div className="relative p-1 rounded-xl bg-gradient-to-r from-blue-400 via-sky-500 to-cyan-400 group">
              <div className="flex flex-col md:flex-row items-center gap-4 bg-white p-6 rounded-lg">
                <div className="flex-shrink-0">
                  <div className="relative">
                    <HelpCircle className="h-12 w-12 text-[#0284C7] transition-all duration-300 group-hover:scale-110" />
                    <div className="absolute inset-0 rounded-full bg-[#0284C7]/10 scale-0 group-hover:scale-100 transition-transform duration-500"></div>
                  </div>
                </div>
                <div className="flex-1 text-center md:text-left">
                  <h3 className="text-2xl font-bold mb-2 bg-gradient-to-r from-[#0284C7] to-cyan-500 bg-clip-text text-transparent">
                    Customized Plan Available at Rs. 299 onwards for every Tax payer.
                  </h3>

                  <div className="flex flex-col sm:flex-row gap-3 justify-center md:justify-start">
                    <motion.div
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="relative overflow-hidden"
                    >
                      {
                        !token && (
                          <>
                            <Link to='/SignIn'>
                              <Button className="bg-[#0284C7] text-white hover:bg-[#0284C7]/90 relative z-10">

                                Login & Fill Your Details
                              </Button>
                            </Link>

                          </>
                        )

                      }

                    </motion.div>
                    <motion.div
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="relative"
                    >
                      <Link to='/contact'>
                        <Button
                          variant="outline"
                          className="border-[#0284C7]  hover:bg-[#0284C7]/10 relative z-10
            before:absolute before:inset-0 before:border-2 before:border-transparent before:rounded-md
            before:transition-all before:duration-300 hover:before:border-[#0284C7]/50 hover:before:scale-105"
                        >
                          Contact Us
                        </Button>
                      </Link>
                    </motion.div>
                  </div>
                </div>
              </div>
              <div className="absolute inset-0 bg-gradient-to-r from-blue-400 via-sky-500 to-cyan-400 opacity-0 group-hover:opacity-20 rounded-xl -z-10 transition-opacity duration-500"></div>
            </div>
          </motion.div>

          {selectedPlan && (
            <Dialog open={!!selectedPlan} onOpenChange={() => setSelectedPlan(null)}>
              <DialogContent className="sm:max-w-[500px]">
                <DialogHeader>
                  <DialogTitle className="flex items-center gap-2">
                    {selectedPlan.icon}
                    <span className="leading-[28px]">
                      {selectedPlan.label}: {selectedPlan.title}
                    </span>
                  </DialogTitle>
                  <DialogDescription>{selectedPlan.description}</DialogDescription>
                  <div className="flex items-center gap-1 mt-2">
                    {selectedPlan.planData && selectedPlan.planData.length > 0 && (
                      <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
                        Live Pricing Available
                      </Badge>
                    )}
                  </div>
                </DialogHeader>
                <div className="grid gap-4">
                  <div className="grid grid-cols-2 gap-4">
                    {/* Premium Plan */}
                    {selectedPlan.planData && selectedPlan.planData.find(p => p.planType?.toLowerCase() === 'premium') && (
                      <div className="bg-[#0284C7]/10 p-4 rounded-lg text-center">
                        <p className="text-sm font-medium text-gray-500">Premium</p>
                        {(() => {
                          const premiumPlan = selectedPlan.planData.find(p => p.planType?.toLowerCase() === 'premium');
                          const originalPrice = premiumPlan?.price || selectedPlan.premiumCharge;
                          const discount = premiumPlan?.discount || 0;
                          const finalPrice = selectedPlan.premiumCharge;

                          return (
                            <>
                              {discount > 0 ? (
                                <>
                                  <p className="text-lg text-gray-500 line-through">₹{originalPrice}</p>
                                  <p className="text-2xl font-bold text-[#0284C7]">₹{finalPrice}</p>
                                </>
                              ) : (
                                <p className="text-2xl font-bold text-[#0284C7]">₹{finalPrice}</p>
                              )}
                            </>
                          );
                        })()}
                        <p className="text-xs text-gray-500">1 Business Day</p>
                        {selectedPlan.planData.find(p => p.planType?.toLowerCase() === 'premium')?.discount > 0 && (
                          <p className="text-xs text-green-600 font-medium">
                            {selectedPlan.planData.find(p => p.planType?.toLowerCase() === 'premium')?.discount}% off
                          </p>
                        )}
                      </div>
                    )}
                    {/* Standard Plan */}
                    {selectedPlan.planData && selectedPlan.planData.find(p => p.planType?.toLowerCase() === 'standard') && (
                      <div className="bg-gray-100 p-4 rounded-lg text-center">
                        <p className="text-sm font-medium text-gray-500">Standard</p>
                        {(() => {
                          const standardPlan = selectedPlan.planData.find(p => p.planType?.toLowerCase() === 'standard');
                          const originalPrice = standardPlan?.price || selectedPlan.normalCharge;
                          const discount = standardPlan?.discount || 0;
                          const finalPrice = selectedPlan.normalCharge;

                          return (
                            <>
                              {discount > 0 ? (
                                <>
                                  <p className="text-lg text-gray-500 line-through">₹{originalPrice}</p>
                                  <p className="text-2xl font-bold">₹{finalPrice}</p>
                                </>
                              ) : (
                                <p className="text-2xl font-bold">₹{finalPrice}</p>
                              )}
                            </>
                          );
                        })()}
                        <p className="text-xs text-gray-500">3-5 Business Days</p>
                        {selectedPlan.planData.find(p => p.planType?.toLowerCase() === 'standard')?.discount > 0 && (
                          <p className="text-xs text-green-600 font-medium">
                            {selectedPlan.planData.find(p => p.planType?.toLowerCase() === 'standard')?.discount}% off
                          </p>
                        )}
                      </div>
                    )}
                  </div>

                  {/* Show all available plans from API */}
                  {/* {selectedPlan.planData && selectedPlan.planData.length > 0 && (
                    <div className="bg-blue-50 p-4 rounded-lg">
                      <h4 className="text-sm font-semibold mb-2 text-blue-700">All Available Plans:</h4>
                      <div className="grid grid-cols-2 gap-2">
                        {selectedPlan.planData.map((planItem, index) => {
                          // Calculate final price after discount
                          const basePrice = planItem.price || 0;
                          const discountPercentage = planItem.discount || 0;
                          const discountAmount = (basePrice * discountPercentage) / 100;
                          const finalPrice = basePrice - discountAmount;

                          return (
                            <div key={index} className="bg-white p-2 rounded border border-blue-200">
                              <p className="text-xs font-medium text-blue-700 capitalize">{planItem.planType}</p>
                              <p className="text-lg font-bold text-gray-900">₹{finalPrice.toFixed(2)}</p>
                              {discountPercentage > 0 && (
                                <p className="text-xs text-green-600">Save ₹{discountAmount.toFixed(2)} ({discountPercentage}% off)</p>
                              )}
                              {planItem.description && (
                                <p className="text-xs text-gray-600">{planItem.description}</p>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )} */}

                  {selectedPlan.customerType && (
                    <div className="bg-gray-50 p-3 rounded-lg">
                      <h4 className="text-sm font-semibold mb-1">Customer Type:</h4>
                      <p className="text-sm text-gray-700">{selectedPlan.customerType.replace(/_/g, ' ')}</p>
                    </div>
                  )}
                  <div>
                    <h4 className="text-sm font-semibold mb-2">Included Services:</h4>
                    <ul className="text-sm text-gray-600 space-y-1">
                      {selectedPlan.details.map((detail, index) => (
                        <li key={index} className="flex items-start">
                          <span className="mr-2 mt-0.5 text-[#0284C7]">✓</span>
                          {detail}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="mt-4">
                    <h4 className="text-sm font-semibold mb-2">Documents Needed:</h4>
                    <ul className="text-sm text-gray-600 list-disc pl-5 space-y-1">
                      <li>PAN, Aadhaar</li>
                      <li>Form 16 & Salary Slips</li>
                      <li>Interest Certificates (if applicable)</li>
                      <li>Form 26AS & AIS</li>
                      <li>Proof of Deductions (80C, 80D, etc.)</li>
                    </ul>
                  </div>
                  <div className="flex justify-end gap-3 mt-4">
                    <Button variant="outline" onClick={() => setSelectedPlan(null)}>
                      Close
                    </Button>
                    <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                      <Button className="bg-[#0284C7] hover:bg-[#0284C7]/90" onClick={() => handlenavigate(selectedPlan?.id)}>Select Plan</Button>
                    </motion.div>
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          )}
        </div>
      </section>
    </Element>
  )
}

function PlanCard({ plan, onMoreInfo, variants, key }) {

  const navigate = useNavigate()

  const handlenavigate = (key) => {
    const token = getStorageValue('accessToken')
    if (!token) {
      navigate('/SignIn')
      return
    }
    navigate(`/DirectItr/${key}`)
  }
  return (
    <motion.div variants={variants}>
      <Card className="overflow-hidden transition-all duration-300 hover:shadow-lg hover:scale-[1.02] h-full flex flex-col">
        <CardHeader className="">
          <div className="flex items-start gap-2 justify-between max-w-full ">
            <div className="shrink-0">
              {plan.icon}
            </div>
            <div className="shrink">
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Badge
                      variant="outline"
                      className="bg-[#0284C7] text-white text-[10px] px-2 py-1 whitespace-normal break-words leading-tight cursor-help"
                    >
                      {plan.newLabel}
                    </Badge>
                  </TooltipTrigger>
                  <TooltipContent>
                    <p className="max-w-xs">{plan.label}</p>
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
            </div>
          </div>

          <CardDescription className="text-[#0284C7] font-bold text-sm">{plan.label}</CardDescription>

        </CardHeader>
        <CardContent className="flex-1">
          <div className="grid grid-cols-2 gap-4 ">
            {/* Premium Plan */}
            {plan.planData && plan.planData.find(p => p.planType?.toLowerCase() === 'premium') && (
              <div className="bg-[#0284C7]/10 p-3 rounded-lg text-center">
                <p className="text-xs font-medium text-gray-500">Premium</p>
                {(() => {
                  const premiumPlan = plan.planData.find(p => p.planType?.toLowerCase() === 'premium');
                  const originalPrice = premiumPlan?.price || plan.premiumCharge;
                  const discount = premiumPlan?.discount || 0;
                  const finalPrice = plan.premiumCharge;

                  return (
                    <>
                      {discount > 0 ? (
                        <>
                          <p className="text-sm text-gray-500 line-through">₹{originalPrice}</p>
                          <p className="text-xl font-bold text-[#0284C7]">₹{finalPrice}</p>
                        </>
                      ) : (
                        <p className="text-xl font-bold text-[#0284C7]">₹{finalPrice}</p>
                      )}
                    </>
                  );
                })()}
                <p className="text-xs text-gray-500">1 Business Day</p>
                {plan.planData.find(p => p.planType?.toLowerCase() === 'premium')?.discount > 0 && (
                  <p className="text-xs text-green-600 font-medium">
                    {plan.planData.find(p => p.planType?.toLowerCase() === 'premium')?.discount}% off
                  </p>
                )}
              </div>
            )}

            {/* Standard Plan */}
            {plan.planData && plan.planData.find(p => p.planType?.toLowerCase() === 'standard') && (
              <div className="bg-gray-100 p-3 rounded-lg text-center">
                <p className="text-xs font-medium text-gray-500">Standard</p>
                {(() => {
                  const standardPlan = plan.planData.find(p => p.planType?.toLowerCase() === 'standard');
                  const originalPrice = standardPlan?.price || plan.normalCharge;
                  const discount = standardPlan?.discount || 0;
                  const finalPrice = plan.normalCharge;

                  return (
                    <>
                      {discount > 0 ? (
                        <>
                          <p className="text-sm text-gray-500 line-through">₹{originalPrice}</p>
                          <p className="text-xl font-bold">₹{finalPrice}</p>
                        </>
                      ) : (
                        <p className="text-xl font-bold">₹{finalPrice}</p>
                      )}
                    </>
                  );
                })()}
                <p className="text-xs text-gray-500">3-5 Business Days</p>
                {plan.planData.find(p => p.planType?.toLowerCase() === 'standard')?.discount > 0 && (
                  <p className="text-xs text-green-600 font-medium">
                    {plan.planData.find(p => p.planType?.toLowerCase() === 'standard')?.discount}% off
                  </p>
                )}
              </div>
            )}
          </div>

          <div className="mt-4">
            <p className="text-sm text-gray-500">Includes:</p>
            <ul className="text-sm space-y-1 mt-1">
              {plan.details.slice(0, 4).map((detail, index) => (
                <li key={index} className="flex items-start">
                  <span className="mr-1 text-[#0284C7] text-xs">✓</span>
                  <span className="text-gray-700 truncate">{detail}</span>
                </li>
              ))}
              {plan.details.length > 4 && (
                <li className="text-xs text-[#0284C7] cursor-pointer" onClick={onMoreInfo}>+ {plan.details.length - 4} more items</li>
              )}
            </ul>
          </div>
          {plan.customerType && (
            <div className="mt-3 p-2 bg-gray-50 rounded-lg">
              <p className="text-xs text-gray-600">
                <span className="font-medium">Customer Type:</span> {plan.customerType.replace(/_/g, ' ')}
              </p>
            </div>
          )}
        </CardContent>
        <CardFooter className="">
          <div className="flex gap-2 w-full">
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="flex-1">
              <Button variant="outline" size="sm" className="w-full" onClick={onMoreInfo}>
                <Info className="h-4 w-4 mr-1" /> More Info
              </Button>
            </motion.div>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="flex-1">
              <Button size="sm" onClick={() => handlenavigate(plan.id)} className="w-full bg-[#0284C7] hover:bg-[#0284C7]/90">

                <CreditCard className="h-4 w-4 mr-1" /> Select

              </Button>
            </motion.div>
          </div>
        </CardFooter>
      </Card>
    </motion.div>
  )
}
