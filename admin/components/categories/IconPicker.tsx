"use client";

import { useState } from "react";
import { Search, Check } from "lucide-react";

import { categoryIcons } from "@/constants/category.icons";

interface IconPickerProps {
  value: string;
  onChange: (icon: string) => void;
}

export default function IconPicker({ value, onChange }: IconPickerProps) {
  const [search, setSearch] = useState("");

  const filteredIcons = categoryIcons.filter(
    (icon) =>
      icon.label.toLowerCase().includes(search.toLowerCase()) ||
      icon.name.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div className="space-y-3">
      {/* Search */}
      <div className="relative">
        <Search size={18} className="absolute left-3 top-3 text-gray-400" />

        <input
          type="text"
          placeholder="Search icons..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full rounded-lg border border-gray-200 py-2.5 pl-10 pr-3 outline-none focus:border-blue-500"
        />
      </div>

      {/* Icon Grid */}
      <div className="grid grid-cols-4 sm:grid-cols-5 gap-3 max-h-64 overflow-y-auto">
        {filteredIcons.map((icon) => {
          const Icon = icon.component;
          const selected = value === icon.name;

          return (
            <button
              key={icon.name}
              type="button"
              onClick={() => onChange(icon.name)}
              aria-label={`Select ${icon.label} icon`}
              aria-pressed={selected}
              className={`relative flex flex-col items-center gap-2 rounded-lg border p-3 transition
                ${
                  selected
                    ? "border-blue-500 bg-blue-50 text-blue-600"
                    : "border-gray-200 hover:border-blue-300"
                }`}
            >
              <Icon size={24} />

              <span className="text-xs">{icon.label}</span>

              {selected && (
                <Check size={14} className="absolute right-1 top-1" />
              )}
            </button>
          );
        })}

        {filteredIcons.length === 0 && (
          <p className="col-span-full py-5 text-center text-sm text-gray-500">
            No icons found.
          </p>
        )}
      </div>
    </div>
  );
}
