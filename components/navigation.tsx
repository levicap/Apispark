"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Menu, X } from "lucide-react"

export function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "bg-background/95 backdrop-blur-sm border-b border-border" : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M12 2L2 7L12 12L22 7L12 2Z"
                  stroke="white"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M2 17L12 22L22 17"
                  stroke="white"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M2 12L12 17L22 12"
                  stroke="white"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <span className="text-2xl font-bold text-foreground">APISpark</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link href="#product" className="text-foreground hover:text-primary transition-colors">
              Product
            </Link>
            <Link href="#company" className="text-foreground hover:text-primary transition-colors">
              Company
            </Link>
            <Link href="#technology" className="text-foreground hover:text-primary transition-colors">
              Technology
            </Link>
            <Link href="#investors" className="text-foreground hover:text-primary transition-colors">
              Investors
            </Link>
            <Button variant="outline" asChild>
              <Link href="#contact">Contact</Link>
            </Button>
            <Button asChild>
              <Link href="#demo">Try APISpark</Link>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button className="md:hidden" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-background border-t border-border">
            <div className="px-2 pt-2 pb-3 space-y-1">
              <Link href="#product" className="block px-3 py-2 text-foreground hover:text-primary">
                Product
              </Link>
              <Link href="#company" className="block px-3 py-2 text-foreground hover:text-primary">
                Company
              </Link>
              <Link href="#technology" className="block px-3 py-2 text-foreground hover:text-primary">
                Technology
              </Link>
              <Link href="#investors" className="block px-3 py-2 text-foreground hover:text-primary">
                Investors
              </Link>
              <div className="px-3 py-2 space-y-2">
                <Button variant="outline" className="w-full bg-transparent" asChild>
                  <Link href="#contact">Contact</Link>
                </Button>
                <Button className="w-full" asChild>
                  <Link href="#demo">Try APISpark</Link>
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
