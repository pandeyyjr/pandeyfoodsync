"use client"

import { useState } from "react"
import { Star, Clock, ChevronDown, ChevronUp, Leaf } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import type { Restaurant } from "@/lib/data"
import { cn } from "@/lib/utils"

interface RestaurantCardProps {
  restaurant: Restaurant
}

export function RestaurantCard({ restaurant }: RestaurantCardProps) {
  const [showMenu, setShowMenu] = useState(false)

  return (
    <Card className="group overflow-hidden border-border hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
      {/* Image Container */}
      <div className="relative overflow-hidden">
        <img
          src={restaurant.image || "/placeholder.svg"}
          alt={restaurant.name}
          className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {restaurant.isPromoted && (
          <Badge className="absolute top-3 left-3 bg-accent text-accent-foreground border-0">Promoted</Badge>
        )}
        {restaurant.discount && (
          <Badge className="absolute bottom-3 left-3 bg-primary text-primary-foreground border-0">
            {restaurant.discount}
          </Badge>
        )}
      </div>

      <CardContent className="p-4">
        {/* Header */}
        <div className="flex items-start justify-between mb-2">
          <div>
            <h3 className="font-semibold text-lg text-card-foreground group-hover:text-primary transition-colors">
              {restaurant.name}
            </h3>
            <p className="text-sm text-muted-foreground">{restaurant.cuisine.join(", ")}</p>
          </div>
          <div className="flex items-center gap-1 bg-green-500/10 px-2 py-1 rounded-md">
            <Star className="w-4 h-4 text-green-600 fill-green-600" />
            <span className="text-sm font-semibold text-green-600">{restaurant.rating}</span>
          </div>
        </div>

        {/* Details */}
        <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
          <span className="flex items-center gap-1">
            <Clock className="w-4 h-4" />
            {restaurant.deliveryTime}
          </span>
          <span>{restaurant.priceRange}</span>
          <span>{restaurant.reviewCount.toLocaleString()} reviews</span>
        </div>

        {/* Menu Toggle */}
        <Button
          variant="ghost"
          className="w-full justify-between text-primary hover:bg-primary/5"
          onClick={() => setShowMenu(!showMenu)}
        >
          <span>View Menu ({restaurant.menu.length} items)</span>
          {showMenu ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </Button>

        {/* Menu Preview */}
        <div
          className={cn(
            "grid gap-3 overflow-hidden transition-all duration-300",
            showMenu ? "max-h-[500px] mt-4 opacity-100" : "max-h-0 opacity-0",
          )}
        >
          {restaurant.menu.map((item) => (
            <div
              key={item.id}
              className="flex items-center gap-3 p-3 rounded-lg bg-secondary/50 hover:bg-secondary transition-colors"
            >
              <img
                src={item.image || "/placeholder.svg"}
                alt={item.name}
                className="w-16 h-16 rounded-lg object-cover"
              />
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  {item.isVeg ? (
                    <span className="w-4 h-4 border-2 border-green-600 rounded flex items-center justify-center">
                      <Leaf className="w-2.5 h-2.5 text-green-600" />
                    </span>
                  ) : (
                    <span className="w-4 h-4 border-2 border-red-500 rounded flex items-center justify-center">
                      <span className="w-2 h-2 bg-red-500 rounded-full" />
                    </span>
                  )}
                  <h4 className="font-medium text-sm text-card-foreground truncate">{item.name}</h4>
                  {item.isBestseller && (
                    <Badge variant="secondary" className="text-xs bg-accent/20 text-accent border-0">
                      Bestseller
                    </Badge>
                  )}
                </div>
                <p className="text-xs text-muted-foreground line-clamp-1 mt-1">{item.description}</p>
              </div>
              <div className="text-right shrink-0">
                <p className="font-semibold text-card-foreground">₹{item.price}</p>
                <Button
                  size="sm"
                  variant="outline"
                  className="mt-1 h-7 text-xs border-primary text-primary hover:bg-primary hover:text-primary-foreground bg-transparent"
                >
                  Add
                </Button>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
