"use client"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { User, Building2, ArrowLeft, ChevronRight } from "lucide-react"

export default function UserTypeSelection({ onUserTypeSelect, onBack }) {
  return (
    <Card className="max-w-2xl mx-auto">
      <CardHeader className="text-center">
        <CardTitle className="textblue">Select User Type</CardTitle>
        <CardDescription>Choose your category for ITR filing</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div
          className="p-6 border-2 border-gray-200 rounded-lg cursor-pointer hover:border-blue-500 transition-colors"
          onClick={() => onUserTypeSelect("individual")}
        >
          <div className="flex items-center space-x-4">
            <User className="h-8 w-8 textblue" />
            <div>
              <h3 className="font-semibold textblue">Individual</h3>
              <p className="text-gray-600">For individual taxpayers</p>
            </div>
            <ChevronRight className="h-5 w-5 ml-auto textblue" />
          </div>
        </div>

        <div
          className="p-6 border-2 border-gray-200 rounded-lg cursor-pointer hover:border-green-500 transition-colors"
          onClick={() => onUserTypeSelect("other")}
        >
          <div className="flex items-center space-x-4">
            <Building2 className="h-8 w-8 textgreen" />
            <div>
              <h3 className="font-semibold textgreen">Other Than Individual</h3>
              <p className="text-gray-600">For businesses, trusts, and other entities</p>
            </div>
            <ChevronRight className="h-5 w-5 ml-auto textgreen" />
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
