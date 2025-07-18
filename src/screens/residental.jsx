"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"

export default function Component() {
  const [activeFlow, setActiveFlow] = useState("plan")

  return (
    <div className="min-h-screen bg-gray-50 text-black p-4">
      <div className="max-w-7xl mx-auto">
        <div className="flex gap-4 mb-8 justify-center">
          <Button
            onClick={() => setActiveFlow("plan")}
            className={`${activeFlow === "plan" ? "bg-[#0284C7]" : "bg-gray-600"} hover:bg-[#0284C7]/80`}
          >
            ITR Selector
          </Button>
          <Button
            onClick={() => setActiveFlow("itr")}
            className={`${activeFlow === "itr" ? "bg-[#0F766E]" : "bg-gray-600"} hover:bg-[#0F766E]/80`}
          >
            ITR Decision Flow Chart
          </Button>
        </div>

        {activeFlow === "plan" && <PlanSelectionFlow />}
        {activeFlow === "itr" && <ITRDecisionFlow />}
      </div>
    </div>
  )
}

function InteractiveITRFlow() {
  const [currentStep, setCurrentStep] = useState("start")
  const [answers, setAnswers] = useState({})
  const [recommendedITR, setRecommendedITR] = useState(null)

  const handleAnswer = (question, answer) => {
    const newAnswers = { ...answers, [question]: answer }
    setAnswers(newAnswers)

    // Decision logic based on the flowchart
    if (question === "salaried" && answer === "no") {
      setCurrentStep("businessIncome")
    } else if (question === "salaried" && answer === "yes") {
      setCurrentStep("salaryIncome")
    } else if (question === "salaryIncome" && answer === "no") {
      setRecommendedITR("ITR 2")
      setCurrentStep("result")
    } else if (question === "salaryIncome" && answer === "yes") {
      setCurrentStep("rentalIncome")
    } else if (question === "rentalIncome" && answer === "no") {
      setCurrentStep("capitalGains")
    } else if (question === "rentalIncome" && answer === "yes") {
      setCurrentStep("capitalGains")
    } else if (question === "capitalGains" && answer === "no") {
      setCurrentStep("director")
    } else if (question === "capitalGains" && answer === "yes") {
      setCurrentStep("director")
    } else if (question === "director" && answer === "yes") {
      setRecommendedITR("ITR 2")
      setCurrentStep("result")
    } else if (question === "director" && answer === "no") {
      setCurrentStep("agriculture")
    } else if (question === "agriculture" && answer === "no") {
      setRecommendedITR("ITR 1")
      setCurrentStep("result")
    } else if (question === "agriculture" && answer === "yes") {
      setCurrentStep("agriIncome")
    } else if (question === "agriIncome" && answer === "no") {
      setCurrentStep("tds")
    } else if (question === "agriIncome" && answer === "yes") {
      setRecommendedITR("ITR 2")
      setCurrentStep("result")
    } else if (question === "tds" && answer === "yes") {
      setRecommendedITR("ITR 2")
      setCurrentStep("result")
    } else if (question === "tds" && answer === "no") {
      setRecommendedITR("ITR 1")
      setCurrentStep("result")
    } else if (question === "businessIncome") {
      if (answer === "business") {
        setRecommendedITR("ITR 3")
      } else if (answer === "professional") {
        setRecommendedITR("ITR 4")
      } else {
        setRecommendedITR("ITR 2")
      }
      setCurrentStep("result")
    }
  }

  const resetFlow = () => {
    setCurrentStep("start")
    setAnswers({})
    setRecommendedITR(null)
  }

  const renderQuestion = () => {
    switch (currentStep) {
      case "start":
        return (
          <QuestionCard
            title="Are you Salaried?"
            description="Do you receive salary income from an employer?"
            options={[
              { label: "Yes", value: "yes", color: "bg-[#0F766E]" },
              { label: "No", value: "no", color: "bg-[#0284C7]" },
            ]}
            onAnswer={(answer) => handleAnswer("salaried", answer)}
          />
        )

      case "salaryIncome":
        return (
          <QuestionCard
            title="Salary Income ≤ 50 Lakh?"
            description="Is your annual salary income 50 lakh or less?"
            options={[
              { label: "Yes", value: "yes", color: "bg-[#0F766E]" },
              { label: "No", value: "no", color: "bg-[#0284C7]" },
            ]}
            onAnswer={(answer) => handleAnswer("salaryIncome", answer)}
          />
        )

      case "rentalIncome":
        return (
          <QuestionCard
            title="Rental Income from Single House?"
            description="Do you have rental income from a single house property?"
            options={[
              { label: "Yes", value: "yes", color: "bg-[#0F766E]" },
              { label: "No", value: "no", color: "bg-[#0284C7]" },
            ]}
            onAnswer={(answer) => handleAnswer("rentalIncome", answer)}
          />
        )

      case "capitalGains":
        return (
          <QuestionCard
            title="Long Term Capital Gains?"
            description="Do you have long term capital gains from equity and mutual funds between Rs 1 to 1.25 Lakh?"
            options={[
              { label: "Yes", value: "yes", color: "bg-[#0F766E]" },
              { label: "No", value: "no", color: "bg-[#0284C7]" },
            ]}
            onAnswer={(answer) => handleAnswer("capitalGains", answer)}
          />
        )

      case "director":
        return (
          <QuestionCard
            title="Director or Unlisted Shares?"
            description="Are you a director or do you have some unlisted shares?"
            options={[
              { label: "Yes", value: "yes", color: "bg-[#0F766E]" },
              { label: "No", value: "no", color: "bg-[#0284C7]" },
            ]}
            onAnswer={(answer) => handleAnswer("director", answer)}
          />
        )

      case "agriculture":
        return (
          <QuestionCard
            title="Agriculture Income?"
            description="Do you have agriculture income?"
            options={[
              { label: "Yes", value: "yes", color: "bg-[#0F766E]" },
              { label: "No", value: "no", color: "bg-[#0284C7]" },
            ]}
            onAnswer={(answer) => handleAnswer("agriculture", answer)}
          />
        )

      case "agriIncome":
        return (
          <QuestionCard
            title="Agriculture Income > 5K?"
            description="Is your agriculture income more than 5,000?"
            options={[
              { label: "Yes", value: "yes", color: "bg-[#0F766E]" },
              { label: "No", value: "no", color: "bg-[#0284C7]" },
            ]}
            onAnswer={(answer) => handleAnswer("agriIncome", answer)}
          />
        )

      case "tds":
        return (
          <QuestionCard
            title="TDS Deducted u/s 194N?"
            description="Is your TDS deducted under section 194N?"
            options={[
              { label: "Yes", value: "yes", color: "bg-[#0F766E]" },
              { label: "No", value: "no", color: "bg-[#0284C7]" },
            ]}
            onAnswer={(answer) => handleAnswer("tds", answer)}
          />
        )

      case "businessIncome":
        return (
          <QuestionCard
            title="Type of Income"
            description="What type of income do you have?"
            options={[
              { label: "Business Income", value: "business", color: "bg-[#0F766E]" },
              { label: "Professional Income", value: "professional", color: "bg-[#0284C7]" },
              { label: "Other", value: "other", color: "bg-gray-600" },
            ]}
            onAnswer={(answer) => handleAnswer("businessIncome", answer)}
          />
        )

      case "result":
        return (
          <div className="text-center space-y-6">
            <div className="p-8 bg-gradient-to-r from-[#0284C7]/20 to-[#0F766E]/20 rounded-lg border-2 border-[#0284C7]">
              <h2 className="text-3xl font-bold textblue mb-4">Recommended ITR Form</h2>
              <div className="text-6xl font-bold textgreen mb-4">{recommendedITR}</div>
              <p className="text-gray-600 mb-6">Based on your responses, this is the most suitable ITR form for you.</p>

              <div className="space-y-2 text-left bg-white p-4 rounded-lg">
                <h3 className="font-semibold textblue">Your Responses:</h3>
                {Object.entries(answers).map(([key, value]) => (
                  <div key={key} className="text-sm">
                    <span className="font-medium">{formatQuestionKey(key)}:</span>
                    <span className="ml-2 textgreen">{value}</span>
                  </div>
                ))}
              </div>
            </div>

            <Button onClick={resetFlow} className="bg-[#0284C7] hover:bg-[#0284C7]/80 text-white px-8 py-3">
              Start Over
            </Button>
          </div>
        )

      default:
        return null
    }
  }

  const formatQuestionKey = (key) => {
    const keyMap = {
      salaried: "Salaried",
      salaryIncome: "Salary ≤ 50L",
      rentalIncome: "Rental Income",
      capitalGains: "Capital Gains",
      director: "Director/Unlisted Shares",
      agriculture: "Agriculture Income",
      agriIncome: "Agri Income > 5K",
      tds: "TDS u/s 194N",
      businessIncome: "Income Type",
    }
    return keyMap[key] || key
  }

  return <div className="max-w-2xl mx-auto">{renderQuestion()}</div>
}

