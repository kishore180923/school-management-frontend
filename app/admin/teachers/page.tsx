"use client";

import React, { useState } from "react";
import Teachertable from "../TeachersManagement/Teachertable";
import AddingTeacher from "../TeachersManagement/AddingTeacher";
import { UserPlus, Download, Filter, Search, Users } from "lucide-react";

export default function TeachersPage() {
  const [showAddTeacher, setShowAddTeacher] = useState(false);

  return (
    <div className="max-w-[1600px] mx-auto space-y-4 animate-in fade-in duration-500">
      {/* Stats Quick View */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
        <div className="md:col-span-4">
          <QuickStat cardTitle="Total Teachers" value="48" subValue="+2 this month" color="blue" />
        </div>
        <div className="md:col-span-3">
          <QuickStat cardTitle="Active Now" value="42" subValue="87% attendance" color="green" />
        </div>
        <div className="md:col-span-3">
          <QuickStat cardTitle="On Leave" value="04" subValue="2 approvals" color="amber" />
        </div>
        <div className="md:col-span-2">
          <QuickStat cardTitle="New Joiners" value="06" subValue="Joiners" color="purple" />
        </div>
      </div>

      {/* Main Content Area */}
      <div className="space-y-4">
        <Teachertable onAddTeacher={() => setShowAddTeacher(true)} />
      </div>

      {/* Add Teacher Modal */}
      {showAddTeacher && (
        <AddingTeacher 
          onClose={() => setShowAddTeacher(false)} 
          onSuccess={() => {
            // refresh data logic here
            console.log("Teacher added successfully!");
          }}
        />
      )}
    </div>
  );
}

function QuickStat({ cardTitle, value, subValue, color }: { cardTitle: string, value: string, subValue: string, color: 'blue' | 'green' | 'amber' | 'purple' }) {
  const colorMap = {
    blue: "bg-blue-600 shadow-blue-500/10",
    green: "bg-emerald-600 shadow-emerald-500/10",
    amber: "bg-amber-600 shadow-amber-500/10",
    purple: "bg-purple-600 shadow-purple-500/10"
  };

  return (
    <div className="bg-white dark:bg-gray-900 p-4 rounded-xl border border-gray-100 dark:border-gray-800 shadow-sm hover:shadow-md transition-shadow group h-full">
      <div className="flex items-center justify-between mb-3">
        <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{cardTitle}</span>
        <div className={`w-1.5 h-1.5 rounded-full ${colorMap[color].split(' ')[0]}`} />
      </div>
      <div className="flex items-end gap-2">
        <h3 className="text-2xl font-black text-gray-900 dark:text-gray-100 leading-none">{value}</h3>
        <span className="text-[10px] font-bold text-gray-400 pb-0.5 whitespace-nowrap">{subValue}</span>
      </div>
      <div className="mt-3 h-1 w-full bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
        <div className={`h-full ${colorMap[color].split(' ')[0]} w-2/3 group-hover:w-full transition-all duration-700`} />
      </div>
    </div>
  );
}
