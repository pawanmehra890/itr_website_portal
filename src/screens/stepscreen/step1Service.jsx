import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowLeft, ArrowRight, FileText, Users, Phone, User, Building2, ChevronRight, Upload, CreditCard, CheckCircle, AlertTriangle, Calculator, Shield, Star, Percent, FileSpreadsheet, FileIcon as FilePdf, Flag } from 'lucide-react'

export const ServiceStep1=({setCurrentStep,updateFormData})=>{
return(
    <>
          <Card className="max-w-2xl mx-auto">
            <CardHeader className="text-center">
              <CardTitle className="text-blue-600">Select Service</CardTitle>
              <CardDescription>Choose your required service</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div
                className="p-6 border-2 border-gray-200 rounded-lg cursor-pointer hover:border-blue-500 transition-colors"
                onClick={() => {
                  updateFormData('serviceType', 'itr')
                  setCurrentStep(2)
                }}
              >
                <div className="flex items-center space-x-4">
                  <FileText className="h-8 w-8 text-blue-600" />
                  <div>
                    <h3 className="font-semibold text-blue-600">ITR Services</h3>
                    <p className="text-gray-600">Income Tax Return filing services</p>
                  </div>
                  <ChevronRight className="h-5 w-5 ml-auto text-blue-600" />
                </div>
              </div>

              <div
                className="p-6 border-2 border-gray-200 rounded-lg cursor-pointer hover:border-green-500 transition-colors"
                onClick={() => {
                  updateFormData('serviceType', 'consultancy')
                  setCurrentStep(7)
                }}
              >
                <div className="flex items-center space-x-4">
                  <Users className="h-8 w-8 text-green-600" />
                  <div>
                    <h3 className="font-semibold text-green-600">Consultancy</h3>
                    <p className="text-gray-600">Tax consultation services</p>
                  </div>
                  <ChevronRight className="h-5 w-5 ml-auto text-green-600" />
                </div>
              </div>

              <div
                className="p-6 border-2 border-gray-200 rounded-lg cursor-pointer hover:border-blue-500 transition-colors"
                onClick={() => {
                  updateFormData('serviceType', 'other')
                  setCurrentStep(8)
                }}
              >
                <div className="flex items-center space-x-4">
                  <Phone className="h-8 w-8 text-blue-600" />
                  <div>
                    <h3 className="font-semibold text-blue-600">Contact Us</h3>
                    <p className="text-gray-600">Other services and inquiries</p>
                  </div>
                  <ChevronRight className="h-5 w-5 ml-auto text-blue-600" />
                </div>
              </div>
            </CardContent>
          </Card>
    </>
)
}