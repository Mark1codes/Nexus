"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"

const collections = [
  {
    id: "essentials",
    number: "01",
    tagline: "DAILY UNIFORM",
    title: "Minimalist Essentials",
    description: "Precision-cut silhouettes crafted from premium organic cotton. Designed to maintain fit, shape, and comfort through years of wear.",
    image: "/Casual Cotton2.jpg",
    accentColor: "#E6D7C3",
    tag: "RESTOCKED",
    categoryLink: "/products",
    trendingItems: [
      { id: 4, name: "Casual Cotton Tee", price: "$35.99", image: "/Casual Cotton2.jpg" },
      { id: 2, name: "Minimalist White Shirt", price: "$59.99", image: "/white-dress-shirt.jpg" }
    ]
  },
  {
    id: "knits",
    number: "02",
    tagline: "PREMIUM MERINO",
    title: "Architectural Knitwear",
    description: "Heavyweight construction and clean lines meet exceptional softness. Crafted from fine merino wool with reinforced ribbed finishings.",
    image: "/Sweater1.jpg",
    accentColor: "#4C4E52",
    tag: "NEW IN",
    categoryLink: "/products",
    trendingItems: [
      { id: 7, name: "Merino Wool Sweater", price: "$129.99", image: "/Sweater1.jpg" },
      { id: 9, name: "Summer Linen Shirt", price: "$65.99", image: "/Summerlinear.jpg" }
    ]
  },
  {
    id: "outerwear",
    number: "03",
    tagline: "UTILITY TAILORING",
    title: "Structured Outerwear",
    description: "Double-faced heavy wool blends designed to insulate and protect. Tailored structures featuring drop shoulders and deep inset pockets.",
    image: "/WoolCoat.jpg",
    accentColor: "#A3805D",
    tag: "LIMITED EDITION",
    categoryLink: "/products",
    trendingItems: [
      { id: 10, name: "Structured Wool Coat", price: "$199.99", image: "/WoolCoat.jpg" },
      { id: 8, name: "Premium Leather Jacket", price: "$249.99", image: "/Leather1.jpg" }
    ]
  }
]

