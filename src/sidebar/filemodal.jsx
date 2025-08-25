"use client"

import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import JSZip from "jszip"
import { saveAs } from "file-saver"
import { useState, useEffect } from "react"
import {
    FileText,
    Download,
    Eye,
    Calendar,
    MessageSquare,
    CheckCircle,
    XCircle,
    Clock,
    Save,
    Loader2,
} from "lucide-react"
import { BaseUrl } from "../interceptor/baseUrl.js"
import { toast } from "react-toastify"
import axios from "axios"
import { getStorageValue } from "../interceptor/local.js"

export const FilesModal = ({ files = [], open, onClose, applicationIdnew }) => {
    const [fileActions, setFileActions] = useState({})
    const [loadingStates, setLoadingStates] = useState({})

    const handleDownloadZip = async () => {
        const zip = new JSZip()
        const folder = zip.folder("application_files")

        for (const file of files) {
            const fileRes = await fetch(file.filePath)
            const blob = await fileRes.blob()
            folder.file(file.fileName, blob)
        }

        const content = await zip.generateAsync({ type: "blob" })
        saveAs(content, "application-files.zip")
    }

    const handleActionChange = (fileId, field, value) => {
        setFileActions((prev) => ({
            ...prev,
            [fileId]: {
                ...prev[fileId],
                [field]: value,
            },
        }))
    }

    // Initialize fileActions with backend data when files change
    useEffect(() => {
        const initialActions = {}
        files.forEach(file => {
            initialActions[file.fileId] = {
                status: file.status || "",
                comment: file.comment || "",
            }
        })
        setFileActions(initialActions)
    }, [files])


    const handleUpdateFile = async (file) => {
        const fileId = file.fileId;
        const actions = fileActions[fileId];

        if (!actions?.status) {
            alert("Please select a status before saving.");
            return;
        }

        setLoadingStates((prev) => ({ ...prev, [fileId]: true }));

        try {
            const token = getStorageValue('accessToken');
            const formData = new FormData();

            const data = {
                applicationId: applicationIdnew,
                status: actions.status,
                comment: actions.comment || "",
            };

            formData.append("data", JSON.stringify(data));

            const response = await axios.put(
                `${BaseUrl}api/v1/application-files/updateSingleApplicationFileById/${fileId}`,
                formData,
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                        "Content-Type": "multipart/form-data",
                    },
                }
            );

            toast.success("File status changed successfully!");
        } catch (error) {
            console.error("Error updating file:", error);
            toast.error("Failed to update file. Please try again.");
        } finally {
            setLoadingStates((prev) => ({ ...prev, [fileId]: false }));
        }
    };


    const getStatusBadge = (status) => {
        const statusConfig = {
            UPLOADED: { color: "bg-blue-100 text-blue-800", icon: Clock },
            REVIEW: { color: "bg-yellow-100 text-yellow-800", icon: Eye },
            APPROVED: { color: "bg-green-100 text-green-800", icon: CheckCircle },
            REJECTED: { color: "bg-red-100 text-red-800", icon: XCircle },
        }

        const config = statusConfig[status] || statusConfig.UPLOADED
        const IconComponent = config.icon

        return (
            <Badge className={`${config.color} flex items-center gap-1`}>
                <IconComponent className="w-3 h-3" />
                {status || "UPLOADED"}
            </Badge>
        )
    }


    return (
        <Dialog open={open} onOpenChange={onClose}>
            <DialogContent className="max-w-4xl max-h-[90vh] overflow-hidden flex flex-col">
                <DialogHeader className="pb-4">
                    <DialogTitle className="flex items-center gap-2 text-xl font-semibold" style={{ color: "#0F766E" }}>
                        <FileText className="w-5 h-5" />
                        Uploaded Documents
                        <Badge variant="secondary" className="ml-2">
                            {files.length} files
                        </Badge>
                    </DialogTitle>
                </DialogHeader>

                <div className="flex-1 overflow-y-auto pr-2">
                    {files.length === 0 ? (
                        <div className="flex flex-col items-center justify-center py-12 text-center">
                            <FileText className="w-16 h-16 text-gray-300 mb-4" />
                            <p className="text-gray-500 text-lg">No files available.</p>
                        </div>
                    ) : (
                        <div className="space-y-4">
                            {files.map((file) => (
                                <Card
                                    key={file.fileId}
                                    className="border-l-4 border-l-teal-600 shadow-sm hover:shadow-md transition-shadow"
                                >
                                    <CardContent className="p-6">
                                        {/* File Header */}
                                        <div className="flex justify-between items-start mb-4">
                                            <div className="flex-1">
                                                <div className="flex items-center gap-3 mb-2">
                                                    <FileText className="w-5 h-5" style={{ color: "#0F766E" }} />
                                                    <h3 className="font-semibold text-lg text-gray-900">{file.fileName}</h3>
                                                    {getStatusBadge(file.status)}
                                                </div>

                                                <div className="flex items-center gap-4 text-sm text-gray-600 mb-2">
                                                    <div className="flex items-center gap-1">
                                                        <Calendar className="w-4 h-4" />
                                                        <span>Uploaded: {new Date(file.uploadedAt).toLocaleString()}</span>
                                                    </div>
                                                </div>

                                                {file.comment && (
                                                    <div className="flex items-start gap-2 mt-2">
                                                        <MessageSquare className="w-4 h-4 mt-0.5 text-gray-400" />
                                                        <p className="text-sm text-gray-600 bg-gray-50 p-2 rounded-md flex-1">{file.comment}</p>
                                                    </div>
                                                )}
                                            </div>

                                            <div className="flex gap-2 ml-4">
                                                <Button
                                                    variant="outline"
                                                    size="sm"
                                                    onClick={() => window.open(file.filePath, "_blank")}
                                                    className="flex items-center gap-2"
                                                >
                                                    <Eye className="w-4 h-4" />
                                                    View
                                                </Button>
                                            </div>
                                        </div>

                                        {/* Action Section - Only show if not processed by staff */}
                                        {file.passStaffId !== null && (
                                            <>
                                                <Separator className="my-4" />
                                                <div className="bg-gray-50 p-4 rounded-lg">
                                                    <h4 className="font-medium text-gray-900 mb-3">Review Actions</h4>
                                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                                        <div>
                                                            <Label className="text-sm font-medium text-gray-700">Status *</Label>

                                                            <select
                                                                className="w-full mt-1 border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                                                                value={fileActions[file.fileId]?.status || ""}
                                                                onChange={(e) => handleActionChange(file.fileId, "status", e.target.value)}
                                                            >
                                                                <option value="">Select Status</option>
                                                                <option value="UPLOADED">UPLOADED</option>
                                                                <option value="IN_REVIEW">IN_REVIEW</option>
                                                                <option value="REVIEWED">REVIEWED</option>
                                                                <option value="APPROVED">APPROVED</option>
                                                                <option value="REJECTED">REJECTED</option>
                                                                <option value="PENDING_VERIFICATION">PENDING VERIFICATION</option>
                                                                <option value="ARCHIVED">ARCHIVED</option>
                                                            </select>
                                                        </div>

                                                        <div>
                                                            <Label className="text-sm font-medium text-gray-700">Comment</Label>
                                                            <Textarea
                                                                className="mt-1 resize-none focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                                                                rows={2}
                                                                placeholder="Add your review comment..."
                                                                value={fileActions[file.fileId]?.comment || ""}
                                                                onChange={(e) => handleActionChange(file.fileId, "comment", e.target.value)}
                                                            />
                                                        </div>
                                                    </div>

                                                    <div className="flex justify-end mt-4">
                                                        <Button
                                                            onClick={() => handleUpdateFile(file)}
                                                            disabled={!fileActions[file.fileId]?.status || loadingStates[file.fileId]}
                                                            className="flex items-center gap-2"
                                                            style={{ backgroundColor: "#0F766E" }}
                                                        >
                                                            {loadingStates[file.fileId] ? (
                                                                <Loader2 className="w-4 h-4 animate-spin" />
                                                            ) : (
                                                                <Save className="w-4 h-4" />
                                                            )}
                                                            {loadingStates[file.fileId] ? "Saving..." : "Save Changes"}
                                                        </Button>
                                                    </div>
                                                </div>
                                            </>
                                        )}
                                    </CardContent>
                                </Card>
                            ))}
                        </div>
                    )}
                </div>

                {/* Footer Actions */}
                {files.length > 0 && (
                    <>
                        <Separator className="my-4" />
                        <div className="flex justify-between items-center">
                            <div className="text-sm text-gray-600">
                                {files.length} document{files.length !== 1 ? "s" : ""} total
                            </div>
                            <Button
                                onClick={handleDownloadZip}
                                className="flex items-center gap-2"
                                style={{ backgroundColor: "#0284C7" }}
                            >
                                <Download className="w-4 h-4" />
                                Download All as ZIP
                            </Button>
                        </div>
                    </>
                )}
            </DialogContent>
        </Dialog>
    )
}
