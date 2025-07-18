"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { User, Users, Building2, ArrowLeft, ChevronRight } from "lucide-react"

export default function ResidencySelection({ onResidencySelect, onBack }) {
  return (
    <Card className="max-w-2xl mx-auto">
      <CardHeader className="text-center">
        <CardTitle className="textblue">Select Residency Status</CardTitle>
        <CardDescription>Choose your residential status for tax purposes</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div
          className="p-6 border-2 border-gray-200 rounded-lg cursor-pointer hover:border-blue-500 transition-colors"
          onClick={() => onResidencySelect("resident")}
        >
          <div className="flex items-center space-x-4">
            <User className="h-8 w-8 textblue" />
            <div>
              <h3 className="font-semibold textblue">Resident</h3>
              <p className="text-gray-600">Indian resident for tax purposes</p>
            </div>
            <ChevronRight className="h-5 w-5 ml-auto textblue" />
          </div>
        </div>

        <div
          className="p-6 border-2 border-gray-200 rounded-lg cursor-pointer hover:border-green-500 transition-colors"
          onClick={() => onResidencySelect("not-ordinarily-resident")}
        >
          <div className="flex items-center space-x-4">
            <Users className="h-8 w-8 textgreen" />
            <div>
              <h3 className="font-semibold textgreen">Not Ordinarily Resident</h3>
              <p className="text-gray-600">Resident but not ordinarily resident</p>
            </div>
            <ChevronRight className="h-5 w-5 ml-auto textgreen" />
          </div>
        </div>

        <div
          className="p-6 border-2 border-gray-200 rounded-lg cursor-pointer hover:border-blue-500 transition-colors"
          onClick={() => onResidencySelect("non-resident")}
        >
          <div className="flex items-center space-x-4">
            <Building2 className="h-8 w-8 textblue" />
            <div>
              <h3 className="font-semibold textblue">Non Resident</h3>
              <p className="text-gray-600">Non-resident Indian (NRI)</p>
            </div>
            <ChevronRight className="h-5 w-5 ml-auto textblue" />
          </div>
        </div>

        <div className="flex justify-between pt-4">
          <Button variant="outline" onClick={onBack}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
