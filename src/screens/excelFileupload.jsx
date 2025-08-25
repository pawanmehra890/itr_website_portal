import { useState } from 'react';
import { CheckCircle, Download } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import axios from 'axios';
import { BaseUrl } from '../interceptor/baseUrl.js';
import { getStorageValue } from '../interceptor/local.js';

export function ProcessCompleteCard({ formData, setStepHistory, setCurrentStep, setFormData, handleNext }) {
  const [csvData, setCsvData] = useState([]);
  const [showConfirmDialog, setShowConfirmDialog] = useState(false);
  const [highCreditTransactions, setHighCreditTransactions] = useState([]);
  const [csvHeaders, setCsvHeaders] = useState([]);
  const [selectedFile, setSelectedFile] = useState(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const THRESHOLD = 50000; // Fixed threshold of ₹50,000
  const navigate = useNavigate()

  const handleFileUpload = (event) => {
    const file = event.target.files[0];
    if (!file) return;

    setSelectedFile(file);
    setCsvData([]);
    setHighCreditTransactions([]);

    // Process the file immediately when uploaded
    processUploadedFile(file);
  };

  const processUploadedFile = (file) => {
    const reader = new FileReader();

    reader.onload = (e) => {
      const content = e.target.result;
      processCSV(content);
    };

    reader.onerror = () => {
      alert('Error reading file');
    };

    reader.readAsText(file);
  };

  const downloadTemplate = () => {
    // CSV template content
    const csvContent = `Date,Description,Amount,Type,Balance,Category,Reference
2025-07-01,ATM Withdrawal,-500,Debit,1500,ATM Withdrawal,TXN12345
2025-07-02,Salary Credit,2500,Credit,4000,Income,TXN12346
2025-07-03,Online Shopping - Amazon,-750,Debit,3250,Shopping,TXN12347
2025-07-04,Interest Credit,10.5,Credit,3260.5,Interest,TXN12348
2025-07-05,Utility Bill Payment - Electricity,-1200,Debit,2060.5,Utilities,TXN12349`;

    // Create a blob with the CSV content
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });

    // Create a link element to trigger the download
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', 'bank_statement_template.csv');
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    // Clean up the URL object
    URL.revokeObjectURL(url);
  };

  const handleSubmitFile = () => {
    if (!selectedFile) {
      alert('Please select a CSV file first');
      return;
    }

    const accessToken = getStorageValue('accessToken');
    if (!accessToken) {
      toast.error("User not authenticated.");
      return;
    }

    setIsProcessing(true);

    try {
      const applicationId = Number(localStorage.getItem('applicationId'));
      const customerId = Number(localStorage.getItem('userId'));

      const payload = new FormData();

      const meta = [{
        applicationId,
        customerId,
        staffId: null,
        status: "UPLOADED",
        comment: `${selectedFile.name} for ITR FILLING`,
        fileCategory: `${selectedFile.name}`
      }];

      payload.append("files", selectedFile);
      payload.append("dataList", JSON.stringify(meta));

      axios.post(
        `${BaseUrl}api/v1/application-files/uploadMultipleApplicationFiles`,
        payload,
        {
          headers: {
            "Content-Type": "multipart/form-data",
            Authorization: `Bearer ${accessToken}`
          }
        }
      ).then((res) => {
        toast.success("CSV uploaded successfully!");
        navigate('/')
        localStorage.removeItem('applicationId');
      }).catch((err) => {
        console.error("Upload failed:", err);
        toast.error("Failed to upload file.");
      }).finally(() => {
        setIsProcessing(false);
      });

    } catch (err) {
      console.error("Upload failed:", err);
      toast.error("Failed to upload file.");
      setIsProcessing(false);
    }
  };

  const processCSV = (csvContent) => {
    try {
      const lines = csvContent.split('\n').filter(line => line.trim() !== '');

      if (lines.length === 0) {
        alert('Empty CSV file');
        return;
      }

      const headers = lines[0].split(',').map(header => header.trim());
      setCsvHeaders(headers);

      // Fix: Make credit column detection case-insensitive
      const creditColumn = headers.find(header =>
        header.toLowerCase().includes('credit') ||
        header.toLowerCase().includes('deposit')
      );

      if (!creditColumn) {
        alert('No credit/deposit column found in CSV');
        return;
      }

      const highCreditTxns = [];
      const allTransactions = [];

      for (let i = 1; i < lines.length; i++) {
        if (!lines[i].trim()) continue;

        const values = lines[i].split(',');
        const transaction = {};

        headers.forEach((header, index) => {
          transaction[header] = values[index] ? values[index].trim() : '';
        });

        // Parse credit amount (remove currency symbols, commas, etc.)
        const creditStr = transaction[creditColumn].replace(/[^0-9.-]/g, '');
        const creditAmount = parseFloat(creditStr) || 0;

        console.log(`Row ${i}: Credit amount = ${creditAmount}, Threshold = ${THRESHOLD}`);

        // Check if credit amount is >= 50,000
        if (creditAmount >= THRESHOLD) {
          highCreditTxns.push(transaction);
          console.log(`High credit transaction found:`, transaction);
        }

        allTransactions.push(transaction);
      }

      setCsvData(allTransactions);

      if (highCreditTxns.length > 0) {
        setHighCreditTransactions(highCreditTxns);
        setShowConfirmDialog(true);
        console.log(`Found ${highCreditTxns.length} high credit transactions`);
      } else {
        alert(`No transactions found with credit ≥ ₹${THRESHOLD.toLocaleString()}`);
      }
    } catch (error) {
      alert('Error processing CSV file');
      console.error(error);
    }
  };

  const handleSubmitFromDialog = () => {
    setShowConfirmDialog(false);
    handleSubmitFile();
  };

  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader className="text-center">
        <CardTitle className="text-green-600 text-2xl">Process Complete!</CardTitle>
        <CardDescription>Your ITR filing process has been completed successfully</CardDescription>
      </CardHeader>
      <CardContent className="text-center">
        <div className="flex justify-center mb-4">
          <CheckCircle className="h-16 w-16 text-green-600" />
        </div>
        <div className="space-y-4">
          <p className="text-lg">Thank you for using our ITR filing service!</p>

          {/* CSV Upload Section */}
          <div className="bg-gray-50 p-4 rounded-lg">
            <h3 className="font-semibold mb-2">Upload Bank Statement (CSV)</h3>

            {/* Download Template Button */}
            <div className="mb-4">
              <Button
                onClick={downloadTemplate}
                variant="outline"
                className="flex items-center gap-2"
              >
                <Download className="h-4 w-4" />
                Download CSV Template
              </Button>
              <p className="text-xs text-gray-600 mt-1">
                Download the template to see the required format
              </p>
            </div>

            {/* Format Instructions */}


            <div className="text-sm mb-2">
              <p>We'll show credit transactions ≥ ₹50,000</p>
              <p className="text-gray-600">CSV should contain at least one credit/deposit column</p>
            </div>

            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-4">
                <input
                  type="file"
                  accept=".csv"
                  onChange={handleFileUpload}
                  className="block w-full text-sm text-gray-500
                    file:mr-4 file:py-2 file:px-4
                    file:rounded-md file:border-0
                    file:text-sm file:font-semibold
                    file:bg-blue-50 file:text-blue-700
                    hover:file:bg-blue-100"
                />
                <Button
                  onClick={handleSubmitFile}
                  disabled={!selectedFile || isProcessing}
                  className="bg-green-600 hover:bg-green-700"
                >
                  {isProcessing ? 'Processing...' : 'Submit CSV'}
                </Button>
              </div>
              {selectedFile && (
                <div className="text-sm text-gray-600">
                  Selected file: {selectedFile.name}
                </div>
              )}
            </div>
          </div>

          <Button
            onClick={() => {
              alert('If the rent payment exceeds ₹50,000 per month or ₹6 lakhs annually, TDS at the rate of 5% is required to be deducted and deposited.')
              navigate('/');
              setStepHistory([1]);
              setCurrentStep(1);
              setFormData({
                serviceType: "",
                customerType: "",
                residencyStatus: "",
                incomeTypes: [],
                salaryAmount: "",
                hasRentalIncome: "",
                capitalGains: "",
                isDirector: "",
                hasAgriIncome: "",
                agriAmount: "",
                tdsDeducted: "",
                businessConditions: [],
                itrType: "",
                paymentPlan: "",
                customizeOptions: [],
                totalPrice: 0,
                enquiryData: {
                  name: "",
                  email: "",
                  phone: "",
                  message: "",
                },
                uploadedDocuments: [],
              });
            }}
            className="mt-6 bg-blue-600 hover:bg-blue-700"
          >
            Back To Home
          </Button>
        </div>
      </CardContent>

      {/* High Credit Transactions Dialog */}
      <Dialog open={showConfirmDialog} onOpenChange={setShowConfirmDialog}>
        <DialogContent className="max-w-6xl max-h-[80vh]">
          <DialogHeader>
            <DialogTitle className="text-xl">High Credit Transactions (≥ ₹50,000)</DialogTitle>
            <DialogDescription className="text-base">
              Found <span className="font-semibold text-green-600">{highCreditTransactions.length}</span> credit transaction(s) meeting the threshold of ₹{THRESHOLD.toLocaleString()}.
              Please review all the transaction details below and click Submit to upload your file.
            </DialogDescription>
          </DialogHeader>

          <div className="max-h-[60vh] overflow-y-auto border rounded-lg">
            {highCreditTransactions.length > 0 ? (
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50 sticky top-0 z-10">
                  <tr>
                    {csvHeaders.map((header, index) => (
                      <th
                        key={index}
                        className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider border-b"
                      >
                        {header}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {highCreditTransactions.map((txn, index) => (
                    <tr key={index} className="hover:bg-gray-50">
                      {csvHeaders.map((header, idx) => {
                        const isCreditColumn = header.toLowerCase().includes('credit') || header.toLowerCase().includes('deposit');
                        const value = txn[header];
                        const numericValue = parseFloat(value?.replace(/[^0-9.-]/g, '')) || 0;

                        return (
                          <td
                            key={idx}
                            className={`px-4 py-3 text-sm whitespace-nowrap ${isCreditColumn && numericValue >= THRESHOLD
                              ? 'font-semibold text-green-600 bg-green-50'
                              : ''
                              }`}
                          >
                            {value}
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <div className="p-8 text-center text-gray-500">
                No high credit transactions found
              </div>
            )}
          </div>

          <div className="mt-4 p-3 bg-blue-50 rounded-lg">
            <p className="text-sm text-blue-800">
              <strong>Note:</strong> Transactions with credit amounts ≥ ₹{THRESHOLD.toLocaleString()} are highlighted in green.
              These are the transactions that meet the threshold criteria.
            </p>
          </div>

          <DialogFooter className="flex gap-3 mt-6">
            <Button
              onClick={() => setShowConfirmDialog(false)}
              variant="outline"
              className="px-6"
            >
              Cancel
            </Button>
            <Button
              onClick={handleSubmitFromDialog}
              disabled={isProcessing}
              className="bg-green-600 hover:bg-green-700 px-6"
            >
              {isProcessing ? 'Uploading...' : 'Submit File'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </Card>
  );
}