"use client";

import { useMemo, useState } from "react";
import { Search, Check, X } from "lucide-react";
import { skillIcons } from "@/constants/skill.icons";

interface SkillIconPickerProps {
  value: string;
  onChange: (icon: string) => void;
}

export default function SkillIconPicker({
  value,
  onChange,
}: SkillIconPickerProps) {
  const [search, setSearch] = useState("");

  const filteredIcons = useMemo(() => {
    const query = search.trim().toLowerCase();

    if (!query) return skillIcons;

    return skillIcons.filter((icon) => {
      return (
        icon.label.toLowerCase().includes(query) ||
        icon.name.toLowerCase().includes(query) ||
        icon.keywords.some((keyword) => keyword.toLowerCase().includes(query))
      );
    });
  }, [search]);

  return (
    <div className="space-y-3">
      {/* Search */}
      <div className="relative">
        <Search size={18} className="absolute left-3 top-3 text-gray-400" />

        <input
          type="text"
          placeholder="Search skill icons..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full rounded-lg border border-gray-200 py-2.5 pl-10 pr-10 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
        />

        {search && (
          <button
            type="button"
            onClick={() => setSearch("")}
            aria-label="Clear search"
            className="absolute right-3 top-3 text-gray-400 hover:text-gray-700"
          >
            <X size={18} />
          </button>
        )}
      </div>

      {/* Selected Icon */}
      {value && (
        <div className="flex items-center justify-between rounded-lg border border-blue-200 bg-blue-50 px-3 py-2">
          <div className="flex items-center gap-2">
            {(() => {
              const selectedIcon = skillIcons.find(
                (icon) => icon.name === value,
              );

              if (!selectedIcon) return null;

              const Icon = selectedIcon.component;

              return (
                <>
                  <Icon size={20} className="text-blue-600" />
                  <span className="text-sm font-medium text-blue-700">
                    {selectedIcon.label}
                  </span>
                </>
              );
            })()}
          </div>

          <button
            type="button"
            onClick={() => onChange("")}
            className="text-xs text-blue-600 hover:text-blue-800"
          >
            Remove
          </button>
        </div>
      )}

      {/* Icon Grid */}
      <div className="grid max-h-72 grid-cols-3 gap-2 overflow-y-auto sm:grid-cols-4 md:grid-cols-5">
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
              title={icon.label}
              className={`relative flex flex-col items-center justify-center gap-2 rounded-lg border p-3 text-center transition
                ${
                  selected
                    ? "border-blue-500 bg-blue-50 text-blue-600"
                    : "border-gray-200 text-gray-600 hover:border-blue-300 hover:bg-gray-50"
                }`}
            >
              <Icon size={23} />

              <span className="line-clamp-1 text-xs font-medium">
                {icon.label}
              </span>

              {selected && (
                <Check
                  size={14}
                  className="absolute right-1 top-1 text-blue-600"
                />
              )}
            </button>
          );
        })}

        {filteredIcons.length === 0 && (
          <div className="col-span-full py-8 text-center">
            <Search className="mx-auto mb-2 text-gray-400" size={25} />
            <p className="text-sm font-medium text-gray-600">No icons found</p>
            <p className="mt-1 text-xs text-gray-400">Try another keyword.</p>
          </div>
        )}
      </div>

      <p className="text-xs text-gray-500">
        {filteredIcons.length} icons available
      </p>
    </div>
  );
}
