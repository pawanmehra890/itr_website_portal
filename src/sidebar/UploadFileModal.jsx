import React, { useState } from 'react';
import { X, Upload, FileText, Loader2, Plus, Trash2, Info, CheckSquare, Square } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { BaseUrl } from '../interceptor/baseUrl.js';
import { getStorageValue } from '../interceptor/local.js';
import axios from 'axios';
import { toast } from 'react-toastify';
import {
    Tooltip,
    TooltipContent,
    TooltipProvider,
    TooltipTrigger,
} from "@/components/ui/tooltip"

const UploadFileModal = ({ isOpen, onClose, applicationId, selectedApplication, documentsForITR }) => {
    const [fileEntries, setFileEntries] = useState([
        { id: 1, fileName: '', file: null, dragActive: false }
    ]);
    const [loading, setLoading] = useState(false);
    const [selectedCategories, setSelectedCategories] = useState([]);

    const handleDrag = (e, id) => {
        e.preventDefault();
        e.stopPropagation();
        if (e.type === "dragenter" || e.type === "dragover") {
            setFileEntries(prev => prev.map(entry =>
                entry.id === id ? { ...entry, dragActive: true } : entry
            ));
        } else if (e.type === "dragleave") {
            setFileEntries(prev => prev.map(entry =>
                entry.id === id ? { ...entry, dragActive: false } : entry
            ));
        }
    };

    const handleDrop = (e, id) => {
        e.preventDefault();
        e.stopPropagation();

        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            const file = e.dataTransfer.files[0];
            setFileEntries(prev => prev.map(entry =>
                entry.id === id ? { ...entry, file, dragActive: false } : entry
            ));
        }
    };

    const handleFileSelect = (e, id) => {
        const file = e.target.files[0];
        if (file) {
            setFileEntries(prev => prev.map(entry =>
                entry.id === id ? { ...entry, file } : entry
            ));
        }
    };

    const addNewFileEntry = () => {
        const newId = Math.max(...fileEntries.map(entry => entry.id)) + 1;
        setFileEntries(prev => [...prev, { id: newId, fileName: '', file: null, dragActive: false }]);
    };

    const removeFileEntry = (id) => {
        if (fileEntries.length > 1) {
            setFileEntries(prev => prev.filter(entry => entry.id !== id));
        }
    };

    const updateFileName = (id, fileName) => {
        setFileEntries(prev => prev.map(entry =>
            entry.id === id ? { ...entry, fileName } : entry
        ));
    };

    // Handle category selection
    const handleCategorySelect = (category) => {
        if (selectedCategories.includes(category)) {
            // Remove category if already selected
            setSelectedCategories(prev => prev.filter(cat => cat !== category));
            // Remove corresponding file entry
            setFileEntries(prev => prev.filter(entry => entry.fileName !== category));
        } else {
            // Add category if not selected
            setSelectedCategories(prev => [...prev, category]);
            // Add new file entry with category name
            const newId = Math.max(...fileEntries.map(entry => entry.id)) + 1;
            setFileEntries(prev => [...prev, {
                id: newId,
                fileName: category,
                file: null,
                dragActive: false
            }]);
        }
    };

    // Check if a category has a file entry
    const hasFileEntry = (category) => {
        return fileEntries.some(entry => entry.fileName === category);
    };

    const handleUpload = async () => {
        // Validate all entries
        const validEntries = fileEntries.filter(entry => entry.fileName.trim() && entry.file);

        if (validEntries.length === 0) {
            toast.error("Please add at least one file with a name");
            return;
        }

        const invalidEntries = fileEntries.filter(entry =>
            entry.fileName.trim() && !entry.file || !entry.fileName.trim() && entry.file
        );

        if (invalidEntries.length > 0) {
            toast.error("Please ensure all file names have corresponding files");
            return;
        }

        setLoading(true);
        try {
            const accessToken = getStorageValue('accessToken');
            const userId = localStorage.getItem('userId');

            if (!accessToken || !userId) {
                toast.error("Authentication required. Please login again.");
                return;
            }

            const formData = new FormData();
            const dataList = [];

            // Add all files and their metadata
            validEntries.forEach(entry => {
                formData.append("files", entry.file);
                dataList.push({
                    applicationId: Number(applicationId),
                    customerId: Number(userId),
                    staffId: null,
                    status: "UPLOADED",
                    comment: `${entry.fileName} for ITR FILLING`,
                    fileCategory: entry.fileName
                });
            });

            formData.append("dataList", JSON.stringify(dataList));

            const response = await axios.post(
                `${BaseUrl}api/v1/application-files/uploadMultipleApplicationFiles`,
                formData,
                {
                    headers: {
                        "Content-Type": "multipart/form-data",
                        Authorization: `Bearer ${accessToken}`
                    }
                }
            );

            console.log("Upload successful", response.data);
            toast.success(`${validEntries.length} file(s) uploaded successfully!`);

            // Reset form and close modal
            setFileEntries([{ id: 1, fileName: '', file: null, dragActive: false }]);
            setSelectedCategories([]);
            onClose();

        } catch (error) {
            console.error("Upload failed:", error);
            toast.error("Failed to upload files. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    const handleClose = () => {
        setFileEntries([{ id: 1, fileName: '', file: null, dragActive: false }]);
        setSelectedCategories([]);
        onClose();
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-2xl p-6 max-w-6xl w-full shadow-2xl transform transition-all duration-300 scale-100 max-h-[90vh] overflow-y-auto">
                <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center">
                        <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-500 rounded-xl flex items-center justify-center mr-3">
                            <Upload className="w-5 h-5 text-white" />
                        </div>
                        <div>
                            <h2 className="text-xl font-bold text-gray-800">Upload Files</h2>
                            {selectedApplication && (
                                <p className="text-sm text-gray-600">
                                    Application ID: {selectedApplication.appId} | ITR Form: {selectedApplication.detectedITRForm}
                                </p>
                            )}
                        </div>
                    </div>
                    <button
                        onClick={handleClose}
                        className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                    >
                        <X className="w-5 h-5 text-gray-500" />
                    </button>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* Required Documents Section */}
                    {documentsForITR && (
                        <div className="lg:col-span-1">
                            <Card className="bg-blue-50 border-blue-200">
                                <CardHeader>
                                    <CardTitle className="text-blue-800 flex items-center">
                                        <Info className="w-5 h-5 mr-2" />
                                        Select Documents to Upload
                                    </CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <div className="space-y-3">
                                        {documentsForITR.categories.map((category) => (
                                            <div key={category} className="bg-white rounded-lg p-3 border border-blue-200">
                                                <div className="flex items-center mb-2">
                                                    <button
                                                        onClick={() => handleCategorySelect(category)}
                                                        className="flex items-center space-x-2 hover:bg-blue-50 p-2 rounded-lg transition-colors w-full"
                                                    >
                                                        {hasFileEntry(category) ? (
                                                            <CheckSquare className="w-5 h-5 text-blue-600" />
                                                        ) : (
                                                            <Square className="w-5 h-5 text-gray-400" />
                                                        )}
                                                        <span className="font-semibold text-blue-800">{category}</span>
                                                    </button>
                                                </div>
                                                <ul className="space-y-1 ml-7">
                                                    {documentsForITR.documents[category]?.map((doc, index) => (
                                                        <li key={index} className="text-xs text-gray-600 flex items-start">
                                                            <span className="text-blue-500 mr-2">•</span>
                                                            {doc}
                                                        </li>
                                                    ))}
                                                </ul>
                                            </div>
                                        ))}
                                    </div>
                                </CardContent>
                            </Card>
                        </div>
                    )}

                    {/* File Upload Section */}
                    <div className="lg:col-span-2">
                        <div className="space-y-6">
                            {/* File Entries */}
                            {fileEntries.map((entry, index) => (
                                <div key={entry.id} className="border border-gray-200 rounded-xl p-4 bg-gray-50">
                                    <div className="flex items-center justify-between mb-3">
                                        <h3 className="text-sm font-semibold text-gray-700">
                                            File {index + 1}
                                        </h3>
                                        {fileEntries.length > 1 && (
                                            <button
                                                onClick={() => removeFileEntry(entry.id)}
                                                className="p-1 hover:bg-red-100 rounded text-red-500 hover:text-red-700 transition-colors"
                                                title="Remove file"
                                            >
                                                <Trash2 size={16} />
                                            </button>
                                        )}
                                    </div>

                                    {/* File Name Input */}
                                    <div className="space-y-2 mb-4">
                                        <Label className="text-sm font-semibold text-gray-700">
                                            File Name
                                        </Label>
                                        <Input
                                            type="text"
                                            value={entry.fileName}
                                            onChange={(e) => updateFileName(entry.id, e.target.value)}
                                            placeholder="Enter file name"
                                            className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
                                        />
                                    </div>

                                    {/* File Upload Area */}
                                    <div className="space-y-2">
                                        <Label className="text-sm font-semibold text-gray-700">
                                            Select File
                                        </Label>
                                        <div
                                            className={`border-2 border-dashed rounded-xl p-4 text-center transition-all duration-300 ${entry.dragActive
                                                ? 'border-blue-500 bg-blue-50'
                                                : entry.file
                                                    ? 'border-green-500 bg-green-50'
                                                    : 'border-gray-300 hover:border-gray-400'
                                                }`}
                                            onDragEnter={(e) => handleDrag(e, entry.id)}
                                            onDragLeave={(e) => handleDrag(e, entry.id)}
                                            onDragOver={(e) => handleDrag(e, entry.id)}
                                            onDrop={(e) => handleDrop(e, entry.id)}
                                        >
                                            <input
                                                type="file"
                                                onChange={(e) => handleFileSelect(e, entry.id)}
                                                className="hidden"
                                                id={`fileInput-${entry.id}`}
                                                accept=".pdf,.jpg,.jpeg,.png,.doc,.docx,.xls,.xlsx"
                                            />
                                            <label htmlFor={`fileInput-${entry.id}`} className="cursor-pointer">
                                                <div className="flex flex-col items-center">
                                                    {entry.file ? (
                                                        <>
                                                            <FileText className="w-8 h-8 text-green-500 mb-2" />
                                                            <p className="text-sm font-medium text-green-700 mb-1">
                                                                {entry.file.name}
                                                            </p>
                                                            <p className="text-xs text-green-600">
                                                                {(entry.file.size / 1024 / 1024).toFixed(2)} MB
                                                            </p>
                                                        </>
                                                    ) : (
                                                        <>
                                                            <Upload className="w-8 h-8 text-gray-400 mb-2" />
                                                            <p className="text-sm font-medium text-gray-700 mb-1">
                                                                Drop file here or click to browse
                                                            </p>
                                                            <p className="text-xs text-gray-500">
                                                                PDF, JPG, PNG, DOC, XLS files accepted
                                                            </p>
                                                        </>
                                                    )}
                                                </div>
                                            </label>
                                        </div>
                                    </div>
                                </div>
                            ))}

                            {/* Add New File Button */}
                            <Button
                                onClick={addNewFileEntry}
                                variant="outline"
                                className="w-full py-3 border-2 border-dashed border-gray-300 hover:border-blue-400 hover:bg-blue-50 transition-all duration-300"
                            >
                                <Plus className="w-5 h-5 mr-2" />
                                Add Another File
                            </Button>

                            {/* Action Buttons */}
                            <div className="flex space-x-3 pt-4">
                                <Button
                                    variant="outline"
                                    onClick={handleClose}
                                    className="flex-1 px-4 py-3 border border-gray-300 rounded-xl text-gray-700 font-medium hover:bg-gray-50 transition-colors"
                                >
                                    Cancel
                                </Button>
                                <Button
                                    onClick={handleUpload}
                                    disabled={loading || fileEntries.every(entry => !entry.fileName.trim() || !entry.file)}
                                    className={`group relative flex-1 px-4 py-3 rounded-xl text-white font-medium transition-all duration-300 overflow-hidden ${loading || fileEntries.every(entry => !entry.fileName.trim() || !entry.file)
                                        ? "bg-gray-300 cursor-not-allowed"
                                        : "bg-gradient-to-r from-blue-600 to-purple-600 transform hover:scale-105"
                                        }`}
                                >
                                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
                                    <div className="relative z-10 flex items-center justify-center">
                                        {loading ? (
                                            <>
                                                <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                                                Uploading...
                                            </>
                                        ) : (
                                            <>
                                                <Upload className="w-5 h-5 mr-2" />
                                                Upload Files
                                            </>
                                        )}
                                    </div>
                                </Button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default UploadFileModal; 