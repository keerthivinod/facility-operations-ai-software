"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { FileText, Upload, AlertCircle, Clock, ShieldCheck } from "lucide-react";

const documentsData = [
  {
    id: "DOC-001",
    title: "Fire Safety Audit Report",
    category: "Industrial",
    validUntil: "2024-05-15",
    status: "Expiring Soon",
    daysLeft: 3,
  },
  {
    id: "DOC-002",
    title: "Electrical Compliance (ERLA)",
    category: "Industrial",
    validUntil: "2024-12-01",
    status: "Valid",
    daysLeft: 203,
  },
  {
    id: "DOC-003",
    title: "Bio-Medical Waste License",
    category: "Medical",
    validUntil: "2024-05-01",
    status: "Expired",
    daysLeft: -11,
  },
  {
    id: "DOC-004",
    title: "Building Lease Agreement",
    category: "General",
    validUntil: "2025-10-10",
    status: "Valid",
    daysLeft: 518,
  },
];

export default function DocumentsPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-gray-900">Document Vault</h1>
          <p className="text-gray-500">Compliance & Auto-Expiry Tracking</p>
        </div>
        <div className="flex gap-2">
          <button className="inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 bg-blue-600 text-white hover:bg-blue-700 h-10 px-4 py-2 shadow-sm">
            <Upload className="mr-2 h-4 w-4" /> Upload Document
          </button>
        </div>
      </div>

      {/* Expiry Radar */}
      <div>
        <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
          <AlertCircle className="h-5 w-5 mr-2 text-orange-500" />
          Expiry Radar
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card className="border-red-200 bg-red-50">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-red-800">Critical Expiries (Expired)</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-red-700">1</div>
              <p className="text-xs text-red-600 mt-1">Requires immediate renewal</p>
            </CardContent>
          </Card>
          
          <Card className="border-orange-200 bg-orange-50">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-orange-800">Upcoming (30 Days)</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-orange-700">1</div>
              <p className="text-xs text-orange-600 mt-1">Renewal preparation needed</p>
            </CardContent>
          </Card>

          <Card className="border-green-200 bg-green-50">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-green-800">Compliant (Healthy)</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-700">2</div>
              <p className="text-xs text-green-600 mt-1">Fully up to date</p>
            </CardContent>
          </Card>
        </div>
      </div>

      <Card>
        <div className="p-4 border-b border-gray-200 flex justify-between items-center bg-gray-50 rounded-t-xl">
          <h3 className="font-semibold text-gray-900 flex items-center">
            <ShieldCheck className="h-5 w-5 mr-2 text-gray-500" />
            All Compliance Documents
          </h3>
          <div className="flex space-x-2">
            <select className="h-9 rounded-md border border-gray-300 bg-white px-3 py-1 text-sm">
              <option>All Categories</option>
              <option>Medical</option>
              <option>Industrial</option>
              <option>General</option>
            </select>
          </div>
        </div>
        
        <div className="divide-y divide-gray-200">
          {documentsData.map((doc) => (
            <div key={doc.id} className="p-4 flex flex-col sm:flex-row sm:items-center justify-between hover:bg-gray-50 transition-colors gap-4">
              <div className="flex items-start gap-4">
                <div className="mt-1 p-2 bg-blue-100 rounded-lg text-blue-600">
                  <FileText className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="text-sm font-medium text-gray-900">{doc.title}</h4>
                  <div className="flex items-center gap-3 mt-1 text-xs text-gray-500">
                    <span className="bg-gray-100 px-2 py-0.5 rounded">{doc.category}</span>
                    <span className="flex items-center">
                      <Clock className="h-3 w-3 mr-1" />
                      Valid until: {doc.validUntil}
                    </span>
                  </div>
                </div>
              </div>
              
              <div className="flex items-center gap-4">
                {doc.status === "Expired" && (
                  <Badge variant="destructive">Expired {Math.abs(doc.daysLeft)} days ago</Badge>
                )}
                {doc.status === "Expiring Soon" && (
                  <Badge variant="warning">Expiring in {doc.daysLeft} days</Badge>
                )}
                {doc.status === "Valid" && (
                  <Badge variant="success">Valid</Badge>
                )}
                
                <button className="text-sm text-blue-600 hover:text-blue-800 font-medium">View</button>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
