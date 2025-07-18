"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { FileText, Users, Phone, ChevronRight } from "lucide-react"

export default function ServiceSelection({ onServiceSelect }) {
  return (
    <Card className="max-w-2xl mx-auto">
      <CardHeader className="text-center">
        <CardTitle className="textblue">Select Service Option</CardTitle>
        <CardDescription>Choose the service you need assistance with</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div
          className="p-6 border-2 border-gray-200 rounded-lg cursor-pointer hover:border-blue-500 transition-colors"
          onClick={() => onServiceSelect("itr-filing")}
        >
          <div className="flex items-center space-x-4">
            <FileText className="h-8 w-8 textblue" />
            <div>
              <h3 className="font-semibold textblue">ITR Filing Service</h3>
              <p className="text-gray-600">Complete Income Tax Return filing service</p>
            </div>
            <ChevronRight className="h-5 w-5 ml-auto textblue" />
          </div>
        </div>

        <div
          className="p-6 border-2 border-gray-200 rounded-lg cursor-pointer hover:border-green-500 transition-colors"
          onClick={() => onServiceSelect("consultancy")}
        >
          <div className="flex items-center space-x-4">
            <Users className="h-8 w-8 textgreen" />
            <div>
              <h3 className="font-semibold textgreen">Consultancy Service</h3>
              <p className="text-gray-600">Expert tax consultation and advisory services</p>
            </div>
            <ChevronRight className="h-5 w-5 ml-auto textgreen" />
          </div>
        </div>

        <div
          className="p-6 border-2 border-gray-200 rounded-lg cursor-pointer hover:border-blue-500 transition-colors"
          onClick={() => onServiceSelect("other-services")}
        >
          <div className="flex items-center space-x-4">
            <Phone className="h-8 w-8 textblue" />
            <div>
              <h3 className="font-semibold textblue">Other Services</h3>
              <p className="text-gray-600">TDS Return, 26QB, and Litigation services</p>
            </div>
            <ChevronRight className="h-5 w-5 ml-auto textblue" />
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