export default function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [isTransitioning, setIsTransitioning] = useState(false)

  const slide = collections[currentSlide]

  const nextSlide = () => {
    if (isTransitioning) return
    setIsTransitioning(true)
    setTimeout(() => {
      setCurrentSlide((prev) => (prev + 1) % collections.length)
      setIsTransitioning(false)
    }, 400)
  }

  const prevSlide = () => {
    if (isTransitioning) return
    setIsTransitioning(true)
    setTimeout(() => {
      setCurrentSlide((prev) => (prev - 1 + collections.length) % collections.length)
      setIsTransitioning(false)
    }, 400)
  }

  // Auto-play interval
  useEffect(() => {
    const timer = setInterval(() => {
      nextSlide()
    }, 8000)
    return () => clearInterval(timer)
  }, [currentSlide])

  return (
    <section className="relative w-full py-12 md:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 border-b border-border bg-background overflow-hidden animate-fadeIn">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Side (lg:col-span-7) - Editorial Details & Shop Links */}
          <div className="lg:col-span-7 flex flex-col justify-center pr-0 lg:pr-8 space-y-8 order-2 lg:order-1">
            
            {/* Header Title Block */}
            <div className={`space-y-6 transition-opacity duration-300 ${isTransitioning ? "opacity-0" : "opacity-100"}`}>
              <span className="text-[11px] tracking-[0.25em] font-bold text-accent uppercase block">
                {slide.tagline}
              </span>
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-light tracking-tight text-foreground leading-tight">
                {slide.title}
              </h1>
              <p className="text-base sm:text-lg text-muted-foreground leading-relaxed max-w-xl">
                {slide.description}
              </p>

              <div className="pt-2">
                <Link href={slide.categoryLink}>
                  <Button size="lg" className="gap-2 group shadow-xs">
                    Discover Collection
                    <ArrowRight className="w-4.5 h-4.5 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Link>
              </div>
            </div>

            {/* Trending Items Drawer */}
            <div className="pt-8 border-t border-border/60 max-w-xl space-y-4">
              <span className="text-[10px] tracking-widest font-bold text-muted-foreground uppercase block">
                Trending In This Look
              </span>
              
              <div className="grid grid-cols-2 gap-4">
                {slide.trendingItems.map((item) => (
                  <Link 
                    key={item.id} 
                    href={`/products/${item.id}`} 
                    className="group flex gap-3 items-center p-2 rounded-xl hover:bg-secondary/40 border border-transparent hover:border-border/40 transition-all duration-200"
                  >
                    <div className="w-12 h-12 rounded-lg overflow-hidden bg-secondary shrink-0">
                      <img 
                        src={item.image} 
                        alt={item.name} 
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" 
                      />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-medium text-foreground truncate group-hover:text-accent transition-colors">
                        {item.name}
                      </p>
                      <p className="text-[11px] text-muted-foreground mt-0.5">
                        {item.price}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

          </div>

          {/* Right Side (lg:col-span-5) - Medium Sized Lookbook Carousel */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center order-1 lg:order-2">
            
            {/* Medium size card container */}
            <div className="relative w-full max-w-sm sm:max-w-md aspect-[3/4] rounded-2xl overflow-hidden border border-border/80 shadow-lg bg-secondary/20 group">
              
              {/* Image Transition Layer */}
              <div className={`w-full h-full relative transition-all duration-500 ease-in-out ${isTransitioning ? "opacity-45 scale-102 blur-xs" : "opacity-100 scale-100 blur-0"}`}>
                <img
                  src={slide.image}
                  alt={slide.title}
                  className="w-full h-full object-cover object-center transition-transform duration-1000"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/10" />
              </div>

              {/* Number and Release Tag overlays */}
              <div className="absolute bottom-6 left-6 flex items-end gap-6 text-white z-10">
                <span className="font-mono text-4xl font-light tracking-tighter select-none">
                  {slide.number}
                </span>
                <div className="border-l border-white/30 pl-4 py-1">
                  <span className="text-[9px] tracking-widest font-bold uppercase text-white/70 block mb-0.5">
                    {slide.tagline}
                  </span>
                  <span className="text-xs font-semibold tracking-wide block">
                    {slide.tag}
                  </span>
                </div>
              </div>

              {/* Next/Prev Navigation Arrows */}
              <div className="absolute bottom-6 right-6 flex gap-2 z-20">
                <button
                  onClick={prevSlide}
                  className="w-9 h-9 rounded-full border border-white/20 bg-black/35 hover:bg-black/60 text-white flex items-center justify-center transition-all backdrop-blur-xs hover:scale-105 active:scale-95"
                  aria-label="Previous image"
                >
                  <ChevronLeft className="w-4.5 h-4.5" />
                </button>
                <button
                  onClick={nextSlide}
                  className="w-9 h-9 rounded-full border border-white/20 bg-black/35 hover:bg-black/60 text-white flex items-center justify-center transition-all backdrop-blur-xs hover:scale-105 active:scale-95"
                  aria-label="Next image"
                >
                  <ChevronRight className="w-4.5 h-4.5" />
                </button>
              </div>

              {/* Slide dots overlay */}
              <div className="absolute top-4 left-6 flex gap-1.5 z-20">
                {collections.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => {
                      if (idx === currentSlide) return
                      setIsTransitioning(true)
                      setTimeout(() => {
                        setCurrentSlide(idx)
                        setIsTransitioning(false)
                      }, 400)
                    }}
                    className={`h-1 rounded-full transition-all duration-300 ${
                      idx === currentSlide ? "w-6 bg-white" : "w-1 bg-white/40 hover:bg-white/80"
                    }`}
                    title={`Slide ${idx + 1}`}
                  />
                ))}
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
