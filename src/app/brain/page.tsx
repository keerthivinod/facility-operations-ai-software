"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Send, Bot, User, Sparkles } from "lucide-react";

export default function BrainPage() {
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content: "Hello! I am the FacilityOps AI Brain. I monitor 100% of your facility's real-time state. What would you like to know or do?",
    },
    {
      role: "user",
      content: "What's the status of Generator 01?",
    },
    {
      role: "assistant",
      content: "Generator 01 is showing early signs of injector clogging. Fuel efficiency has dropped by 5% compared to the last 10 runs. I recommend scheduling a cleaning within 48 hours to prevent breakdown during the next power cut. Shall I draft a maintenance ticket for Rajan?",
      isActionable: true,
    }
  ]);
  const [input, setInput] = useState("");

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    
    // Simulate adding user message
    setMessages([...messages, { role: "user", content: input }]);
    setInput("");
    
    // Simulate AI response
    setTimeout(() => {
      setMessages(prev => [...prev, {
        role: "assistant",
        content: "I've analyzed the current data. Processing your request...",
      }]);
    }, 1000);
  };

  return (
    <div className="space-y-6 h-[calc(100vh-8rem)] flex flex-col">
      <div className="flex-shrink-0">
        <h1 className="text-2xl font-bold tracking-tight text-gray-900 flex items-center">
          <Sparkles className="h-6 w-6 mr-2 text-blue-600" />
          Omniscient AI Brain
        </h1>
        <p className="text-gray-500">Ask anything about assets, staff, compliance, or utilities.</p>
      </div>

      <Card className="flex-1 flex flex-col min-h-0">
        <CardHeader className="border-b border-gray-200 bg-gray-50 flex-shrink-0 py-3">
          <CardTitle className="text-sm font-medium flex items-center">
            <Bot className="h-5 w-5 mr-2 text-blue-600" />
            Active Session
          </CardTitle>
        </CardHeader>
        
        <CardContent className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.map((msg, idx) => (
            <div key={idx} className={`flex items-start gap-3 ${msg.role === "user" ? "flex-row-reverse" : ""}`}>
              <div className={`flex-shrink-0 h-8 w-8 rounded-full flex items-center justify-center ${
                msg.role === "assistant" ? "bg-blue-100 text-blue-600" : "bg-gray-800 text-white"
              }`}>
                {msg.role === "assistant" ? <Bot className="h-5 w-5" /> : <User className="h-5 w-5" />}
              </div>
              <div className={`px-4 py-3 rounded-2xl max-w-[85%] text-sm ${
                msg.role === "assistant" 
                  ? "bg-gray-100 text-gray-800 rounded-tl-sm" 
                  : "bg-blue-600 text-white rounded-tr-sm"
              }`}>
                {msg.content}
                
                {msg.isActionable && (
                  <div className="mt-3 pt-3 border-t border-gray-200 flex gap-2">
                    <button className="px-3 py-1.5 bg-blue-600 text-white rounded text-xs font-medium hover:bg-blue-700 transition-colors">
                      Create Ticket
                    </button>
                    <button className="px-3 py-1.5 bg-white border border-gray-300 text-gray-700 rounded text-xs font-medium hover:bg-gray-50 transition-colors">
                      Ignore for now
                    </button>
                  </div>
                )}
              </div>
            </div>
          ))}
        </CardContent>
        
        <div className="p-4 bg-white border-t border-gray-200 flex-shrink-0">
          <form onSubmit={handleSend} className="relative flex items-center">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="e.g., Show me the Diesel report for last month..."
              className="w-full pl-4 pr-12 h-12 rounded-full border border-gray-300 bg-gray-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent text-sm"
            />
            <button 
              type="submit"
              disabled={!input.trim()}
              className="absolute right-2 p-2 rounded-full text-blue-600 hover:bg-blue-50 disabled:text-gray-400 disabled:hover:bg-transparent transition-colors"
            >
              <Send className="h-5 w-5" />
            </button>
          </form>
        </div>
      </Card>
    </div>
  );
}