function QuestionCard({ title, description, options, onAnswer }) {
  return (
    <div className="bg-white rounded-lg shadow-lg p-8 border-2 border-gray-200">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold textblue mb-2">{title}</h2>
        <p className="text-gray-600">{description}</p>
      </div>

      <div className="space-y-4">
        {options.map((option) => (
          <button
            key={option.value}
            onClick={() => onAnswer(option.value)}
            className={`w-full p-4 rounded-lg text-white font-semibold hover:opacity-80 transition-opacity ${option.color}`}
          >
            {option.label}
          </button>
        ))}
      </div>
    </div>
  )
}

function PlanSelectionFlow() {
  return <InteractiveITRFlow />
}

function ITRDecisionFlow() {
  return (
    <div className="relative">
      {/* Start Node */}
      <div className="flex justify-center mb-8">
        <FlowNode className="bg-black border-white diamond">Salaried</FlowNode>
      </div>

      {/* Salary Income Check */}
      <div className="flex justify-center mb-8">
        <FlowNode className="bg-black border-white">Salary Income {"<=50 lakh"}</FlowNode>
      </div>

      {/* First Branch */}
      <div className="flex justify-between items-center mb-8">
        <div className="flex flex-col items-center">
          <FlowNode className="bg-black border-white oval">Do you have a rental income from single house</FlowNode>
        </div>

        <div className="flex flex-col items-center">
          <FlowNode className="bg-black border-white oval">ITR 2</FlowNode>
        </div>

        <div className="flex flex-col items-center">
          <FlowNode className="bg-black border-white oval">Business Inc or Professional Income</FlowNode>
        </div>
      </div>

      {/* Capital Gains Branch */}
      <div className="flex justify-center mb-8">
        <FlowNode className="bg-black border-white oval">
          Long term Capital gain from Equity and Mutual funds & between Rs 1 to 1.25 Lakh
        </FlowNode>
      </div>

      {/* Director Check */}
      <div className="flex justify-center mb-8">
        <FlowNode className="bg-black border-white oval">Are u a director or have some unlisted shares?</FlowNode>
      </div>

      {/* Agriculture Income */}
      <div className="flex justify-center mb-8">
        <FlowNode className="bg-black border-white oval">Do you have agriculture income</FlowNode>
      </div>

      {/* Agriculture Income Details */}
      <div className="flex justify-center mb-8">
        <FlowNode className="bg-black border-white oval">Agr inc more than 5k</FlowNode>
      </div>

      {/* TDS Check */}
      <div className="flex justify-center mb-8">
        <FlowNode className="bg-black border-white oval">Is your TDS deducted u/s 194N</FlowNode>
      </div>

      {/* Final ITR Options */}
      <div className="flex justify-between items-center mb-8">
        <FlowNode className="bg-black border-white oval">ITR 2</FlowNode>
        <FlowNode className="bg-black border-white oval">ITR 1</FlowNode>
        <FlowNode className="bg-black border-white oval">ITR 3</FlowNode>
        <FlowNode className="bg-black border-white oval">ITR 4</FlowNode>
      </div>

      {/* Final Note */}
      <div className="flex justify-center">
        <FlowNode className="bg-black border-white">Now all the ITR's</FlowNode>
      </div>

      {/* Decision Labels */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="text-xs text-white">
          <div className="absolute top-[15%] left-[30%]">Yes</div>
          <div className="absolute top-[15%] right-[30%]">No</div>
          <div className="absolute top-[25%] left-[20%]">yes</div>
          <div className="absolute top-[25%] right-[20%]">no</div>
          <div className="absolute top-[35%] left-[15%]">not applicable / yes</div>
          <div className="absolute top-[35%] right-[15%]">no</div>
          <div className="absolute top-[45%] left-[25%]">yes / Not Applicable</div>
          <div className="absolute top-[45%] right-[25%]">no</div>
          <div className="absolute top-[55%] left-[30%]">yes</div>
          <div className="absolute top-[55%] right-[30%]">no</div>
          <div className="absolute top-[65%] left-[35%]">yes</div>
          <div className="absolute top-[65%] right-[35%]">no</div>
          <div className="absolute top-[75%] left-[40%]">yes</div>
          <div className="absolute top-[75%] right-[40%]">no</div>
          <div className="absolute top-[85%] left-[45%]">yes</div>
          <div className="absolute top-[85%] right-[45%]">no</div>
        </div>
      </div>
    </div>
  )
}

function FlowNode({ children, className = "", ...props }) {
  const baseClasses =
    "border-2 p-4 text-center text-sm font-medium min-w-[120px] min-h-[60px] flex items-center justify-center"

  if (className.includes("diamond")) {
    return (
      <div className={`${baseClasses} ${className} transform rotate-45 w-32 h-32`} {...props}>
        <div className="transform -rotate-45 text-xs leading-tight">{children}</div>
      </div>
    )
  }

  if (className.includes("oval")) {
    return (
      <div className={`${baseClasses} ${className} rounded-full max-w-[200px] text-xs leading-tight`} {...props}>
        {children}
      </div>
    )
  }

  return (
    <div className={`${baseClasses} ${className} rounded-lg max-w-[200px]`} {...props}>
      {children}
    </div>
  )
}
