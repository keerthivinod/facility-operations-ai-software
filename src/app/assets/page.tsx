"use client";

import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Plus, Search, MoreVertical, QrCode, ChevronRight, ChevronDown } from "lucide-react";
import { useState } from "react";

interface Asset {
  id: string;
  name: string;
  type: string;
  status: string;
  criticality: string;
  lastMaintenance: string;
  nextMaintenance: string;
  children?: Asset[];
}

const assetsData: Asset[] = [
  {
    id: "AST-001",
    name: "Main Block",
    type: "Building",
    status: "Operational",
    criticality: "Medium",
    lastMaintenance: "-",
    nextMaintenance: "-",
    children: [
      {
        id: "AST-001-F2",
        name: "Floor 2",
        type: "Floor",
        status: "Operational",
        criticality: "Medium",
        lastMaintenance: "-",
        nextMaintenance: "-",
        children: [
          {
            id: "AST-001-F2-R204",
            name: "Room 204",
            type: "Room",
            status: "Operational",
            criticality: "Medium",
            lastMaintenance: "-",
            nextMaintenance: "-",
            children: [
              {
                id: "AST-001-F2-R204-ICU",
                name: "ICU Cabinet",
                type: "Furniture",
                status: "Operational",
                criticality: "Medium",
                lastMaintenance: "-",
                nextMaintenance: "-",
                children: [
                  {
                    id: "AST-001-F2-R204-ICU-M3",
                    name: "Cardiac Monitor #3",
                    type: "Medical",
                    status: "Requires Maintenance",
                    criticality: "Critical",
                    lastMaintenance: "2023-11-20",
                    nextMaintenance: "2024-05-20",
                  }
                ]
              }
            ]
          }
        ]
      }
    ]
  },
  {
    id: "AST-002",
    name: "Main Backup Generator",
    type: "Power",
    status: "Operational",
    criticality: "Critical",
    lastMaintenance: "2023-10-15",
    nextMaintenance: "2024-04-15",
  },
  {
    id: "AST-003",
    name: "HVAC Unit A - North Wing",
    type: "HVAC",
    status: "Requires Maintenance",
    criticality: "High",
    lastMaintenance: "2023-09-01",
    nextMaintenance: "2024-03-01",
  },
];

// Helper component for recursive rendering
function AssetRow({ asset, depth = 0 }: { asset: Asset; depth?: number }) {
  const [expanded, setExpanded] = useState(depth === 0);
  const hasChildren = asset.children && asset.children.length > 0;

  return (
    <>
      <tr className="bg-white border-b border-gray-200 hover:bg-gray-50 transition-colors">
        <td className="px-6 py-4">
          <div className="flex items-center" style={{ paddingLeft: `${depth * 1.5}rem` }}>
            {hasChildren ? (
              <button onClick={() => setExpanded(!expanded)} className="mr-2 text-gray-500 hover:text-gray-700">
                {expanded ? <ChevronDown className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
              </button>
            ) : (
              <span className="w-6 inline-block" />
            )}
            <div>
              <div className="font-medium text-gray-900">{asset.name}</div>
              <div className="text-gray-500 text-xs mt-1">{asset.id}</div>
            </div>
          </div>
        </td>
        <td className="px-6 py-4 text-gray-600">{asset.type}</td>
        <td className="px-6 py-4">
          <Badge variant={asset.status === "Operational" ? "success" : asset.status === "Offline" ? "destructive" : "warning"}>
            {asset.status}
          </Badge>
        </td>
        <td className="px-6 py-4">
          <Badge variant={asset.criticality === "Critical" ? "destructive" : asset.criticality === "High" ? "warning" : "default"}>
            {asset.criticality}
          </Badge>
        </td>
        <td className="px-6 py-4 text-gray-600">{asset.nextMaintenance}</td>
        <td className="px-6 py-4 text-right">
          <button className="text-gray-400 hover:text-gray-600 p-1 rounded hover:bg-gray-100">
            <MoreVertical className="h-5 w-5" />
          </button>
        </td>
      </tr>
      {expanded && hasChildren && asset.children!.map((child) => (
        <AssetRow key={child.id} asset={child} depth={depth + 1} />
      ))}
    </>
  );
}

export default function AssetsPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-gray-900">Assets</h1>
          <p className="text-gray-500">Manage equipment and hierarchy</p>
        </div>
        <div className="flex gap-2">
          <button className="inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 border border-gray-300 bg-white text-gray-700 hover:bg-gray-100 h-10 px-4 py-2 shadow-sm">
            <QrCode className="mr-2 h-4 w-4" /> Scan QR
          </button>
          <button className="inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 bg-blue-600 text-white hover:bg-blue-700 h-10 px-4 py-2 shadow-sm">
            <Plus className="mr-2 h-4 w-4" /> Add Asset
          </button>
        </div>
      </div>

      <Card>
        <div className="p-4 border-b border-gray-200">
          <div className="relative">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-gray-500" />
            <input
              type="text"
              placeholder="Search assets by name or ID..."
              className="w-full pl-9 h-10 rounded-md border border-gray-300 bg-white px-3 py-2 text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent"
            />
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="text-xs text-gray-500 uppercase bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 font-medium">Asset ID & Name</th>
                <th className="px-6 py-3 font-medium">Type</th>
                <th className="px-6 py-3 font-medium">Status</th>
                <th className="px-6 py-3 font-medium">Criticality</th>
                <th className="px-6 py-3 font-medium">Next Maintenance</th>
                <th className="px-6 py-3 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {assetsData.map((asset) => (
                <AssetRow key={asset.id} asset={asset} />
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
