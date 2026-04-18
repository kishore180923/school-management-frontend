"use client";

import React, { useState } from "react";
import { Search, Filter, X, ChevronDown, Calendar, SlidersHorizontal } from "lucide-react";
import { cn } from "@/lib/utils";
import { FilterField } from "@/constants/filters";

interface FilterBarProps {
  fields: FilterField[];
  onFilterChange: (filters: Record<string, any>) => void;
  title?: string;
}

export function FilterBar({ fields, onFilterChange, title }: FilterBarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [activeFilters, setActiveFilters] = useState<Record<string, any>>({});
  const [searchQuery, setSearchQuery] = useState("");

  const handleInputChange = (id: string, value: any) => {
    const newFilters = { ...activeFilters, [id]: value };
    if (!value || value === "") {
      delete newFilters[id];
    }
    setActiveFilters(newFilters);
    onFilterChange({ ...newFilters, search: searchQuery });
  };

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const query = e.target.value;
    setSearchQuery(query);
    onFilterChange({ ...activeFilters, search: query });
  };

  const clearFilters = () => {
    setActiveFilters({});
    setSearchQuery("");
    onFilterChange({});
  };

  const activeCount = Object.keys(activeFilters).length + (searchQuery ? 1 : 0);

  return (
    <div className="w-full bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden mb-6 transition-all duration-300">
      {/* Top Bar */}
      <div className="p-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
          <input
            type="text"
            value={searchQuery}
            onChange={handleSearchChange}
            placeholder={fields.find(f => f.id === "search")?.placeholder || "Search..."}
            className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
          />
        </div>

        <div className="flex items-center gap-3">
          {activeCount > 0 && (
            <button
              onClick={clearFilters}
              className="text-sm text-gray-500 hover:text-red-600 flex items-center gap-1 transition-colors"
            >
              <X size={14} />
              Clear
            </button>
          )}
          
          <button
            onClick={() => setIsOpen(!isOpen)}
            className={cn(
              "flex items-center gap-2 px-4 py-2 rounded-lg border transition-all duration-300 font-medium text-sm",
              isOpen 
                ? "bg-blue-600 text-white border-blue-600 shadow-lg shadow-blue-500/20" 
                : "bg-white text-gray-700 border-gray-200 hover:border-gray-300 hover:bg-gray-50"
            )}
          >
            <SlidersHorizontal size={18} />
            Filters
            {activeCount > 0 && !isOpen && (
              <span className="ml-1 px-1.5 py-0.5 bg-blue-100 text-blue-600 text-[10px] rounded-full font-bold">
                {activeCount}
              </span>
            )}
            <ChevronDown size={16} className={cn("transition-transform duration-300", isOpen && "rotate-180")} />
          </button>
        </div>
      </div>

      {/* Expandable Filter Section */}
      <div 
        className={cn(
          "grid transition-all duration-300 ease-in-out border-t border-gray-100 bg-gray-50/50",
          isOpen ? "grid-rows-[1fr] opacity-100 p-4" : "grid-rows-[0fr] opacity-0"
        )}
      >
        <div className="overflow-hidden">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {fields.filter(f => f.id !== "search").map((field) => (
              <div key={field.id} className="space-y-1.5">
                <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  {field.label}
                </label>
                
                {field.type === "select" ? (
                  <select
                    value={activeFilters[field.id] || ""}
                    onChange={(e) => handleInputChange(field.id, e.target.value)}
                    className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                  >
                    <option value="">All {field.label}s</option>
                    {field.options?.map(opt => (
                      <option key={opt.value} value={opt.value}>{opt.label}</option>
                    ))}
                  </select>
                ) : field.type === "date" ? (
                  <div className="relative">
                    <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                    <input
                      type="date"
                      value={activeFilters[field.id] || ""}
                      onChange={(e) => handleInputChange(field.id, e.target.value)}
                      className="w-full pl-10 pr-3 py-2 bg-white border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                    />
                  </div>
                ) : (
                  <input
                    type="text"
                    value={activeFilters[field.id] || ""}
                    onChange={(e) => handleInputChange(field.id, e.target.value)}
                    placeholder={`Enter ${field.label.toLowerCase()}...`}
                    className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                  />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
