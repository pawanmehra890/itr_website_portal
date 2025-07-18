"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import {
  ArrowLeft,
  HelpCircle,
  User,
  Briefcase,
  CheckCircle,
  DollarSign,
  Home,
  TrendingUp,
  UserCheck,
  Flag,
  Shield,
  Calculator,
} from "lucide-react"

export default function ResidentFlow({ onFormDetected, onBack }) {
  const [currentSubStep, setCurrentSubStep] = useState(1)
  const [answers, setAnswers] = useState({})

  const handleAnswer = (question, answer) => {
    const newAnswers = { ...answers, [question]: answer }
    setAnswers(newAnswers)

    // Navigate based on the flowchart logic
    if (question === "salaried") {
      if (answer === "yes") {
        setCurrentSubStep(2) // Salary amount question
      } else {
        setCurrentSubStep(7) // Business income question
      }
    } else if (question === "salaryAmount") {
      if (answer === "yes") {
        setCurrentSubStep(3) // Rental income question
      } else {
        // Salary > 50 lakh → ITR 2
        onFormDetected("ITR-2")
      }
    } else if (question === "rentalIncome") {
      if (answer === "yes" || answer === "not-applicable") {
        setCurrentSubStep(4) // LTCG question
      } else {
        // Multiple rental properties → ITR 2
        onFormDetected("ITR-2")
      }
    } else if (question === "ltcg") {
      if (answer === "yes" || answer === "not-applicable") {
        setCurrentSubStep(5) // Director/unlisted question
      } else {
        // LTCG > 1.25 lakh → ITR 2
        onFormDetected("ITR-2")
      }
    } else if (question === "directorUnlisted") {
      if (answer === "yes") {
        // Director or unlisted shares → ITR 2
        onFormDetected("ITR-2")
      } else {
        setCurrentSubStep(6) // Agriculture income question
      }
    } else if (question === "agricultureIncome") {
      if (answer === "yes") {
        setCurrentSubStep(6.1) // Agriculture amount question
      } else {
        // No agriculture income → ITR 1
        onFormDetected("ITR-1")
      }
    } else if (question === "agriAmount") {
      if (answer === "yes") {
        // Agriculture > 5k → ITR 2
        onFormDetected("ITR-2")
      } else {
        setCurrentSubStep(6.2) // TDS 194N question
      }
    } else if (question === "tds194n") {
      if (answer === "yes") {
        // TDS u/s 194N → ITR 2
        onFormDetected("ITR-2")
      } else {
        // No TDS 194N → ITR 1
        onFormDetected("ITR-1")
      }
    } else if (question === "businessIncome") {
      if (answer === "presumptive") {
        setCurrentSubStep(8) // Complex conditions question
      } else if (answer === "regular") {
        // Regular business → ITR 3
        onFormDetected("ITR-3")
      }
    } else if (question === "complexConditions") {
      if (answer === "yes") {
        // Has complex conditions → ITR 3
        onFormDetected("ITR-3")
      } else {
        // No complex conditions → ITR 4
        onFormDetected("ITR-4")
      }
    }
  }

  const goBack = () => {
    if (currentSubStep === 1) {
      onBack()
    } else if (currentSubStep === 2) {
      setCurrentSubStep(1)
    } else if (currentSubStep === 3) {
      setCurrentSubStep(2)
    } else if (currentSubStep === 4) {
      setCurrentSubStep(3)
    } else if (currentSubStep === 5) {
      setCurrentSubStep(4)
    } else if (currentSubStep === 6) {
      setCurrentSubStep(5)
    } else if (currentSubStep === 6.1) {
      setCurrentSubStep(6)
    } else if (currentSubStep === 6.2) {
      setCurrentSubStep(6.1)
    } else if (currentSubStep === 7) {
      setCurrentSubStep(1)
    } else if (currentSubStep === 8) {
      setCurrentSubStep(7)
    }
  }

  // Step 1: Salaried Question
  if (currentSubStep === 1) {
    return (
      <Card className="max-w-2xl mx-auto">
        <CardHeader className="text-center">
          <CardTitle className="textblue flex items-center justify-center gap-2">
            <HelpCircle className="h-6 w-6" />
            Are you Salaried?
          </CardTitle>
          <CardDescription>This helps us determine the correct ITR form for you</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div
            className="p-6 border-2 border-gray-200 rounded-lg cursor-pointer hover:border-blue-500 transition-colors"
            onClick={() => handleAnswer("salaried", "yes")}
          >
            <div className="flex items-center space-x-4">
              <User className="h-8 w-8 textblue" />
              <div>
                <h3 className="font-semibold textblue">Yes</h3>
                <p className="text-gray-600">I receive salary income</p>
              </div>
            </div>
          </div>

          <div
            className="p-6 border-2 border-gray-200 rounded-lg cursor-pointer hover:border-green-500 transition-colors"
            onClick={() => handleAnswer("salaried", "no")}
          >
            <div className="flex items-center space-x-4">
              <Briefcase className="h-8 w-8 textgreen" />
              <div>
                <h3 className="font-semibold textgreen">No</h3>
                <p className="text-gray-600">I don't receive salary income</p>
              </div>
            </div>
          </div>

          <div className="flex justify-between pt-4">
            <Button variant="outline" onClick={goBack}>
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back
            </Button>
          </div>
        </CardContent>
      </Card>
    )
  }

  // Step 2: Salary Amount Question
  if (currentSubStep === 2) {
    return (
      <Card className="max-w-2xl mx-auto">
        <CardHeader className="text-center">
          <CardTitle className="textblue flex items-center justify-center gap-2">
            <DollarSign className="h-6 w-6" />
            Is your Salary Income ≤ 50 Lakh?
          </CardTitle>
          <CardDescription>Annual salary income including all allowances</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div
            className="p-6 border-2 border-gray-200 rounded-lg cursor-pointer hover:border-blue-500 transition-colors"
            onClick={() => handleAnswer("salaryAmount", "yes")}
          >
            <div className="flex items-center space-x-4">
              <CheckCircle className="h-8 w-8 textblue" />
              <div>
                <h3 className="font-semibold textblue">Yes</h3>
                <p className="text-gray-600">My annual salary is 50 lakh or less</p>
              </div>
            </div>
          </div>

          <div
            className="p-6 border-2 border-gray-200 rounded-lg cursor-pointer hover:border-red-500 transition-colors"
            onClick={() => handleAnswer("salaryAmount", "no")}
          >
            <div className="flex items-center space-x-4">
              <TrendingUp className="h-8 w-8 text-red-600" />
              <div>
                <h3 className="font-semibold text-red-600">No</h3>
                <p className="text-gray-600">My annual salary is more than 50 lakh</p>
              </div>
            </div>
          </div>

          <div className="flex justify-between pt-4">
            <Button variant="outline" onClick={goBack}>
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back
            </Button>
          </div>
        </CardContent>
      </Card>
    )
  }

  // Step 3: Rental Income Question
  if (currentSubStep === 3) {
    return (
      <Card className="max-w-2xl mx-auto">
        <CardHeader className="text-center">
          <CardTitle className="textblue flex items-center justify-center gap-2">
            <Home className="h-6 w-6" />
            Do you have rental income from single house?
          </CardTitle>
          <CardDescription>Rental income from house property</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div
            className="p-6 border-2 border-gray-200 rounded-lg cursor-pointer hover:border-blue-500 transition-colors"
            onClick={() => handleAnswer("rentalIncome", "yes")}
          >
            <div className="flex items-center space-x-4">
              <Home className="h-8 w-8 textblue" />
              <div>
                <h3 className="font-semibold textblue">Yes</h3>
                <p className="text-gray-600">I have rental income from a single house</p>
              </div>
            </div>
          </div>

          <div
            className="p-6 border-2 border-gray-200 rounded-lg cursor-pointer hover:border-green-500 transition-colors"
            onClick={() => handleAnswer("rentalIncome", "not-applicable")}
          >
            <div className="flex items-center space-x-4">
              <CheckCircle className="h-8 w-8 textgreen" />
              <div>
                <h3 className="font-semibold textgreen">Not Applicable</h3>
                <p className="text-gray-600">I don't have any rental income</p>
              </div>
            </div>
          </div>

          <div
            className="p-6 border-2 border-gray-200 rounded-lg cursor-pointer hover:border-red-500 transition-colors"
            onClick={() => handleAnswer("rentalIncome", "no")}
          >
            <div className="flex items-center space-x-4">
              <Home className="h-8 w-8 text-red-600" />
              <div>
                <h3 className="font-semibold text-red-600">No</h3>
                <p className="text-gray-600">I have rental income from multiple houses</p>
              </div>
            </div>
          </div>

          <div className="flex justify-between pt-4">
            <Button variant="outline" onClick={goBack}>
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back
            </Button>
          </div>
        </CardContent>
      </Card>
    )
  }

  // Step 4: LTCG Question
  if (currentSubStep === 4) {
    return (
      <Card className="max-w-2xl mx-auto">
        <CardHeader className="text-center">
          <CardTitle className="textblue flex items-center justify-center gap-2">
            <TrendingUp className="h-6 w-6" />
            Long term Capital gain from Equity and Mutual funds
          </CardTitle>
          <CardDescription>Is it between Rs 1 to 1.25 Lakh?</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div
            className="p-6 border-2 border-gray-200 rounded-lg cursor-pointer hover:border-blue-500 transition-colors"
            onClick={() => handleAnswer("ltcg", "yes")}
          >
            <div className="flex items-center space-x-4">
              <CheckCircle className="h-8 w-8 textblue" />
              <div>
                <h3 className="font-semibold textblue">Yes</h3>
                <p className="text-gray-600">LTCG is between Rs 1 to 1.25 Lakh</p>
              </div>
            </div>
          </div>

          <div
            className="p-6 border-2 border-gray-200 rounded-lg cursor-pointer hover:border-green-500 transition-colors"
            onClick={() => handleAnswer("ltcg", "not-applicable")}
          >
            <div className="flex items-center space-x-4">
              <CheckCircle className="h-8 w-8 textgreen" />
              <div>
                <h3 className="font-semibold textgreen">Not Applicable</h3>
                <p className="text-gray-600">I don't have any capital gains</p>
              </div>
            </div>
          </div>

          <div
            className="p-6 border-2 border-gray-200 rounded-lg cursor-pointer hover:border-red-500 transition-colors"
            onClick={() => handleAnswer("ltcg", "no")}
          >
            <div className="flex items-center space-x-4">
              <TrendingUp className="h-8 w-8 text-red-600" />
              <div>
                <h3 className="font-semibold text-red-600">No</h3>
                <p className="text-gray-600">LTCG is more than Rs 1.25 Lakh</p>
              </div>
            </div>
          </div>

          <div className="flex justify-between pt-4">
            <Button variant="outline" onClick={goBack}>
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back
            </Button>
          </div>
        </CardContent>
      </Card>
    )
  }

  // Step 5: Director/Unlisted Shares Question
  if (currentSubStep === 5) {
    return (
      <Card className="max-w-2xl mx-auto">
        <CardHeader className="text-center">
          <CardTitle className="textblue flex items-center justify-center gap-2">
            <UserCheck className="h-6 w-6" />
            Are you a director or have some unlisted shares?
          </CardTitle>
          <CardDescription>Director in company or holding unlisted equity shares</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div
            className="p-6 border-2 border-gray-200 rounded-lg cursor-pointer hover:border-red-500 transition-colors"
            onClick={() => handleAnswer("directorUnlisted", "yes")}
          >
            <div className="flex items-center space-x-4">
              <UserCheck className="h-8 w-8 text-red-600" />
              <div>
                <h3 className="font-semibold text-red-600">Yes</h3>
                <p className="text-gray-600">I am a director or have unlisted shares</p>
              </div>
            </div>
          </div>

          <div
            className="p-6 border-2 border-gray-200 rounded-lg cursor-pointer hover:border-blue-500 transition-colors"
            onClick={() => handleAnswer("directorUnlisted", "no")}
          >
            <div className="flex items-center space-x-4">
              <User className="h-8 w-8 textblue" />
              <div>
                <h3 className="font-semibold textblue">No</h3>
                <p className="text-gray-600">I am not a director and don't have unlisted shares</p>
              </div>
            </div>
          </div>

          <div className="flex justify-between pt-4">
            <Button variant="outline" onClick={goBack}>
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back
            </Button>
          </div>
        </CardContent>
      </Card>
    )
  }

  // Step 6: Agriculture Income Question
  if (currentSubStep === 6) {
    return (
      <Card className="max-w-2xl mx-auto">
        <CardHeader className="text-center">
          <CardTitle className="textblue flex items-center justify-center gap-2">
            <Flag className="h-6 w-6" />
            Do you have agriculture income?
          </CardTitle>
          <CardDescription>Income from agricultural activities</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div
            className="p-6 border-2 border-gray-200 rounded-lg cursor-pointer hover:border-green-500 transition-colors"
            onClick={() => handleAnswer("agricultureIncome", "yes")}
          >
            <div className="flex items-center space-x-4">
              <Flag className="h-8 w-8 textgreen" />
              <div>
                <h3 className="font-semibold textgreen">Yes</h3>
                <p className="text-gray-600">I have agriculture income</p>
              </div>
            </div>
          </div>

          <div
            className="p-6 border-2 border-gray-200 rounded-lg cursor-pointer hover:border-blue-500 transition-colors"
            onClick={() => handleAnswer("agricultureIncome", "no")}
          >
            <div className="flex items-center space-x-4">
              <CheckCircle className="h-8 w-8 textblue" />
              <div>
                <h3 className="font-semibold textblue">No</h3>
                <p className="text-gray-600">I don't have agriculture income</p>
              </div>
            </div>
          </div>

          <div className="flex justify-between pt-4">
            <Button variant="outline" onClick={goBack}>
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back
            </Button>
          </div>
        </CardContent>
      </Card>
    )
  }

  // Step 6.1: Agriculture Income Amount Question
  if (currentSubStep === 6.1) {
    return (
      <Card className="max-w-2xl mx-auto">
        <CardHeader className="text-center">
          <CardTitle className="textblue flex items-center justify-center gap-2">
            <DollarSign className="h-6 w-6" />
            Is your Agriculture Income more than Rs 5,000?
          </CardTitle>
          <CardDescription>Annual agriculture income amount</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div
            className="p-6 border-2 border-gray-200 rounded-lg cursor-pointer hover:border-red-500 transition-colors"
            onClick={() => handleAnswer("agriAmount", "yes")}
          >
            <div className="flex items-center space-x-4">
              <TrendingUp className="h-8 w-8 text-red-600" />
              <div>
                <h3 className="font-semibold text-red-600">Yes</h3>
                <p className="text-gray-600">Agriculture income is more than Rs 5,000</p>
              </div>
            </div>
          </div>

          <div
            className="p-6 border-2 border-gray-200 rounded-lg cursor-pointer hover:border-blue-500 transition-colors"
            onClick={() => handleAnswer("agriAmount", "no")}
          >
            <div className="flex items-center space-x-4">
              <CheckCircle className="h-8 w-8 textblue" />
              <div>
                <h3 className="font-semibold textblue">No</h3>
                <p className="text-gray-600">Agriculture income is Rs 5,000 or less</p>
              </div>
            </div>
          </div>

          <div className="flex justify-between pt-4">
            <Button variant="outline" onClick={goBack}>
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back
            </Button>
          </div>
        </CardContent>
      </Card>
    )
  }

  // Step 6.2: TDS 194N Question
  if (currentSubStep === 6.2) {
    return (
      <Card className="max-w-2xl mx-auto">
        <CardHeader className="text-center">
          <CardTitle className="textblue flex items-center justify-center gap-2">
            <Shield className="h-6 w-6" />
            Is your TDS deducted u/s 194N?
          </CardTitle>
          <CardDescription>TDS deducted under section 194N (cash withdrawals)</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div
            className="p-6 border-2 border-gray-200 rounded-lg cursor-pointer hover:border-red-500 transition-colors"
            onClick={() => handleAnswer("tds194n", "yes")}
          >
            <div className="flex items-center space-x-4">
              <Shield className="h-8 w-8 text-red-600" />
              <div>
                <h3 className="font-semibold text-red-600">Yes</h3>
                <p className="text-gray-600">TDS is deducted under section 194N</p>
              </div>
            </div>
          </div>

          <div
            className="p-6 border-2 border-gray-200 rounded-lg cursor-pointer hover:border-blue-500 transition-colors"
            onClick={() => handleAnswer("tds194n", "no")}
          >
            <div className="flex items-center space-x-4">
              <CheckCircle className="h-8 w-8 textblue" />
              <div>
                <h3 className="font-semibold textblue">No</h3>
                <p className="text-gray-600">No TDS under section 194N</p>
              </div>
            </div>
          </div>

          <div className="flex justify-between pt-4">
            <Button variant="outline" onClick={goBack}>
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back
            </Button>
          </div>
        </CardContent>
      </Card>
    )
  }

  // Step 7: Business Income Question
  if (currentSubStep === 7) {
    return (
      <Card className="max-w-2xl mx-auto">
        <CardHeader className="text-center">
          <CardTitle className="textblue flex items-center justify-center gap-2">
            <Briefcase className="h-6 w-6" />
            Business Income or Professional Income
          </CardTitle>
          <CardDescription>Select the type of business income you have</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div
            className="p-6 border-2 border-gray-200 rounded-lg cursor-pointer hover:border-green-500 transition-colors"
            onClick={() => handleAnswer("businessIncome", "presumptive")}
          >
            <div className="flex items-center space-x-4">
              <Calculator className="h-8 w-8 textgreen" />
              <div>
                <h3 className="font-semibold textgreen">Yes - Presumptive</h3>
                <p className="text-gray-600">Business under presumptive taxation scheme</p>
              </div>
            </div>
          </div>

          <div
            className="p-6 border-2 border-gray-200 rounded-lg cursor-pointer hover:border-red-500 transition-colors"
            onClick={() => handleAnswer("businessIncome", "regular")}
          >
            <div className="flex items-center space-x-4">
              <Briefcase className="h-8 w-8 text-red-600" />
              <div>
                <h3 className="font-semibold text-red-600">Yes - Regular</h3>
                <p className="text-gray-600">Regular business or professional income</p>
              </div>
            </div>
          </div>

          <div className="flex justify-between pt-4">
            <Button variant="outline" onClick={goBack}>
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back
            </Button>
          </div>
        </CardContent>
      </Card>
    )
  }

  // Step 8: Complex Conditions Question
  if (currentSubStep === 8) {
    return (
      <Card className="max-w-2xl mx-auto">
        <CardHeader className="text-center">
          <CardTitle className="textblue flex items-center justify-center gap-2">
            <HelpCircle className="h-6 w-6" />
            Do you have any of the following?
          </CardTitle>
          <CardDescription>Check if any of these conditions apply to you</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="bg-blue-50 p-4 rounded-lg mb-4">
            <h4 className="font-semibold textblue mb-2">Complex Conditions:</h4>
            <ul className="text-sm text-gray-700 space-y-1">
              <li>• Director in Company</li>
              <li>• Unlisted Shares</li>
              <li>• Professional Income &gt; 50Lakh</li>
              <li>• Business Income &gt; 2 crore</li>
              <li>• Partner in Firm</li>
              <li>• Foreign Assets/Income</li>
              <li>• Agri Income &gt; ₹5000</li>
              <li>• Total Income &gt; ₹50L</li>
              <li>• Capital Gains</li>
              <li>• Brought Forward Losses</li>
              <li>• Deductions u/s 10AA, 80QQB, 80RRB</li>
            </ul>
          </div>

          <div
            className="p-6 border-2 border-gray-200 rounded-lg cursor-pointer hover:border-red-500 transition-colors"
            onClick={() => handleAnswer("complexConditions", "yes")}
          >
            <div className="flex items-center space-x-4">
              <Flag className="h-8 w-8 text-red-600" />
              <div>
                <h3 className="font-semibold text-red-600">Yes</h3>
                <p className="text-gray-600">I have one or more of these conditions</p>
              </div>
            </div>
          </div>

          <div
            className="p-6 border-2 border-gray-200 rounded-lg cursor-pointer hover:border-blue-500 transition-colors"
            onClick={() => handleAnswer("complexConditions", "no")}
          >
            <div className="flex items-center space-x-4">
              <CheckCircle className="h-8 w-8 textblue" />
              <div>
                <h3 className="font-semibold textblue">No</h3>
                <p className="text-gray-600">None of these conditions apply to me</p>
              </div>
            </div>
          </div>

          <div className="flex justify-between pt-4">
            <Button variant="outline" onClick={goBack}>
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back
            </Button>
          </div>
        </CardContent>
      </Card>
    )
  }

  return null
}
