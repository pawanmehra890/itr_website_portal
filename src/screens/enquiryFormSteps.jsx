import {
    CardContent,
} from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { ChevronLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const fieldLabels = {
    name: "Full Name",
    email: "Email Address",
    phone: "Phone Number",
    consultancyType: "Type of Consultancy",
    description: "What would you like help with?",
    status: "Current Status",
    comment: "Additional Notes",
    consultDate: "Preferred Date",
    consultTime: "Preferred Time",
    durationInMinutes: "Expected Duration (Minutes)",
    message: "Message",
};

const excludeFields = ["amount", "userId", "paymentId", "status"];

export const EnquiryFormStep = ({
    handlenextToPaymentForm,
    updateEnquiryData,
    formData,
    handleBack,
    error
}) => {
    const enquiryFields = Object.entries(formData.enquiryData).filter(
        ([key]) => !excludeFields.includes(key)
    );

    const renderInputField = (key, value) => {
        const label = fieldLabels[key] || key;
        const errorMsg = error?.[key];

        const commonErrorElement = (
            <div className={`text-xs mt-1 ${errorMsg ? "text-red-600" : "text-gray-400"}`}>
                {errorMsg || "\u00A0"}
            </div>
        );

        if (key === "durationInMinutes") {
            return (
                <div key={key} className="mb-4 w-full">
                    <Label htmlFor={key} className="mb-2">{label}</Label>
                    <Select
                        value={value?.toString() || ""}
                        onValueChange={(newValue) => updateEnquiryData(key, Number(newValue))}
                    >
                        <SelectTrigger className="w-full">
                            <SelectValue placeholder="Select duration" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="10">10 minutes</SelectItem>
                            <SelectItem value="20">20 minutes</SelectItem>
                            <SelectItem value="30">30 minutes</SelectItem>
                            <SelectItem value="40">40 minutes</SelectItem>
                            <SelectItem value="50">50 minutes</SelectItem>
                            <SelectItem value="60">60 minutes</SelectItem>
                        </SelectContent>
                    </Select>
                    {commonErrorElement}
                </div>
            );
        }

        if (typeof value === "number") {
            return (
                <div key={key} className="mb-4">
                    <Label htmlFor={key} className="mb-2">{label}</Label>
                    <Input
                        id={key}
                        type="number"
                        value={value}
                        onChange={(e) => updateEnquiryData(key, Number(e.target.value))}
                    />
                    {commonErrorElement}
                </div>
            );
        }

        if (key.toLowerCase().includes("date")) {
            return (
                <div key={key} className="mb-4">
                    <Label htmlFor={key} className="mb-2">{label}</Label>
                    <Input
                        id={key}
                        type="date"
                        value={value}
                        onChange={(e) => updateEnquiryData(key, e.target.value)}
                    />
                    {commonErrorElement}
                </div>
            );
        }

        if (key.toLowerCase().includes("time")) {
            return (
                <div key={key} className="mb-4">
                    <Label htmlFor={key} className="mb-2">{label}</Label>
                    <Input
                        id={key}
                        type="time"
                        value={value}
                        onChange={(e) => updateEnquiryData(key, e.target.value)}
                    />
                    {commonErrorElement}
                </div>
            );
        }

        if (["description", "comment", "message"].includes(key)) {
            return (
                <div key={key} className="mb-4">
                    <Label htmlFor={key} className="mb-2">{label}</Label>
                    <Textarea
                        id={key}
                        value={value}
                        rows={3}
                        onChange={(e) => updateEnquiryData(key, e.target.value)}
                    />
                    {commonErrorElement}
                </div>
            );
        }

        return (
            <div key={key} className="mb-4">
                <Label htmlFor={key} className="mb-2">{label}</Label>
                <Input
                    id={key}
                    value={value}
                    onChange={(e) => updateEnquiryData(key, e.target.value)}
                />
                {commonErrorElement}
            </div>
        );
    };


    return (
        <CardContent className="space-y-4">
            {enquiryFields.map(([key, value]) => renderInputField(key, value))}

            <div className="flex justify-between mt-6">
                <Button variant="outline" onClick={handleBack}>
                    <ChevronLeft className="mr-2 h-4 w-4" /> Back
                </Button>
                <Button
                    onClick={handlenextToPaymentForm}
                    className="bg-green-600 hover:bg-green-700"
                >
                    Proceed To Pay
                </Button>
            </div>
        </CardContent>
    );
};
