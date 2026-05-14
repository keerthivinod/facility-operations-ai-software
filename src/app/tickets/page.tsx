"use client";

import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Filter, Plus, Search, MessageSquare, Clock } from "lucide-react";

const ticketsData = [
  {
    id: "TKT-1042",
    title: "Generator Failure in Wing A",
    description: "Main backup generator failed to start during weekly test.",
    status: "Open",
    priority: "Critical",
    assignee: "John Smith",
    createdAt: "2 hours ago",
    comments: 3,
  },
  {
    id: "TKT-1041",
    title: "AC leaking in Room 302",
    description: "Water dripping from the HVAC vent.",
    status: "In-Progress",
    priority: "High",
    assignee: "Sarah Jones",
    createdAt: "5 hours ago",
    comments: 1,
  },
  {
    id: "TKT-1040",
    title: "Replace lights in Lobby",
    description: "3 fluorescent tubes are flickering or out.",
    status: "Resolved",
    priority: "Low",
    assignee: "Mike Chen",
    createdAt: "1 day ago",
    comments: 0,
  },
  {
    id: "TKT-1039",
    title: "Plumbing issue in Staff Restroom",
    description: "Sink drain is clogged.",
    status: "Open",
    priority: "Medium",
    assignee: "Unassigned",
    createdAt: "1 day ago",
    comments: 2,
  },
];

export default function TicketsPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-gray-900">Tickets</h1>
          <p className="text-gray-500">Track and manage facility issues and maintenance requests</p>
        </div>
        <div className="flex gap-2">
          <button className="inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 border border-gray-300 bg-transparent hover:bg-gray-100 h-10 px-4 py-2">
            <Filter className="mr-2 h-4 w-4" /> Filter
          </button>
          <button className="inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 bg-blue-600 text-white hover:bg-blue-700 h-10 px-4 py-2 shadow-sm">
            <Plus className="mr-2 h-4 w-4" /> New Ticket
          </button>
        </div>
      </div>

      <Card>
        <div className="p-4 border-b border-gray-200">
          <div className="flex gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-gray-500" />
              <input
                type="text"
                placeholder="Search tickets by title or ID..."
                className="w-full pl-9 h-10 rounded-md border border-gray-300 bg-white px-3 py-2 text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent"
              />
            </div>
            <select className="h-10 rounded-md border border-gray-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent w-40">
              <option>All Status</option>
              <option>Open</option>
              <option>In-Progress</option>
              <option>Resolved</option>
              <option>Closed</option>
            </select>
          </div>
        </div>
        
        <div className="divide-y divide-gray-200">
          {ticketsData.map((ticket) => (
            <div key={ticket.id} className="p-4 sm:p-6 hover:bg-gray-50 transition-colors">
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-medium text-gray-500">{ticket.id}</span>
                    <Badge variant={
                      ticket.priority === "Critical" ? "destructive" : 
                      ticket.priority === "High" ? "warning" : 
                      ticket.priority === "Medium" ? "secondary" : "default"
                    }>
                      {ticket.priority}
                    </Badge>
                    <Badge variant={
                      ticket.status === "Open" ? "destructive" : 
                      ticket.status === "In-Progress" ? "warning" : 
                      "success"
                    }>
                      {ticket.status}
                    </Badge>
                  </div>
                  <h3 className="text-base font-semibold text-gray-900">{ticket.title}</h3>
                  <p className="text-sm text-gray-600 line-clamp-2">{ticket.description}</p>
                </div>
                
                <div className="flex flex-row sm:flex-col items-center sm:items-end justify-between sm:justify-start gap-4 sm:gap-2">
                  <div className="flex -space-x-2">
                    {ticket.assignee !== "Unassigned" ? (
                      <div className="h-8 w-8 rounded-full bg-blue-100 border-2 border-white flex items-center justify-center text-xs font-medium text-blue-700" title={ticket.assignee}>
                        {ticket.assignee.split(' ').map(n => n[0]).join('')}
                      </div>
                    ) : (
                      <span className="text-sm text-gray-500 italic">Unassigned</span>
                    )}
                  </div>
                  <div className="flex items-center gap-3 text-sm text-gray-500">
                    <div className="flex items-center gap-1">
                      <MessageSquare className="h-4 w-4" />
                      <span>{ticket.comments}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="h-4 w-4" />
                      <span>{ticket.createdAt}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
