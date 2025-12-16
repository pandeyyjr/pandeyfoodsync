"use client"

import { cuisineFilters } from "@/lib/data"
import { cn } from "@/lib/utils"

interface CuisineFilterProps {
  selectedCuisine: string
  onCuisineChange: (cuisine: string) => void
}

export function CuisineFilter({ selectedCuisine, onCuisineChange }: CuisineFilterProps) {
  return (
    <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
      {cuisineFilters.map((cuisine) => (
        <button
          key={cuisine}
          onClick={() => onCuisineChange(cuisine)}
          className={cn(
            "px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all duration-200",
            selectedCuisine === cuisine
              ? "bg-primary text-primary-foreground shadow-md shadow-primary/25"
              : "bg-secondary text-secondary-foreground hover:bg-secondary/80",
          )}
        >
          {cuisine}
        </button>
      ))}
    </div>
  )
}
