"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { ArrowLeft, ArrowRight, Calculator } from "lucide-react"
export default function ITRFormSelection({ detectedForm, onFormConfirm, onBack }) {
  const [selectedITRForm, setSelectedITRForm] = useState(detectedForm)

  const itrForms = [
    {
      id: "ITR-1",
      name: "ITR-1 (Sahaj)",
      description: "For individuals with salary, pension, and house property income",
      suitable: "Salary income, House property (one), Other sources",
    },
    {
      id: "ITR-2",
      name: "ITR-2",
      description: "For individuals with capital gains, foreign income, or multiple properties",
      suitable: "Capital gains, Foreign income, Multiple properties",
    },
    {
      id: "ITR-3",
      name: "ITR-3",
      description: "For individuals with business or professional income",
      suitable: "Business income, Professional income, Partnership",
    },
    {
      id: "ITR-4",
      name: "ITR-4 (Sugam)",
      description: "For presumptive taxation scheme",
      suitable: "Presumptive business income, Small businesses",
    },
  ]

  return (
    <Card className="max-w-4xl mx-auto">
      <CardHeader className="text-center">
        <CardTitle className="textblue">ITR Form Selection</CardTitle>
        <CardDescription>
          Based on your responses, we recommend <strong>{detectedForm}</strong>. You can also choose a different form if
          needed.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <Alert>
          <Calculator className="h-4 w-4" />
          <AlertDescription>
            <strong>Recommended Form: {detectedForm}</strong> - This form is most suitable for your profile.
          </AlertDescription>
        </Alert>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {itrForms.map((form) => {
            const isRecommended = form.id === detectedForm
            const isSelected = selectedITRForm === form.id
            return (
              <div
                key={form.id}
                className={`p-6 border-2 rounded-lg cursor-pointer transition-colors ${
                  isSelected
                    ? "border-blue-500 bg-blue-50"
                    : isRecommended
                      ? "border-green-500 bg-green-50"
                      : "border-gray-200 hover:border-gray-300"
                }`}
                onClick={() => setSelectedITRForm(form.id)}
              >
                <div className="flex items-start justify-between mb-2">
                  <h3
                    className={`font-semibold ${isSelected ? "textblue" : isRecommended ? "textgreen" : "text-gray-800"}`}
                  >
                    {form.name}
                  </h3>
                  {isRecommended && <Badge className="bggreen text-white">Recommended</Badge>}
                  {isSelected && <Badge className="bgblue text-white">Selected</Badge>}
                </div>
                <p className="text-gray-600 text-sm mb-2">{form.description}</p>
                <p className="text-xs text-gray-500">
                  <strong>Suitable for:</strong> {form.suitable}
                </p>
              </div>
            )
          })}
        </div>

        <div className="flex justify-between pt-4">
          <Button variant="outline" onClick={onBack}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back
          </Button>
          <Button
            className="bgblue hover:bg-blue-700"
            onClick={() => onFormConfirm(selectedITRForm)}
            disabled={!selectedITRForm}
          >
            Confirm ITR Form
            <ArrowRight className="h-4 w-4 ml-2" />
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
