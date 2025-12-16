"use client"

import { useState, useMemo } from "react"
import { Navbar } from "@/components/navbar"
import { HeroSection } from "@/components/hero-section"
import { CuisineFilter } from "@/components/cuisine-filter"
import { RestaurantGrid } from "@/components/restaurant-grid"
import { Chatbot } from "@/components/chatbot"
import { Footer } from "@/components/footer"
import { restaurants } from "@/lib/data"

export default function HomePage() {
  const [selectedCity, setSelectedCity] = useState("All Cities")
  const [selectedCuisine, setSelectedCuisine] = useState("All")
  const [searchQuery, setSearchQuery] = useState("")

  const filteredRestaurants = useMemo(() => {
    return restaurants.filter((restaurant) => {
      // City filter
      if (selectedCity !== "All Cities" && restaurant.city !== selectedCity) {
        return false
      }

      // Cuisine filter
      if (
        selectedCuisine !== "All" &&
        !restaurant.cuisine.some((c) => c.toLowerCase().includes(selectedCuisine.toLowerCase()))
      ) {
        return false
      }

      // Search filter
      if (searchQuery) {
        const query = searchQuery.toLowerCase()
        const matchesName = restaurant.name.toLowerCase().includes(query)
        const matchesCuisine = restaurant.cuisine.some((c) => c.toLowerCase().includes(query))
        const matchesMenu = restaurant.menu.some((item) => item.name.toLowerCase().includes(query))
        if (!matchesName && !matchesCuisine && !matchesMenu) {
          return false
        }
      }

      return true
    })
  }, [selectedCity, selectedCuisine, searchQuery])

  return (
    <div className="min-h-screen bg-background">
      <Navbar
        selectedCity={selectedCity}
        onCityChange={setSelectedCity}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
      />
      <HeroSection />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Section Header */}
        <div className="mb-6">
          <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-2">
            {selectedCity === "All Cities" ? "Popular Restaurants" : `Restaurants in ${selectedCity}`}
          </h2>
          <p className="text-muted-foreground">{filteredRestaurants.length} restaurants found</p>
        </div>

        {/* Cuisine Filter */}
        <div className="mb-8">
          <CuisineFilter selectedCuisine={selectedCuisine} onCuisineChange={setSelectedCuisine} />
        </div>

        {/* Restaurant Grid */}
        <RestaurantGrid restaurants={filteredRestaurants} />
      </main>

      <Footer />
      <Chatbot />
    </div>
  )
}
