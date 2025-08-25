import React, { useEffect, useMemo, useState } from 'react';
import {
  User,
  FileText,
  Edit,
  HelpCircle,
  LogOut,
  Upload,
  Eye,
  MoreVertical,
  Menu,
  X,
  Phone,
  Mail,
  Calendar,
  Building,
  CreditCard,
  Banknote,
  Wallet2,
  Sparkle,
  CheckCircle,
  Clock,
  Shield,
  ArrowRight,
  Calculator,
  User2Icon,
  Settings,
  Award,
  Loader2,
  Coins,
  LayoutDashboard,
  User2,
  Info
} from 'lucide-react';
import { EnquiryForm } from '../screens/enquiryform.jsx';
import { Link, useNavigate } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import {
  ArrowUpRight,
  ArrowDownLeft,
  Plus,
  Send,
  Download,
  EyeOff,
  MoreHorizontal,
} from "lucide-react"
import { BaseUrl } from '../interceptor/baseUrl.js';

import { toast } from 'react-toastify';
import { getStorageValue, setStorageValue } from '../interceptor/local.js';
import axios from 'axios';
import { FilesModal } from './filemodal.jsx';
import UploadFileModal from './UploadFileModal.jsx';

const ProfileTab = React.memo(({
  profile,
  handleProfileUpdate,
  handleNavigate,
  handlenavigateatio,
  LinkFile,
  showYearPopup,
  setShowYearPopup,
  financialYears,
  selectedYear,
  setSelectedYear,
  handleYearSelection,
  handleUpdateProfile,
  loading
}) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <style>
        {`
          @keyframes shimmer {
            0% { background-position: -200% 0; }
            100% { background-position: 200% 0; }
          }
          
          .shimmer-button-green {
            background: linear-gradient(90deg, #059669, #10b981, #059669) !important;
            background-size: 200% 100% !important;
            animation: shimmer 2s infinite !important;
          }
          
          .shimmer-button-purple {
            background: linear-gradient(90deg, #7c3aed, #ec4899, #7c3aed) !important;
            background-size: 200% 100% !important;
            animation: shimmer 2s infinite !important;
          }
          
          .shimmer-button-orange {
            background: linear-gradient(90deg, #ea580c, #dc2626, #ea580c) !important;
            background-size: 200% 100% !important;
            animation: shimmer 2s infinite !important;
          }
          
          .shimmer-button-blue {
            background: linear-gradient(90deg, #2563eb, #7c3aed, #2563eb) !important;
            background-size: 200% 100% !important;
            animation: shimmer 2s infinite !important;
          }
          
          .shimmer-button-teal {
            background: linear-gradient(90deg, #0d9488, #14b8a6, #0d9488) !important;
            background-size: 200% 100% !important;
            animation: shimmer 2s infinite !important;
          }
        `}
      </style>
      <div className="max-w-6xl mx-auto p-4 sm:p-6">
        {/* Header Section */}


        {/* Main ITR Filing Section */}
        <div className="bg-white rounded-2xl shadow-xl  sm:p-2 mb-4 sm:mb-4 border border-gray-100">
          {/* Automatic Section */}
          <div className="">
            <div className="flex flex-col sm:flex-row items-start sm:items-center mb-2 sm:mb-2 gap-3 sm:gap-0">
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-r from-green-500 to-emerald-500 rounded-xl flex items-center justify-center sm:mr-4">
                <Sparkle className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
              </div>
              <div>
                <h2 className="text-xl sm:text-2xl font-bold text-gray-800">Automatic Detection</h2>
                <p className="text-gray-600 text-sm sm:text-base"> ITR selection for hassle-free filing</p>
              </div>
            </div>

            <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl p-2 sm:p-2 border border-green-200">
              <div className="flex flex-col lg:flex-row items-start lg:items-center gap-4 lg:gap-6">
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-800 mb-2 text-[20px]">Smart ITR Detection</h3>
                  <p className="text-gray-600 mb-4 text-[14px] ">
                    Our intelligent system analyzes your income sources and automatically selects the right ITR form for
                    you.
                  </p>
                  <p className='text-gray-600 mb-4 text-sm sm:text-base font-bold'>
                    Looking to file ITR-3 or ITR-4?<br />
                    Click 'Proceed Automatically' to get started with our filing service.
                  </p>
                  <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2 sm:gap-4 text-xs sm:text-sm text-gray-600 mb-4">
                    <div className="flex items-center">
                      <CheckCircle className="w-3 h-3 sm:w-4 sm:h-4 text-green-500 mr-1" />
                      <span>99% Accuracy</span>
                    </div>
                    <div className="flex items-center">
                      <Clock className="w-3 h-3 sm:w-4 sm:h-4 text-green-500 mr-1" />
                      <span>Save 80% Time</span>
                    </div>
                    <div className="flex items-center">
                      <Shield className="w-3 h-3 sm:w-4 sm:h-4 text-green-500 mr-1" />
                      <span>Secure Process</span>
                    </div>
                  </div>
                </div>
                <div className="w-full lg:w-auto">
                  <button
                    onClick={() => handleNavigate("itrsteps", "itrsteps")}
                    className="group relative shimmer-button-green text-white px-6 sm:px-8 py-2 sm:py-3 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl flex items-center justify-center overflow-hidden w-full lg:w-auto text-sm sm:text-base"
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
                    <span className="relative z-10">Proceed Automatically</span>
                    <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 ml-2 group-hover:translate-x-1 transition-transform relative z-10" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Manual Section */}
        <div className="mb-12  shadow-sm rounded-sm p-2">
          <div className="flex items-center mb-6">
            <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-xl flex items-center justify-center mr-4">
              <Calculator className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-800">Manual Selection</h2>
              <p className="text-gray-600">Choose your ITR form if you know which one to file</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {LinkFile.map((item, index) => (
              <div key={index} className="group">
                <div className="bg-gradient-to-r from-green-50 to-emerald-50  rounded-xl p-3 border border-green-200 transition-all duration-300 hover:shadow-lg cursor-pointer transform hover:-translate-y-1">
                  <div className="flex items-center justify-center mb-3">
                    <h3 className="font-bold text-gray-800 text-lg text-center">{item.name}</h3>
                  </div>
                  <p className="text-gray-600  mb-4">{item.description}</p>
                  <button onClick={() => handlenavigateatio(item?.Link)} className="group relative shimmer-button-green text-white px-6 sm:px-8 py-2 sm:py-3 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl flex items-center justify-center overflow-hidden w-full lg:w-auto text-sm sm:text-base mx-auto cursor-pointer">
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-blue-100 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
                    <span className="relative z-10 text-[12px]">{item.label}</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Services Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-6 border border-purple-200 hover:shadow-lg transition-all duration-300 group">
            <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl flex items-center justify-center mb-4">
              <FileText className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">ITR-U</h3>
            <p className="text-gray-600 mb-4 text-[14px]">
              File your updated tax return with ITR-U for corrections and amendments.
            </p>
            <button
              onClick={() => handleNavigate("itrsteps", "itru")}
              className="group relative w-full shimmer-button-purple text-white px-4 py-2 rounded-lg font-medium transition-all duration-300 transform group-hover:scale-105 overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
              <span className="relative z-10">Proceed with ITR-U</span>
            </button>
          </div>

          <div className="bg-gradient-to-br from-green-50 to-teal-50 rounded-xl p-6 border border-green-200 hover:shadow-lg transition-all duration-300 group">
            <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-teal-500 rounded-xl flex items-center justify-center mb-4">
              <User2Icon className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">Expert Consultancy</h3>
            <p className="text-gray-600 mb-4 text-[14px]">
              Get personalized advice and recommendations from certified tax experts.
            </p>
            <button
              onClick={() => handleNavigate("itrsteps", "consultancy")}
              className="group relative w-full shimmer-button-teal text-white px-4 py-2 rounded-lg font-medium transition-all duration-300 transform group-hover:scale-105 overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
              <span className="relative z-10">Get Expert Help</span>
            </button>
          </div>

          <div className="bg-gradient-to-br from-orange-50 to-red-50 rounded-xl p-6 border border-orange-200 hover:shadow-lg transition-all duration-300 group">
            <div className="w-12 h-12 bg-gradient-to-r from-orange-500 to-red-500 rounded-xl flex items-center justify-center mb-4">
              <Settings className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">Other Services</h3>
            <p className="text-gray-600 mb-4 text-[14px]">
              Explore additional tax services including GST filing and business registration.
            </p>
            <button
              onClick={() => handleNavigate("itrsteps", "otherservices")}
              className="group relative w-full shimmer-button-orange text-white px-4 py-2 rounded-lg font-medium transition-all duration-300 transform group-hover:scale-105 overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
              <span className="relative z-10">View All Services</span>
            </button>
          </div>
        </div>
      </div>

      {/* Profile Information Section */}


      {/* Year Selection Popup */}
      {
        showYearPopup && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-2xl p-8 max-w-md w-full shadow-2xl transform transition-all duration-300 scale-100">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center">
                  <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-500 rounded-xl flex items-center justify-center mr-3">
                    <Calendar className="w-5 h-5 text-white" />
                  </div>
                  <h2 className="text-xl font-bold text-gray-800">Select Assessment Year</h2>
                </div>
                <button
                  onClick={() => setShowYearPopup(false)}
                  className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <X className="w-5 h-5 text-gray-500" />
                </button>
              </div>

              <div className="space-y-3 mb-8">
                {financialYears.map((year) => (
                  <label
                    key={year}
                    className="flex items-center p-3 border border-gray-200 rounded-xl hover:bg-blue-50 hover:border-blue-300 cursor-pointer transition-all duration-300"
                  >
                    <input
                      type="radio"
                      name="financialYear"
                      value={year}
                      checked={selectedYear === year}
                      onChange={() => setSelectedYear(year)}
                      className="mr-3 text-blue-600 focus:ring-blue-500"
                    />
                    <span className="text-gray-700 font-medium">{year}</span>
                  </label>
                ))}
              </div>

              <div className="flex space-x-3">
                <button
                  onClick={() => setShowYearPopup(false)}
                  className="flex-1 px-4 py-3 border border-gray-300 rounded-xl text-gray-700 font-medium hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleYearSelection}
                  disabled={!selectedYear}
                  className={`group relative flex-1 px-4 py-3 rounded-xl text-white font-medium transition-all duration-300 overflow-hidden ${selectedYear
                    ? "shimmer-button-blue transform hover:scale-105"
                    : "bg-gray-300 cursor-not-allowed"
                    }`}
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
                  <span className="relative z-10">Continue</span>
                </button>
              </div>
            </div>
          </div>
        )
      }
    </div >
  );
});
const DashboardProfile = ({
  profile,
  handleProfileUpdate,
  handleNavigate,
  handlenavigateatio,
  LinkFile,
  showYearPopup,
  setShowYearPopup,
  financialYears,
  selectedYear,
  setSelectedYear,
  handleYearSelection,

}) => {
  const [loading, setLoading] = useState(false);

  const handleUpdateProfile = async () => {
    setLoading(true);
    try {
      const userId = localStorage.getItem('userId')
      const accessToken = getStorageValue('accessToken');
      console.log(accessToken, 'accessToken')
      if (!accessToken) {
        toast.error("User not authenticated.");
        setLoading(false);
        return;
      }

      const res = await axios.put(
        `${BaseUrl}api/v1/users/customer/updateMyProfile/${userId}`,
        {
          "fullName": profile?.name,
          "email": profile?.email,
          "mobileNumber": profile?.phone,
        },
        {
          headers: {
            Authorization: `Bearer ${accessToken}`
          }
        }
      );

      toast.success("Profile updated successfully!");
    } catch (err) {
      toast.error("Failed to update profile. Please try again.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>

      <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
        <div className="flex items-center mb-8">
          <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-500 rounded-xl flex items-center justify-center mr-4">
            <User className="w-6 h-6 text-white" />
          </div>
          <div>
            <h3 className="text-2xl font-bold text-gray-800">Profile Information</h3>
            <p className="text-gray-600">Keep your profile updated for seamless tax filing experience</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="flex items-center text-sm font-semibold text-gray-700 mb-2">
              <User size={16} className="mr-2 text-blue-500" />
              Full Name
            </label>
            <input
              type="text"
              value={profile.name}
              onChange={(e) => handleProfileUpdate("name", e.target.value)}
              placeholder="Enter your full name"
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 bg-gray-50 focus:bg-white"
            />
          </div>

          <div className="space-y-2">
            <label className="flex items-center text-sm font-semibold text-gray-700 mb-2">
              <Mail size={16} className="mr-2 text-blue-500" />
              Email Address
            </label>
            <input
              disabled
              type="email"
              value={profile.email}
              onChange={(e) => handleProfileUpdate("email", e.target.value)}
              placeholder="Enter your email address"
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 bg-gray-50 focus:bg-white"
            />
          </div>

          <div className="space-y-2">
            <label className="flex items-center text-sm font-semibold text-gray-700 mb-2">
              <Phone size={16} className="mr-2 text-blue-500" />
              Phone Number
            </label>
            <input
              type="tel"
              value={profile.phone}
              onChange={(e) => handleProfileUpdate("phone", e.target.value)}
              placeholder="Enter your phone number"
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 bg-gray-50 focus:bg-white"
            />
          </div>
          <div className="space-y-2">
            <label className="flex items-center text-sm font-semibold text-gray-700 mb-2">
              <User2 size={16} className="mr-2 text-blue-500" />
              Referral Code
            </label>
            <input
              type="tel"
              value={profile.referralCode}
              disabled={true}
              onChange={(e) => handleProfileUpdate("phone", e.target.value)}
              placeholder="Referral Code"
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 bg-gray-50 focus:bg-white"
            />
          </div>

          {/* <div className="space-y-2">
              <label className="flex items-center text-sm font-semibold text-gray-700 mb-2">
                <Award size={16} className="mr-2 text-blue-500" />
                Professional Status
              </label>
              <select className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 bg-gray-50 focus:bg-white">
                <option>Select your status</option>
                <option>Salaried Employee</option>
                <option>Business Owner</option>
                <option>Freelancer</option>
                <option>Retired</option>
              </select>
            </div> */}

          {/* <div className="md:col-span-2 space-y-2">
              <label className="flex items-center text-sm font-semibold text-gray-700 mb-2">
                <FileText size={16} className="mr-2 text-blue-500" />
                Additional Information
              </label>
              <textarea
                value={profile.description}
                onChange={(e) => handleProfileUpdate("description", e.target.value)}
                rows={4}
                placeholder="Any additional information about your tax situation..."
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 bg-gray-50 focus:bg-white resize-none"
              />
            </div> */}
        </div>

        <div className="flex justify-end mt-8">
          <button
            className="group relative shimmer-button-blue text-black px-8 py-3 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl flex items-center disabled:opacity-50 disabled:cursor-not-allowed overflow-hidden"
            onClick={handleUpdateProfile}
            disabled={loading}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
            <div className="relative z-10 flex items-center">
              {loading ? (
                <Loader2 className="w-5 h-5 mr-2 animate-spin" />
              ) : (
                <CheckCircle className="w-5 h-5 mr-2" />
              )}
              {loading ? "Updating..." : "Update Profile"}
            </div>
          </button>
        </div>
      </div>
    </>
  )
}
const DocumentsTab = ({ documents, handleFileUpload, handleViewDocument, loadingDocuments }) => (
  <div className="max-w-4xl mx-auto">
    <div className="bg-white rounded-lg shadow-md p-6">
      <h3 className="text-2xl font-bold text-gray-800 mb-6">Document Management</h3>

      {loadingDocuments ? (
        <div className="flex items-center justify-center py-12">
          <Loader2 className="animate-spin h-8 w-8 text-blue-600 mr-3" />
          <span className="text-gray-600">Loading documents...</span>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
          {documents.map((doc, index) => {
            const getIcon = (docName) => {
              if (docName.includes('Aadhaar')) return <CreditCard className="text-blue-500" size={24} />;
              if (docName.includes('PAN')) return <CreditCard className="text-green-500" size={24} />;
              if (docName.includes('GST')) return <Building className="text-purple-500" size={24} />;
              if (docName.includes('Bank')) return <Banknote className="text-orange-500" size={24} />;
              return <FileText className="text-gray-500" size={24} />;
            };

            return (
              <div key={index} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center">
                    {getIcon(doc.name)}
                    <h4 className="ml-3 font-medium text-gray-800">{doc.name}</h4>
                  </div>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${doc.uploaded
                    ? 'bg-green-100 text-green-800'
                    : 'bg-red-100 text-red-800'
                    }`}>
                    {doc.uploaded ? 'Uploaded' : 'Pending'}
                  </span>
                </div>

                {doc.uploaded && doc.uploadedAt && (
                  <div className="mb-3 text-xs text-gray-500">
                    Uploaded: {new Date(doc.uploadedAt).toLocaleDateString()}
                  </div>
                )}

                <div className="space-y-2">
                  <input
                    type="file"
                    onChange={(e) => handleFileUpload(index, e.target.files[0])}
                    className="w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
                    accept=".pdf,.jpg,.jpeg,.png"
                  />
                  {doc.uploaded && doc.filePath && (
                    <button
                      onClick={() => handleViewDocument(doc.filePath)}
                      className="flex items-center text-blue-600 hover:text-blue-800 text-sm transition-colors"
                    >
                      <Eye size={16} className="mr-1" />
                      View Document
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  </div>
);

const DraftsTab = ({ applications, loadingApplications }) => {
  const [files, setFiles] = useState([]);
  const [showFilesModal, setShowFilesModal] = useState(false);
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [selectedApplicationId, setSelectedApplicationId] = useState(null);
  const [selectedApplication, setSelectedApplication] = useState(null);
  const accessToken = getStorageValue('accessToken');

  const [applicationIdnew, setapplicationId] = useState()

  // Document structure based on ITR types
  const defaultDocuments = {
    itr1: {
      categories: [
        "Income from Salary",
        "Income from House Property",
        "Capital Gain of 1.25 Lacs",
        "Other Source Income",
        "Agriculture Income",
        "Deduction"
      ],
      documents: {
        "Income from Salary": ["Form 16", "Salary Slips"],
        "Income from House Property": [
          "Rent Agreement (if let-out)",
          "Rent Receipts",
          "Home Loan Interest Certificate",
          "Municipal Tax Receipts"
        ],
        "Capital Gain of 1.25 Lacs": ["Capital Gain Report from broker/MF", "Profit and Loss Statement"],
        "Other Source Income": [
          "Bank Interest Certificates (Savings, FD)",
          "Dividend Statements (Mutual Fund, Equity)",
          "Pension slip if applicable"
        ],
        "Agriculture Income": ["Land Ownership Proof", "Sale Receipts of produce or crops (if available)"],
        "Deduction": [
          "80C: LIC Premium Receipts, PPF, ELSS, NSC, Tuition Fee Receipts, Home Loan Principal Certificate",
          "80D: Health Insurance Premium Receipts",
          "80G: Donation Receipts with 80G Certificate",
          "80TTA: Savings Bank Interest Statement",
          "80CCD(1B): NPS Contribution Proof"
        ]
      }
    },
    itr2: {
      categories: [
        "Director or Partner",
        "Unlisted equity Shares",
        "Income from Salary",
        "House Property",
        "Foreign Capital Gain or Foreign Assets",
        "Indian Capital Gain",
        "Other Source Income",
        "Agriculture Income",
        "Deduction"
      ],
      documents: {
        "Director or Partner": [
          "Director Identification Number (DIN)",
          "Company Name & PAN",
          "Partnership Deed",
          "Profit/Loss Sharing Ratio",
          "Capital A/c Statement (from firm)"
        ],
        "Unlisted equity Shares": [
          "Shareholding Register or Company Allotment Letter",
          "Purchase/Sale Agreement",
          "Valuation Report (if applicable)"
        ],
        "Income from Salary": ["Form 16", "Salary Slips"],
        "House Property": [
          "Rent Agreement (if rented)",
          "Rental Receipts",
          "Municipal Tax Receipts",
          "Home Loan Interest Certificate"
        ],
        "Foreign Capital Gain or Foreign Assets": [
          "Sale Agreement of foreign assets",
          "Bank Advice / Wire Transfer Proof",
          "Foreign Broker Notes",
          "Form 67 (for DTAA)",
          "Foreign Tax Return or Tax Paid Certificate",
          "Schedule FA Details (asset type, country, income)"
        ],
        "Indian Capital Gain": [
          "Capital Gain Report from broker/MF",
          "Profit and Loss Statement",
          "For Property - Sale and Purchase deed of Property"
        ],
        "Other Source Income": [
          "Bank Interest Certificates (FD, Savings)",
          "Dividend Statement",
          "Pension Receipts",
          "Gift Deed (if received)",
          "Family Pension Proof"
        ],
        "Agriculture Income": [
          "Land Ownership Documents",
          "Crop Sale Receipts",
          "Krishi Mandi Bills",
          "Location & size of land"
        ],
        "Deduction": [
          "80C: LIC Premiums, PPF, ELSS, NSC, Tuition Fees, etc.",
          "80D: Health Insurance Receipt",
          "80G: Donation Receipts with 80G Certificate",
          "80E: Education Loan Interest Certificate",
          "80CCD/NPS, 80TTA, etc.: Relevant statements and receipts"
        ]
      }
    },
    itr3: {
      categories: [
        "Director or Partner",
        "Unlisted equity Shares",
        "Income from Salary",
        "House Property",
        "Foreign Capital Gain or Foreign Assets",
        "Indian Capital Gain",
        "Professional Income",
        "Business Income",
        "Intraday Trading",
        "Futures and Option Trading",
        "Other Source Income",
        "Agriculture Income",
        "Deduction"
      ],
      documents: {
        "Director or Partner": [
          "Director Identification Number (DIN)",
          "Company Name & PAN",
          "Board Resolution (if applicable)"
        ],
        "Unlisted equity Shares": [
          "Shareholding Register or Statement",
          "Purchase/Sale Agreement",
          "Valuation Report (if applicable)"
        ],
        "Income from Salary": [
          "Form 16",
          "Salary Slips",
          "Employment Contract (if applicable)",
          "26AS Statement"
        ],
        "House Property": [
          "Rent Agreement",
          "Rent Receipts",
          "Interest Certificate on Home Loan",
          "Municipal Tax Receipts"
        ],
        "Foreign Capital Gain or Foreign Assets": [
          "Sale Agreement of foreign assets",
          "Broker Contract Notes",
          "Bank Advice",
          "Form 67",
          "Foreign Tax Return"
        ],
        "Indian Capital Gain": [
          "Purchase & Sale Deeds",
          "Demat Statement",
          "Broker Contract Notes",
          "Capital Gain Statement"
        ],
        "Professional Income": [
          "Invoices Raised",
          "Bank Statements",
          "Expense Proofs",
          "26AS",
          "Books of Account (if audited)"
        ],
        "Business Income": [
          "Profit & Loss Statement",
          "Balance Sheet",
          "Bank Statements",
          "Purchase/Sale Invoices",
          "GST Returns (if applicable)"
        ],
        "Intraday Trading": [
          "Brokerage Statements",
          "Contract Notes",
          "Demat Account Statement",
          "Profit/Loss Statement"
        ],
        "Futures and Option Trading": [
          "Brokerage Statements",
          "Contract Notes",
          "Demat Account Statement",
          "Derivative Trading Report"
        ],
        "Other Source Income": [
          "Interest Certificates",
          "Dividend Statements",
          "Pension Documents (if applicable)"
        ],
        "Agriculture Income": [
          "Land Ownership Proof",
          "Crop Sale Receipts",
          "Expense Records"
        ],
        "Deduction": [
          "Investment Proofs (LIC, PPF, etc.)",
          "Medical Insurance Premium Receipts",
          "Education Loan Interest Certificate",
          "Donation Receipts with 80G Certificate"
        ]
      }
    },
    itr4: {
      categories: [
        "Salary",
        "Income from House Property",
        "Capital Gain upto 1.25 Lacs",
        "Presumptive Income 44AD/44AE/44ADA",
        "44AD: Business Income",
        "44AE: Transporters",
        "44ADA: Professional Income",
        "Other Source Income",
        "Agriculture Income",
        "Deductions (Chapter VI-A)"
      ],
      documents: {
        "Salary": [
          "Form 16",
          "Salary Slips",
          "Employment Contract (optional)",
          "Form 26AS for TDS verification"
        ],
        "Income from House Property": [
          "Rent Agreement (if let out)",
          "Rent Receipts",
          "Municipal Tax Receipts",
          "Interest Certificate on Home Loan"
        ],
        "Capital Gain upto 1.25 Lacs": [
          "Capital Gain Report from broker/MF",
          "Profit and Loss Statement",
          "Purchase/Sale Documents"
        ],
        "Presumptive Income 44AD/44AE/44ADA": [
          "Sales Register or Turnover Summary",
          "Bank Statements",
          "Invoices (optional)",
          "GST Returns (if registered)",
          "Declaration opting for presumptive scheme"
        ],
        "44AD: Business Income": [
          "Sales Register or Turnover Summary",
          "Bank Statements",
          "Invoices (optional)",
          "GST Returns (if registered)"
        ],
        "44AE: Transporters": [
          "RC Book copy",
          "Number of vehicles owned",
          "Proof of ownership",
          "Trip Sheets/Log Books (optional)"
        ],
        "44ADA: Professional Income": [
          "Invoices raised",
          "Payment receipts or bank credits",
          "26AS for TDS",
          "Declaration under 44ADA"
        ],
        "Other Source Income": [
          "Bank Statements",
          "Interest Certificates (Savings A/c, FD, etc.)",
          "Dividend Statement",
          "Pension Receipts (if applicable)"
        ],
        "Agriculture Income": [
          "Land Ownership Proof",
          "Crop Sale Receipts (if available)",
          "Expense Records"
        ],
        "Deduction": [
          "Section 80C: LIC Premiums, ELSS, PPF, NSC, Tuition Fee Receipts, etc.",
          "Section 80D: Health Insurance Premium Receipts",
          "Section 80G: Donation Receipts with 80G Certificate",
          "Section 80TTA: Bank Interest Statement",
          "Section 80E, 80CCD, etc.: Education Loan Interest Certificate, NPS Statement"
        ]
      }
    }
  };

  // Function to get ITR type from detectedITRForm
  const getITRType = (detectedITRForm) => {
    if (!detectedITRForm) return 'itr1';

    const itrType = detectedITRForm.toLowerCase();
    if (itrType.includes('itr1')) return 'itr1';
    if (itrType.includes('itr2')) return 'itr2';
    if (itrType.includes('itr3')) return 'itr3';
    if (itrType.includes('itr4')) return 'itr4';

    return 'itr1'; // default
  };

  // Function to get documents for specific ITR type
  const getDocumentsForITR = (detectedITRForm) => {
    const itrType = getITRType(detectedITRForm);
    return defaultDocuments[itrType] || defaultDocuments.itr1;
  };

  const handleViewFiles = async (applicationId) => {
    try {
      if (!accessToken) {
        toast.error("Authentication required. Please login again.");
        return;
      }
      const res = await axios.get(`${BaseUrl}api/v1/application-files/getAllFilesByApplicationId/${applicationId}`, {
        headers: { Authorization: `Bearer ${accessToken}` }
      });

      console.log(res.data, 'res.data res.data ')
      setFiles(res.data || []);
      setapplicationId(applicationId)
      setShowFilesModal(true);
    } catch (err) {
      console.log(err, 'err')
      if (err.response?.status === 401) {
        toast.error('Authentication failed. Please login again.');
      } else {
        toast.error('Failed to fetch files');
      }
      setFiles([]);
    }
  };

  const handleUploadFile = (application) => {
    setSelectedApplicationId(application.appId);
    setSelectedApplication(application);
    setShowUploadModal(true);
  };
  console.log(files, 'files')

  return (
    <div className="max-w-6xl mx-auto">
      <FilesModal
        files={files}
        applicationIdnew={applicationIdnew}
        open={showFilesModal}
        onClose={() => setShowFilesModal(false)}
      />
      <UploadFileModal
        isOpen={showUploadModal}
        onClose={() => setShowUploadModal(false)}
        applicationId={selectedApplicationId}
        selectedApplication={selectedApplication}
        documentsForITR={selectedApplication ? getDocumentsForITR(selectedApplication.detectedITRForm) : null}
      />
      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200">
          <h3 className="text-2xl font-bold text-gray-800">ITR Applications</h3>
        </div>

        {loadingApplications ? (
          <div className="p-8 text-center">
            <div className="inline-flex items-center">
              <Loader2 className="animate-spin h-6 w-6 text-blue-600 mr-2" />
              <span className="text-gray-600">Loading applications...</span>
            </div>
          </div>
        ) : applications.length === 0 ? (
          <div className="p-8 text-center">
            <FileText className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No applications found</h3>
            <p className="text-gray-600">You haven't created any ITR applications yet.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">App ID</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Customer Type</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Filing Year</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">ITR Form</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Plan Type</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Amount</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Files</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {Array.isArray(applications) && applications.map((app) => (
                  <tr key={app.appId} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{app.appId}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{app.customerType}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{app.filingYear}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{app.detectedITRForm}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 capitalize">{app.planType}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">₹{app.amount}</td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${app.status === 'PENDING' ? 'bg-yellow-100 text-yellow-800' :
                        app.status === 'COMPLETED' ? 'bg-green-100 text-green-800' :
                          app.status === 'IN_PROGRESS' ? 'bg-blue-100 text-blue-800' :
                            'bg-gray-100 text-gray-800'
                        }`}>
                        {app.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {app?.totalApplicationFilesCount || 0} files
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <div className="flex items-center space-x-2">
                        <button
                          className="text-blue-600 hover:text-blue-800 p-1 hover:bg-blue-50 rounded"
                          onClick={() => handleViewFiles(app.appId)}
                          title="View Files"
                        >
                          <Eye size={16} />
                        </button>
                        <button
                          className="text-green-600 hover:text-green-800 p-1 hover:bg-green-50 rounded"
                          onClick={() => handleUploadFile(app)}
                          title="Upload File"
                        >
                          <Upload size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>


    </div>
  );
};
const Wallet = ({ showBalance, setShowBalance, transactions, profile }) => {
  const [walletBalance, setWalletBalance] = useState(0);
  const [loadingBalance, setLoadingBalance] = useState(true);
  const [walletTransactions, setWalletTransactions] = useState([]);
  const [loadingTransactions, setLoadingTransactions] = useState(true);
  const rewardPerReferral = 300;
  const totalReward = transactions.length * rewardPerReferral;

  // Fetch wallet balance from API
  const fetchWalletBalance = async () => {
    try {
      setLoadingBalance(true);
      const accessToken = getStorageValue('accessToken');
      const userId = localStorage.getItem('userId');

      if (!accessToken || !userId) {
        toast.error("Authentication required. Please login again.");
        return;
      }

      const response = await axios.get(
        `${BaseUrl}api/v1/wallet/getMyWalletBalance?userId=${userId}`,
        {
          headers: {
            Authorization: `Bearer ${accessToken}`
          }
        }
      );
      console.log(response, 'responseresponse')

      // Ensure walletBalance is a number
      const balance = response.data?.data;
      if (typeof balance === 'number') {
        setWalletBalance(balance);
      } else if (typeof balance === 'string') {
        setWalletBalance(parseFloat(balance) || 0);
      } else {
        setWalletBalance(0);
      }
    } catch (error) {
      console.error('Failed to fetch wallet balance:', error);
      toast.error("Failed to load wallet balance");
      setWalletBalance(0);
    } finally {
      setLoadingBalance(false);
    }
  };

  // Fetch wallet transactions from API
  const fetchWalletTransactions = async () => {
    try {
      setLoadingTransactions(true);
      const accessToken = getStorageValue('accessToken');
      const userId = localStorage.getItem('userId');

      if (!accessToken || !userId) {
        toast.error("Authentication required. Please login again.");
        return;
      }

      const response = await axios.get(
        `${BaseUrl}api/v1/wallet/getMyFilteredWalletTransactions?customerId=${userId}`,
        {
          headers: {
            Authorization: `Bearer ${accessToken}`
          }
        }
      );

      console.log('Wallet transactions response:', response.data);
      setWalletTransactions(response.data?.data?.content || []);
    } catch (error) {
      console.error('Failed to fetch wallet transactions:', error);
      toast.error("Failed to load wallet transactions");
      setWalletTransactions([]);
    } finally {
      setLoadingTransactions(false);
    }
  };

  useEffect(() => {
    fetchWalletBalance();
    fetchWalletTransactions();
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between max-w-md ">
          <h1 className="text-2xl font-bold text-gray-900">My Wallet</h1>
          <Button variant="ghost" size="icon">
            <MoreHorizontal className="h-5 w-5" />
          </Button>
        </div>

        {/* Balance Card */}
        <Card className="bg-gradient-to-r from-blue-600 to-purple-600 text-white max-w-md ">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <span className="text-blue-100">Wallet Balance</span>
              {loadingBalance && (
                <Loader2 className="h-4 w-4 animate-spin text-blue-100" />
              )}
            </div>

            <div className="text-3xl font-bold mb-2">
              {loadingBalance ? (
                <div className="flex items-center">
                  <Loader2 className="h-6 w-6 animate-spin mr-2" />
                  Loading...
                </div>
              ) : (
                `₹${(Number(walletBalance) || 0).toFixed(2)}`
              )}
            </div>
            <div className="text-blue-100 text-sm flex items-center gap-2">
              Your Referral Code: {profile?.referralCode}
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Info className="h-4 w-4 cursor-help" />
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>On each referral get 10% of their 1st tax filing</p>
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
            </div>

          </CardContent>
        </Card>

        {/* Quick Actions */}
        {/* <div className="grid grid-cols-3 gap-4">
          <Button
            className="group relative flex flex-col items-center gap-2 h-20 shimmer-button-green overflow-hidden"
            onClick={() => {
              fetchWalletBalance();
              fetchWalletTransactions();
            }}
            disabled={loadingBalance || loadingTransactions}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
            <div className="relative z-10 flex flex-col items-center gap-2">
              {loadingBalance || loadingTransactions ? (
                <Loader2 className="h-5 w-5 animate-spin" />
              ) : (
                <ArrowDownLeft className="h-5 w-5" />
              )}
              <span className="text-sm">{loadingBalance || loadingTransactions ? 'Refreshing...' : 'Refresh'}</span>
            </div>
          </Button>
        </div> */}

        {/* Recent Transactions */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Transactions</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {loadingTransactions ? (
              <div className="flex items-center justify-center py-4">
                <Loader2 className="animate-spin h-5 w-5 text-blue-600 mr-2" />
                <span className="text-gray-600">Loading transactions...</span>
              </div>
            ) : walletTransactions.length === 0 ? (
              <div className="text-center py-4">
                <p className="text-gray-500">No transactions found</p>
              </div>
            ) : (
              walletTransactions.map((transaction) => {
                // Convert transaction date array to readable format
                const [year, month, day, hour, minute, second] = transaction.transactionDate;
                const transactionDate = new Date(year, month - 1, day, hour, minute, second);
                const formattedDate = transactionDate.toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: '2-digit',
                  day: '2-digit'
                });
                const formattedTime = transactionDate.toLocaleTimeString('en-US', {
                  hour: '2-digit',
                  minute: '2-digit',
                  hour12: true
                });

                const isCredit = transaction.transactionFlowType === "CREDIT";
                const transactionType = transaction.transactionType;

                return (
                  <div key={transaction.transactionId} className="flex items-center gap-3">
                    <div
                      className={`p-2 rounded-full ${isCredit ? "bg-green-100 text-green-600" : "bg-red-100 text-red-600"}`}
                    >
                      {isCredit ? (
                        <ArrowDownLeft className="h-4 w-4" />
                      ) : (
                        <ArrowUpRight className="h-4 w-4" />
                      )}
                    </div>
                    <div className="flex-1">
                      <div className="font-medium text-sm">{transaction.description}</div>
                      <div className="text-xs text-gray-500">
                        {formattedDate} • {formattedTime}
                      </div>
                      <div className="text-xs text-gray-400 capitalize">
                        {transactionType.replace('_', ' ').toLowerCase()}
                      </div>
                    </div>
                    <div className={`font-medium ${isCredit ? "text-green-600" : "text-red-600"}`}>
                      {isCredit ? "+" : "-"}₹{transaction.amount.toFixed(2)}
                    </div>
                  </div>
                );
              })
            )}
          </CardContent>
        </Card>

        {/* Bottom Navigation */}
      </div>
    </div>
  );
};

const HelpTab = () => (
  <div className="max-w-4xl mx-auto">
    <div className="bg-white rounded-lg shadow-md p-6">
      <h3 className="text-2xl font-bold text-gray-800 mb-6">Help & Support</h3>
      <EnquiryForm />
    </div>
  </div>
);

const TaxFileDashboard = () => {
  const [showBalance, setShowBalance] = useState(true)
  const [showYearPopup, setShowYearPopup] = useState(false);
  const [selectedYear, setSelectedYear] = useState('');
  const navigate = useNavigate()

  const transactions = [
    {
      id: 1,
      type: "received",
      amount: 250.0,
      description: "Payment from John Doe",
      date: "2024-01-15",
      time: "2:30 PM",
    },
    {
      id: 2,
      type: "sent",
      amount: 89.5,
      description: "Coffee Shop Payment",
      date: "2024-01-15",
      time: "10:15 AM",
    },
    {
      id: 3,
      type: "received",
      amount: 1200.0,
      description: "Salary Deposit",
      date: "2024-01-14",
      time: "9:00 AM",
    },
    {
      id: 4,
      type: "sent",
      amount: 45.0,
      description: "Uber Ride",
      date: "2024-01-13",
      time: "6:45 PM",
    },
  ]

  const cards = [
    {
      id: 1,
      type: "Visa",
      last4: "4532",
      balance: 2450.8,
    },
    {
      id: 2,
      type: "Mastercard",
      last4: "8901",
      balance: 1890.25,
    },
  ]
  const [activeTab, setActiveTab] = useState('Dashboard');
  const [profileData, setUserData] = useState()
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [applications, setApplications] = useState([]);
  const [loadingApplications, setLoadingApplications] = useState(false);
  const [profile, setProfile] = useState({
    name: '',
    email: '',
    phone: '',
    description: '',
    referralCode: ""
  });

  // Scroll to top when tab changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activeTab]);
  useEffect(() => {
    setProfile({
      name: profileData?.fullName,
      email: profileData?.email,
      phone: profileData?.mobileNumber,
      referralCode: profileData?.customerOwnReferralCode
    })
  }, [profileData])

  const LinkFile = [
    {
      Link: 'Salary_House Property_Other Source(ITR1)',
      label: "1.Salary 2.House Property 3.Other Source(ITR1)",
      name: "ITR1"

    },
    {
      Link: 'Salary_HouseProperty_Capital Gain_Other Source(ITR2)',
      label: "1.Salary 2.HouseProperty 3.Capital Gain 4.Other Source(ITR2)",
      name: "ITR2"

    },
    {
      Link: 'Salary_HouseProperty_ForeignCapital_OtherSource(ITR2)',
      label: "1.Salary 2.HouseProperty 3.ForeignCapital 4.OtherSource(ITR2)",
      name: "ITR2"

    },
    {
      Link: 'Salary_HouseProperty_CapitalGain(Indian_Foreign)_OtherSource(ITR2)',
      label: "1.Salary 2.HouseProperty 3.CapitalGain(Indian Foreign) 4.OtherSource(ITR2)",
      name: "ITR2"

    }
  ]
  const id = localStorage.getItem('userId')

  // Fetch applications data
  const fetchApplications = async () => {
    try {
      const accessToken = getStorageValue('accessToken');
      if (!accessToken) {
        toast.error("User not authenticated.");
        return;
      }

      setLoadingApplications(true);
      const response = await axios.get(
        `${BaseUrl}api/v1/applications/getApplicationsByCustomerId/${id}`,
        {
          headers: {
            Authorization: `Bearer ${accessToken}`
          }
        }
      );

      setApplications(response?.data?.data || []);
      console.log('Applications data:', response.data?.data);
    } catch (error) {
      console.error('Failed to fetch applications:', error.response?.data || error.message);
      toast.error("Failed to load applications");
    } finally {
      setLoadingApplications(false);
    }
  };

  useEffect(() => {
    const loginUser = async () => {
      try {
        const accessToken = getStorageValue('accessToken');
        console.log(accessToken, 'accessToken')

        if (!accessToken) {
          console.error("Access token not found.");
          return;
        }

        const response = await axios.get(
          `${BaseUrl}api/v1/users/customer/myProfile/${id}`,
          {
            headers: {
              Authorization: `Bearer ${accessToken}`
            }
          }
        );
        setUserData(response?.data?.data)

        console.log('User data:', response.data);
        // You can now set this data in state or context
      } catch (error) {
        console.error('Login failed:', error.response?.data || error.message);
      }
    };

    loginUser();
    fetchApplications(); // Fetch applications when component mounts
    fetchDocuments(); // Fetch documents when component mounts
  }, []);
  const handleYearSelection = async () => {
    if (selectedYear) {
      try {
        // For testing: Use static 1 rupee amount
        const finalAmount = 1; // Static 1 rupee for testing

        // Call create-order API before navigation
        const accessToken = getStorageValue('accessToken');
        if (!accessToken) {
          toast.error("User not authenticated.");
          return;
        }

        const orderResponse = await axios.post(
          `${BaseUrl}api/razorpay/create-order`,
          {
            amount: finalAmount
          },
          {
            headers: {
              Authorization: `Bearer ${accessToken}`,
              'Content-Type': 'application/json'
            }
          }
        );

        if (!orderResponse) {
          toast.error("Failed to create payment order");
          return;
        }

        const orderId = orderResponse.data?.orderId;
        console.log('Order created for year selection:', orderId);

        if (!orderId) {
          toast.error("Invalid order ID received");
          return;
        }

        // Store order ID and selected year in localStorage
        localStorage.setItem('sidebarOrderId', orderId);
        localStorage.setItem('selectedYear', selectedYear);

        // Navigate to ITR steps
        navigate('/itrsteps', {
          state: {
            year: selectedYear,
            type: "itrsteps"
          }
        });
        setShowYearPopup(false);

      } catch (error) {
        console.error("Order creation error in year selection:", error);
        toast.error("Failed to create order. Please try again.");
      }
    }
  };

  const financialYears = [
    '2024-2025',
    '2023-2024',
    '2022-2023',
    '2021-2022',
  ];

  const [documents, setDocuments] = useState([
    { name: 'Aadhaar Card', uploaded: false, file: null, filePath: null, uploadedAt: null },
    { name: 'PAN Card', uploaded: false, file: null, filePath: null, uploadedAt: null },
    { name: 'GST Certificate', uploaded: false, file: null, filePath: null, uploadedAt: null },
    { name: 'Bank Statement', uploaded: false, file: null, filePath: null, uploadedAt: null }
  ]);
  const [loadingDocuments, setLoadingDocuments] = useState(false);

  const drafts = [
    // Applications data will be fetched from API and used instead of hardcoded drafts
  ];

  const menuItems = [
    { id: 'Dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'documents', label: 'Documents', icon: FileText },
    { id: 'drafts', label: 'Drafts', icon: Edit },
    { id: 'Wallet', label: 'Wallet', icon: Wallet2 },
    { id: 'help', label: 'Help & Support', icon: HelpCircle }
  ];

  const [loading, setLoading] = useState(false);
  const userId = localStorage.getItem('userId');

  const handleUpdateProfile = async () => {
    console.log(userId, 'profile')
    setLoading(true);
    try {
      const accessToken = getStorageValue('accessToken');
      console.log(accessToken, 'accessToken')
      if (!accessToken) {
        toast.error("User not authenticated.");
        setLoading(false);
        return;
      }

      const res = await axios.put(
        `${BaseUrl}api/v1/users/customer/updateMyProfile/${localStorage.getItem('userId')}`,
        {
          "email": profile?.email,
          "fullName": profile?.name,
          "mobileNumber": profile?.phone,
          "plainPassword": null,
          "description": "Registering a new customer for testing."
        },
        {
          headers: {
            Authorization: `Bearer ${accessToken}`
          }
        }
      );

      toast.success("Profile updated successfully!");
    } catch (err) {
      toast.error("Failed to update profile. Please try again.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleProfileUpdate = (field, value) => {
    setProfile(prev => ({ ...prev, [field]: value }));
  };

  const handleFileUpload = async (index, file) => {
    if (!file) return;

    try {
      const accessToken = getStorageValue('accessToken');
      const userId = getStorageValue('userId');

      if (!accessToken || !userId) {
        toast.error("Authentication required. Please login again.");
        return;
      }

      // Create FormData for file upload
      const formData = new FormData();
      formData.append('file', file);

      // Prepare the document data according to API specification
      const documentData = {
        docType: documents[index].name.toLowerCase().replace(/\s+/g, '_'), // Convert "Aadhaar Card" to "aadhaar_card"
        tagName: documents[index].name, // Use the original document name as tag
        userId: parseInt(userId)
      };

      formData.append('data', JSON.stringify(documentData));

      // Call the document API
      const response = await axios.post(
        `${BaseUrl}api/v1/documents/add`,
        formData,
        {
          headers: {
            'Authorization': `Bearer ${accessToken}`,
          }
        }
      );

      // Update local state on successful upload
      const updatedDocs = [...documents];
      updatedDocs[index] = {
        ...updatedDocs[index],
        uploaded: true,
        file,
        documentId: response.data?.documentId || null
      };
      setDocuments(updatedDocs);

      toast.success(`${documents[index].name} uploaded successfully!`);

      // Refresh documents from API to get the latest data
      await fetchDocuments();

    } catch (error) {
      console.error('Document upload failed:', error);
      toast.error(`Failed to upload ${documents[index].name}. Please try again.`);
    }
  };

  // Fetch documents data
  const fetchDocuments = async () => {
    try {
      setLoadingDocuments(true);
      const accessToken = getStorageValue('accessToken');
      if (!accessToken) {
        toast.error("User not authenticated.");
        return;
      }
      console.log('Full URL:', `${BaseUrl}api/v1/documents/getDocumentsByUser/${id}`);

      const response = await axios.get(
        `${BaseUrl}api/v1/documents/getDocumentsByUser/${id}`,
        {
          headers: {
            Authorization: `Bearer ${accessToken}`
          }
        }
      );

      const apiDocuments = response?.data || [];
      console.log('Documents data:', apiDocuments);

      // Update documents state with API data
      const updatedDocuments = documents.map(doc => {
        const apiDoc = apiDocuments.find(apiDoc =>
          apiDoc.tagName === doc.name ||
          apiDoc.docType === doc.name.toLowerCase().replace(/\s+/g, '_')
        );

        if (apiDoc) {
          return {
            ...doc,
            uploaded: true,
            filePath: apiDoc.filePath,
            uploadedAt: apiDoc.uploadedAt,
            documentId: apiDoc.id || null
          };
        }
        return doc;
      });

      setDocuments(updatedDocuments);
    } catch (error) {
      console.error('Failed to fetch documents:', error);
      console.error('Error response:', error.response);
      console.error('Error status:', error.response?.status);
      console.error('Error data:', error.response?.data);
      toast.error("Failed to load documents");
    } finally {
      setLoadingDocuments(false);
    }
  };

  // Handle viewing document
  const handleViewDocument = (filePath) => {
    if (filePath) {
      window.open(filePath, '_blank');
    } else {
      toast.error("Document not available for viewing");
    }
  };

  const handleLogout = () => {
    localStorage.clear()
    navigate('/')
  }
  // const handleNavigate = (link,theme) => {
  //   navigate(`/${link}`, {
  //     state: { type: theme }
  //   });
  // };
  const handlenavigateatio = async (key) => {
    try {
      // For testing: Use static 1 rupee amount
      const finalAmount = 1; // Static 1 rupee for testing

      // Call create-order API before navigation
      const accessToken = getStorageValue('accessToken');
      if (!accessToken) {
        toast.error("User not authenticated.");
        return;
      }

      const orderResponse = await axios.post(
        `${BaseUrl}api/razorpay/create-order`,
        {
          amount: finalAmount
        },
        {
          headers: {
            Authorization: `Bearer ${accessToken}`,
            'Content-Type': 'application/json'
          }
        }
      );

      if (!orderResponse) {
        toast.error("Failed to create payment order");
        return;
      }

      const orderId = orderResponse.data?.orderId;
      console.log('Order created for sidebar navigation:', orderId);

      if (!orderId) {
        toast.error("Invalid order ID received");
        return;
      }

      // Store order ID in localStorage for use in DirectItr component
      localStorage.setItem('sidebarOrderId', orderId);

      // Navigate to DirectItr with the key
      navigate(`/DirectItr/${key}`);

    } catch (error) {
      console.error("Order creation error in sidebar:", error);
      toast.error("Failed to create order. Please try again.");
    }
  }
  const handleNavigate = async (path, theme) => {
    if (theme === 'itru') {
      setShowYearPopup(true);
      // Don't navigate here yet - wait for year selection
      return;
    }

    // For ITR steps, create order before navigation
    if (path === 'itrsteps' && theme === 'itrsteps') {
      try {
        // For testing: Use static 1 rupee amount
        const finalAmount = 1; // Static 1 rupee for testing

        // Call create-order API before navigation
        const accessToken = getStorageValue('accessToken');
        if (!accessToken) {
          toast.error("User not authenticated.");
          return;
        }

        const orderResponse = await axios.post(
          `${BaseUrl}api/razorpay/create-order`,
          {
            amount: finalAmount
          },
          {
            headers: {
              Authorization: `Bearer ${accessToken}`,
              'Content-Type': 'application/json'
            }
          }
        );

        if (!orderResponse) {
          toast.error("Failed to create payment order");
          return;
        }

        const orderId = orderResponse.data?.orderId;
        console.log('Order created for automatic navigation:', orderId);

        if (!orderId) {
          toast.error("Invalid order ID received");
          return;
        }

        // Store order ID in localStorage for use in ITR steps component
        localStorage.setItem('sidebarOrderId', orderId);

        // Navigate to ITR steps
        navigate(`/${path}`, {
          state: { type: theme }
        });

      } catch (error) {
        console.error("Order creation error in handleNavigate:", error);
        toast.error("Failed to create order. Please try again.");
      }
    } else {
      // For other paths, navigate normally
      navigate(`/${path}`, {
        state: { type: theme }
      });
    }
  };

  const Sidebar = () => (
    <div className={`fixed inset-y-0 left-0 z-50 w-64 bg-white shadow-lg transform transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static lg:inset-0 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
      <div className="flex items-center justify-between h-16 px-6 border-b">
        <Link to='/'>
          <img src="/logo1.png" alt="logo" className="w-[200px]" />
        </Link>
        <button
          onClick={() => setSidebarOpen(false)}
          className="lg:hidden text-gray-500 hover:text-gray-700"
        >
          <X size={24} />
        </button>
      </div>

      <nav className="mt-8">
        {menuItems.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              onClick={() => {
                setActiveTab(item.id);
                setSidebarOpen(false);
              }}
              className={`w-full flex items-center px-6 py-3 text-left hover:bg-blue-50 transition-colors ${activeTab === item.id ? 'bg-blue-50 text-blue-600 border-r-2 border-blue-600' : 'text-gray-700'
                }`}
            >
              <Icon size={20} className="mr-3" />
              {item.label}
            </button>
          );
        })}
      </nav>
    </div>
  );

  const Header = () => (
    <header className="bg-white shadow-sm   border-b px-4 lg:px-6 h-16 flex items-center justify-between">
      <div className="flex items-center">
        <button
          onClick={() => setSidebarOpen(true)}
          className="lg:hidden text-gray-500 hover:text-gray-700 mr-4"
        >
          <Menu size={24} />
        </button>
        <h2 className="text-xl font-semibold text-gray-800 capitalize">
          Welcome, {profile.name}
        </h2>
      </div>

      <div className="flex items-center space-x-4">
        <button className="flex items-center text-gray-700 hover:text-red-600 transition-colors" onClick={handleLogout}>
          <LogOut size={20} className="mr-2" />
          <span className="hidden sm:inline">Log Out</span>
        </button>
      </div>
    </header>
  );

  const renderActiveTab = () => {
    switch (activeTab) {
      case 'Dashboard':
        return <ProfileTab
          profile={profile}
          handleProfileUpdate={handleProfileUpdate}
          handleNavigate={handleNavigate}
          handlenavigateatio={handlenavigateatio}
          LinkFile={LinkFile}
          showYearPopup={showYearPopup}
          setShowYearPopup={setShowYearPopup}
          financialYears={financialYears}
          selectedYear={selectedYear}
          setSelectedYear={setSelectedYear}
          handleYearSelection={handleYearSelection}
          handleUpdateProfile={handleUpdateProfile}
          loading={loading}
        />;
      case 'profile':
        return <DashboardProfile
          profile={profile}
          handleProfileUpdate={handleProfileUpdate}
          handleNavigate={handleNavigate}
          handlenavigateatio={handlenavigateatio}
          LinkFile={LinkFile}
          showYearPopup={showYearPopup}
          setShowYearPopup={setShowYearPopup}
          financialYears={financialYears}
          selectedYear={selectedYear}
          setSelectedYear={setSelectedYear}
          handleYearSelection={handleYearSelection}
          handleUpdateProfile={handleUpdateProfile}
          loading={loading}
        />
      case 'documents':
        return <DocumentsTab documents={documents} handleFileUpload={handleFileUpload} handleViewDocument={handleViewDocument} loadingDocuments={loadingDocuments} />;
      case 'drafts':
        return <DraftsTab applications={applications} loadingApplications={loadingApplications} />;
      case 'Wallet':
        return <Wallet showBalance={showBalance} profile={profile} setShowBalance={setShowBalance} transactions={transactions} />;
      case 'help':
        return <HelpTab />;
      default:
        return <ProfileTab
          profile={profile}
          handleProfileUpdate={handleProfileUpdate}
          handleNavigate={handleNavigate}
          handlenavigateatio={handlenavigateatio}
          LinkFile={LinkFile}
          showYearPopup={showYearPopup}
          setShowYearPopup={setShowYearPopup}
          financialYears={financialYears}
          selectedYear={selectedYear}
          setSelectedYear={setSelectedYear}
          handleYearSelection={handleYearSelection}
          handleUpdateProfile={handleUpdateProfile}
          loading={loading}
        />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-100  flex">
      <Sidebar />

      {/* Overlay for mobile */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <div className="w-full">
        <Header />

        <main className="p-4 lg:p-6">
          {renderActiveTab()}
        </main>
      </div>
    </div>
  );
};

export default TaxFileDashboard;