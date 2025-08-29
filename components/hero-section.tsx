import { Button } from "@/components/ui/button"
import { ArrowRight, Play, Zap, Code, Cpu } from "lucide-react"
import Link from "next/link"

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-background via-card to-background overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-balance mb-6">
            The Future of
            <span className="text-primary block">API Development</span>
          </h1>

          <p className="text-xl md:text-2xl text-muted-foreground text-balance mb-8 max-w-3xl mx-auto leading-relaxed">
            APISpark is revolutionizing the $240B API development market with drag-and-drop simplicity and AI-powered
            code generation. Launching November 2025 - join us in transforming how developers build APIs.
          </p>

          <div className="flex flex-wrap justify-center gap-6 mb-8">
            <div className="flex items-center gap-2 text-muted-foreground">
              <Zap className="h-5 w-5 text-primary" />
              <span>Visual API Builder</span>
            </div>
            <div className="flex items-center gap-2 text-muted-foreground">
              <Cpu className="h-5 w-5 text-primary" />
              <span>AI Code Generation</span>
            </div>
            <div className="flex items-center gap-2 text-muted-foreground">
              <Code className="h-5 w-5 text-primary" />
              <span>One-Click Deployment</span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <Button size="lg" className="text-lg px-8 py-4" asChild>
              <Link href="#invest">
                Investment Opportunity
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>

            <Button variant="outline" size="lg" className="text-lg px-8 py-4 bg-transparent" asChild>
              <Link href="#demo">
                <Play className="mr-2 h-5 w-5" />
                View Product Demo
              </Link>
            </Button>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 items-center opacity-60">
            <div className="text-center">
              <div className="text-2xl font-bold text-primary">$240B</div>
              <div className="text-sm text-muted-foreground">Market Size</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-primary">Nov 2025</div>
              <div className="text-sm text-muted-foreground">Launch Date</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-primary">95%</div>
              <div className="text-sm text-muted-foreground">Dev Time Saved</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-primary">AI-First</div>
              <div className="text-sm text-muted-foreground">Technology</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
