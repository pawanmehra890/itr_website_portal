"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { ArrowLeft, ArrowRight, Briefcase, TrendingUp, Calculator, DollarSign } from "lucide-react"

export default function NonResidentFlow({ onFormDetected, onBack }) {
  const [selectedIncomes, setSelectedIncomes] = useState([])

  const nonResidentIncomes = [
    { id: "business", label: "Business Income", icon: Briefcase },
    { id: "professional", label: "Professional Income", icon: Calculator },
    { id: "intraday", label: "Intra Day Trading", icon: TrendingUp },
    { id: "futures-options", label: "Future & Options", icon: DollarSign },
  ]

  const handleIncomeSelection = (income, checked) => {
    if (checked) {
      setSelectedIncomes([...selectedIncomes, income])
    } else {
      setSelectedIncomes(selectedIncomes.filter((item) => item !== income))
    }
  }

  const detectITRForm = () => {
    let detectedForm = ""

    if (selectedIncomes.length > 0) {
      // Any income selected → ITR 3 eligible
      detectedForm = "ITR-3"
    } else {
      // None selected → ITR 2 eligible
      detectedForm = "ITR-2"
    }

    onFormDetected(detectedForm)
  }

  return (
    <Card className="max-w-4xl mx-auto">
      <CardHeader className="text-center">
        <CardTitle className="textblue">Non-Resident Income Selection</CardTitle>
        <CardDescription>Do you have any of the following income types?</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <Alert>
          <Calculator className="h-4 w-4" />
          <AlertDescription>
            <strong>Non-Resident Status:</strong> Select any applicable income sources to determine your ITR form.
          </AlertDescription>
        </Alert>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          {nonResidentIncomes.map((income) => {
            const Icon = income.icon
            const isSelected = selectedIncomes.includes(income.id)
            return (
              <div key={income.id} className="flex items-center space-x-3 p-4 border rounded-lg">
                <Checkbox
                  id={income.id}
                  checked={isSelected}
                  onCheckedChange={(checked) => handleIncomeSelection(income.id, checked)}
                />
                <Icon className={`h-6 w-6 ${isSelected ? "textblue" : "text-gray-400"}`} />
                <Label htmlFor={income.id} className="flex-1 cursor-pointer">
                  <span className={isSelected ? "textblue font-medium" : "text-gray-700"}>{income.label}</span>
                </Label>
              </div>
            )
          })}
        </div>

        <div className="bg-blue-50 p-4 rounded-lg">
          <h4 className="font-semibold textblue mb-2">ITR Form Logic for Non-Residents:</h4>
          <ul className="text-sm text-gray-700 space-y-1">
            <li>
              • <strong>Any income selected:</strong> ITR-3 eligible
            </li>
            <li>
              • <strong>None selected:</strong> ITR-2 eligible
            </li>
          </ul>
        </div>

        <div className="flex justify-between pt-4">
          <Button variant="outline" onClick={onBack}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back
          </Button>
          <Button className="bggreen hover:bg-teal-700" onClick={detectITRForm}>
            Detect ITR Form
            <ArrowRight className="h-4 w-4 ml-2" />
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
