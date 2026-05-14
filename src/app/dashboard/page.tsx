"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Activity, AlertTriangle, MessageSquare, CheckCircle2 } from "lucide-react";
import Link from "next/link";

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-gray-900">Dashboard</h1>
        <p className="text-gray-500">Welcome to FacilityOps Command Center</p>
      </div>

      {/* The 3-Click Rule: Big Boxes */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Box 1: Facility Status */}
        <Card className="border-green-200 bg-green-50 shadow-sm cursor-pointer hover:bg-green-100 transition-colors">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-lg font-semibold text-green-900">Facility Status</CardTitle>
            <CheckCircle2 className="h-6 w-6 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-green-700">All Systems Go</div>
            <p className="text-sm text-green-600 mt-2">Power, HVAC, and Utilities are nominal.</p>
          </CardContent>
        </Card>

        {/* Box 2: Pending Critical Issues */}
        <Link href="/tickets">
          <Card className="border-red-200 bg-red-50 shadow-sm cursor-pointer hover:bg-red-100 transition-colors h-full">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-lg font-semibold text-red-900">Pending Critical Issues</CardTitle>
              <AlertTriangle className="h-6 w-6 text-red-600" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-red-700">2 Alerts</div>
              <ul className="text-sm text-red-600 mt-2 list-disc pl-4 space-y-1">
                <li>Generator 01 Efficiency Drop</li>
                <li>Fire Extinguishers Expiring</li>
              </ul>
            </CardContent>
          </Card>
        </Link>

        {/* Box 3: Inbox */}
        <Link href="/brain">
          <Card className="border-blue-200 bg-blue-50 shadow-sm cursor-pointer hover:bg-blue-100 transition-colors h-full">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-lg font-semibold text-blue-900">Inbox (WhatsApp)</CardTitle>
              <MessageSquare className="h-6 w-6 text-blue-600" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-blue-700">4 New</div>
              <p className="text-sm text-blue-600 mt-2">Messages waiting for action/assignment.</p>
            </CardContent>
          </Card>
        </Link>
      </div>

      <div className="mt-8">
        <h2 className="text-xl font-semibold mb-4 text-gray-900">Quick Actions</h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <Link href="/tickets" className="flex flex-col items-center justify-center p-4 bg-white border border-gray-200 rounded-xl hover:bg-gray-50 shadow-sm">
            <Activity className="h-6 w-6 text-gray-600 mb-2" />
            <span className="text-sm font-medium text-gray-700">Raise Ticket</span>
          </Link>
          <Link href="/brain" className="flex flex-col items-center justify-center p-4 bg-white border border-gray-200 rounded-xl hover:bg-gray-50 shadow-sm">
            <MessageSquare className="h-6 w-6 text-blue-600 mb-2" />
            <span className="text-sm font-medium text-blue-700">Ask AI Brain</span>
          </Link>
          <Link href="/documents" className="flex flex-col items-center justify-center p-4 bg-white border border-gray-200 rounded-xl hover:bg-gray-50 shadow-sm">
            <CheckCircle2 className="h-6 w-6 text-gray-600 mb-2" />
            <span className="text-sm font-medium text-gray-700">Compliance</span>
          </Link>
          <Link href="/assets" className="flex flex-col items-center justify-center p-4 bg-white border border-gray-200 rounded-xl hover:bg-gray-50 shadow-sm">
            <AlertTriangle className="h-6 w-6 text-gray-600 mb-2" />
            <span className="text-sm font-medium text-gray-700">Move Asset</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
