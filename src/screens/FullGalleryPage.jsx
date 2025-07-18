"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"


export function GalleryFilter({ categories, onFilterChange }) {
  const [activeFilter, setActiveFilter] = useState("all")

  const handleFilterClick = (category) => {
    setActiveFilter(category)
    onFilterChange(category)
  }

  return (
    <div className="flex flex-wrap gap-2 justify-center mb-8">
      <Button
        variant={activeFilter === "all" ? "default" : "outline"}
        className={activeFilter === "all" ? "bgblue" : ""}
        onClick={() => handleFilterClick("all")}
      >
        All
      </Button>
      {categories.map((category) => (
        <Button
          key={category}
          variant={activeFilter === category ? "default" : "outline"}
          className={activeFilter === category ? "bgblue" : ""}
          onClick={() => handleFilterClick(category)}
        >
          {category}
        </Button>
      ))}
    </div>
  )
}
