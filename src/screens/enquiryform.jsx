import { useState, useEffect } from 'react';
import axios from 'axios';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Checkbox } from "@/components/ui/checkbox"
import { cn } from "@/lib/utils"
import { format } from "date-fns"
import { BaseUrl } from "../interceptor/baseUrl.js"
import { getStorageValue } from "../interceptor/local.js"
import { useNavigate } from "react-router-dom"

export const EnquiryForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    query: '',
    serviceType: 'INCOME_TAX',
    querySubject: '',
    queryDescription: '',
    incomeSource: 'Salary',
    filingYear: `${new Date().getFullYear()}-${(new Date().getFullYear() + 1).toString().slice(-2)}`,
    priority: 'Normal',
    assignedDepartment: 'Customer Support'
  });
  const [loading, setLoading] = useState(false);
  const [userData, setUserData] = useState(null);
  const [isLoadingUser, setIsLoadingUser] = useState(true);

  // Fetch user profile data when component mounts
  useEffect(() => {
    const fetchUserProfile = async () => {
      try {
        const accessToken = getStorageValue('accessToken');
        const userId = getStorageValue('userId');

        if (!accessToken || !userId) {
          setIsLoadingUser(false);
          return;
        }

        const response = await axios.get(
          `${BaseUrl}api/v1/users/customer/myProfile/${userId}`,
          {
            headers: {
              Authorization: `Bearer ${accessToken}`
            }
          }
        );

        const userProfile = response?.data?.data;
        if (userProfile) {
          setUserData(userProfile);
          // Auto-populate form fields with user data
          setFormData(prev => ({
            ...prev,
            name: userProfile.firstName || userProfile.fullName || '',
            phone: userProfile.mobileNumber || '',
          }));
        }
      } catch (error) {
        console.error('Failed to fetch user profile:', error);
        // Don't show error toast as user might not be logged in
      } finally {
        setIsLoadingUser(false);
      }
    };

    fetchUserProfile();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Basic validation
    if (!formData.name || !formData.phone || !formData.query) {
      toast.error('Please fill all required fields');
      return;
    }

    if (!/^\d{10}$/.test(formData.phone)) {
      toast.error('Please enter a valid 10-digit mobile number');
      return;
    }

    setLoading(true);

    // Complete payload with all required fields
    const payload = {
      serviceType: formData.serviceType,
      userId: null,
      staffId: null,
      status: "NEW",
      querySubject: formData.querySubject || `Consultation request: ${formData.query}`,
      queryDescription: formData.queryDescription || `New consultation request from ${formData.name} (${formData.phone}) regarding ${formData.query}`,
      dynamicFields: {
        contactName: formData.name,
        contactPhone: formData.phone,
        queryType: formData.query,
        incomeSource: formData.incomeSource,
        filingYear: formData.filingYear,
        priority: formData.priority,
        assignedDepartment: formData.assignedDepartment,
      },
    };

    try {
      const response = await axios.post(`${BaseUrl}api/v1/queries/create`, payload);

      if (response.data.success) {
        toast.success('Your consultation request has been submitted successfully!');
        // Reset form
        setFormData({
          name: '',
          phone: '',
          query: '',
          serviceType: 'INCOME_TAX',
          querySubject: '',
          queryDescription: '',
          incomeSource: 'Salary',
          filingYear: `${new Date().getFullYear()}-${(new Date().getFullYear() + 1).toString().slice(-2)}`,
          priority: 'Normal',
          assignedDepartment: 'Customer Support'
        });
      } else {
        toast.error(response.data.message || 'Submission failed');
      }

    } catch (error) {
      console.error('Enquiry submission error:', error);
      toast.error(error.response?.data?.message || 'Failed to submit your request. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="">
        <div className="overflow-hidden bg-white rounded-md shadow-lg">
          <div className="p-6 sm:p-10">
            <h3 className="text-3xl font-semibold text-gray-900">Free Tax Consultation</h3>
            <p className="mt-4 text-base text-gray-600">
              Get personalized advice from our Chartered Accountants within 24 hours.
            </p>
            {userData && !isLoadingUser && (
              <div className="mt-4 p-3 bg-green-50 border border-green-200 rounded-md">
                <p className="text-sm text-green-700">
                  ✅ Welcome back, {userData.firstName || userData.fullName}! Your details have been auto-filled.
                </p>
              </div>
            )}

            <form onSubmit={handleSubmit} className="mt-4">
              <div className="space-y-6 grid grid-cols-2 gap-4 ">
                <div>
                  <label htmlFor="name" className="text-base font-medium text-gray-900">
                    Your Name *
                  </label>
                  <div className="mt-2.5 relative">
                    <input
                      type="text"
                      name="name"
                      id="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder={isLoadingUser ? "Loading..." : "Enter your full name"}
                      disabled={isLoadingUser}
                      className="block w-full px-4 py-4 text-black placeholder-gray-500 transition-all duration-200 bg-white border border-gray-200 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500 caret-blue-500 disabled:bg-gray-100 disabled:cursor-not-allowed"
                      required
                    />
                    {isLoadingUser && (
                      <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-500"></div>
                      </div>
                    )}
                  </div>
                </div>

                <div>
                  <label htmlFor="phone" className="text-base font-medium text-gray-900">
                    Mobile Number *
                  </label>
                  <div className="mt-2.5 relative">
                    <input
                      type="tel"
                      name="phone"
                      id="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder={isLoadingUser ? "Loading..." : "Enter your 10-digit mobile number"}
                      pattern="[0-9]{10}"
                      disabled={isLoadingUser}
                      className="block w-full px-4 py-4 text-black placeholder-gray-500 transition-all duration-200 bg-white border border-gray-200 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500 caret-blue-500 disabled:bg-gray-100 disabled:cursor-not-allowed"
                      required
                    />
                    {isLoadingUser && (
                      <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-500"></div>
                      </div>
                    )}
                  </div>
                </div>

                <div>
                  <label htmlFor="serviceType" className="text-base font-medium text-gray-900">
                    Service Type
                  </label>
                  <div className="mt-2.5 relative">
                    <select
                      required
                      name="serviceType"
                      id="serviceType"
                      value={formData.serviceType}
                      onChange={handleChange}
                      className="block w-full px-4 py-4 text-black placeholder-gray-500 transition-all duration-200 bg-white border border-gray-200 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500 caret-blue-500"
                    >
                      <option value="">Select your service type</option>
                      <option value="INDIVIDUAL">Individual</option>
                      <option value="BUSINESS">Business</option>
                      <option value="CONSULTANCY">Consultancy</option>
                      <option value="TAX_FILING">Tax Filing</option>
                      <option value="OTHERS">Others</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="query" className="text-base font-medium text-gray-900">
                    Your Tax Query *
                  </label>
                  <div className="mt-2.5 relative">
                    <select
                      required

                      name="query"
                      id="query"
                      value={formData.query}
                      onChange={handleChange}
                      className="block w-full px-4 py-4 text-black placeholder-gray-500 transition-all duration-200 bg-white border border-gray-200 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500 caret-blue-500"
                    >
                      <option value="">Select your query</option>
                      <option value="ITR Filing">ITR Filing</option>
                      <option value="Tax Planning">Tax Planning</option>
                      <option value="TDS Return">TDS Return</option>
                      <option value="GST Filing">GST Filing</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="incomeSource" className="text-base font-medium text-gray-900">
                    Income Source
                  </label>
                  <div className="mt-2.5 relative">
                    <select
                      name="incomeSource"
                      id="incomeSource"
                      value={formData.incomeSource}
                      onChange={handleChange}
                      className="block w-full px-4 py-4 text-black placeholder-gray-500 transition-all duration-200 bg-white border border-gray-200 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500 caret-blue-500"
                    >
                      <option value="">Select your income source</option>
                      <option value="Salary">Salary</option>
                      <option value="Business">Business</option>
                      <option value="Professional">Professional</option>
                      <option value="Capital Gains">Capital Gains</option>
                      <option value="House Property">House Property</option>
                      <option value="Other Sources">Other Sources</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="filingYear" className="text-base font-medium text-gray-900">
                    Filing Year
                  </label>
                  <div className="mt-2.5 relative">
                    <select
                      name="filingYear"
                      id="filingYear"
                      value={formData.filingYear}
                      onChange={handleChange}
                      className="block w-full px-4 py-4 text-black placeholder-gray-500 transition-all duration-200 bg-white border border-gray-200 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500 caret-blue-500"
                    >
                      <option value="">Select your filing year</option>
                      <option value="2024-25">2024-25</option>
                      <option value="2023-24">2023-24</option>
                      <option value="2022-23">2022-23</option>
                      <option value="2021-22">2021-22</option>
                    </select>
                  </div>
                </div>

                {/* <div>
                  <label htmlFor="priority" className="text-base font-medium text-gray-900">
                    Priority
                  </label>
                  <div className="mt-2.5 relative">
                    <select
                      name="priority"
                      id="priority"
                      value={formData.priority}
                      onChange={handleChange}
                      className="block w-full px-4 py-4 text-black placeholder-gray-500 transition-all duration-200 bg-white border border-gray-200 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500 caret-blue-500"
                    >
                      <option value="Low">Low</option>
                      <option value="Normal">Normal</option>
                      <option value="High">High</option>
                      <option value="Urgent">Urgent</option>
                    </select>
                  </div>
                </div> */}

                <div>
                  <label htmlFor="querySubject" className="text-base font-medium text-gray-900">
                    Query Subject
                  </label>
                  <div className="mt-2.5 relative">
                    <input
                      type="text"
                      name="querySubject"
                      id="querySubject"
                      value={formData.querySubject}
                      onChange={handleChange}
                      placeholder="Brief subject of your query (optional)"
                      className="block w-full px-4 py-4 text-black placeholder-gray-500 transition-all duration-200 bg-white border border-gray-200 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500 caret-blue-500"
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="queryDescription" className="text-base font-medium text-gray-900">
                    Query Description
                  </label>
                  <div className="mt-2.5 relative">
                    <textarea
                      name="queryDescription"
                      id="queryDescription"
                      rows="4"
                      value={formData.queryDescription}
                      onChange={handleChange}
                      placeholder="Detailed description of your query (optional)"
                      className="block w-full px-4 py-4 text-black placeholder-gray-500 transition-all duration-200 bg-white border border-gray-200 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500 caret-blue-500"
                    />
                  </div>
                </div>

              </div>
              <div className=''>



                {/* <div>
                  <label htmlFor="assignedDepartment" className="text-base font-medium text-gray-900">
                    Department
                  </label>
                  <div className="mt-2.5 relative">
                    <select
                      name="assignedDepartment"
                      id="assignedDepartment"
                      value={formData.assignedDepartment}
                      onChange={handleChange}
                      className="block w-full px-4 py-4 text-black placeholder-gray-500 transition-all duration-200 bg-white border border-gray-200 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500 caret-blue-500"
                    >
                      <option value="Customer Support">Customer Support</option>
                      <option value="Tax Department">Tax Department</option>
                      <option value="GST Department">GST Department</option>
                      <option value="Audit Department">Audit Department</option>
                      <option value="Corporate Services">Corporate Services</option>
                    </select>
                  </div>
                </div> */}

                <div className='mt-5 pt-5'>
                  <button
                    type="submit"
                    disabled={loading || isLoadingUser}
                    className="inline-flex items-center justify-center w-full px-4 py-4 text-base font-semibold text-white transition-all duration-200 bg-secondary border border-transparent rounded-md focus:outline-none hover:bg-secondary/90 disabled:bg-secondary/70"
                  >
                    {loading ? (
                      <>
                        <svg className="w-5 h-5 mr-3 -ml-1 text-white animate-spin" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        Processing...
                      </>
                    ) : isLoadingUser ? (
                      <>
                        <svg className="w-5 h-5 mr-3 -ml-1 text-white animate-spin" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        Loading...
                      </>
                    ) : 'Get Free Consultation'}
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
      <ToastContainer
        position="top-right"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="colored"
      />
    </>
  );
};