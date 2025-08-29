import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { TrendingUp, DollarSign, Target, Rocket } from "lucide-react"
import Link from "next/link"

const investmentHighlights = [
  {
    icon: Target,
    title: "Market Opportunity",
    value: "$240B",
    description: "Total addressable market in API development and enterprise automation tools",
  },
  {
    icon: Rocket,
    title: "Launch Ready",
    value: "Nov 2025",
    description: "Product launching November 2025 with pre-validated market demand",
  },
  {
    icon: TrendingUp,
    title: "Growth Potential",
    value: "10x",
    description: "Projected revenue growth in first 3 years based on market analysis",
  },
  {
    icon: DollarSign,
    title: "Funding Goal",
    value: "$2M",
    description: "Seed funding to accelerate product development and market penetration",
  },
]

export function InvestmentSection() {
  return (
    <section id="invest" className="py-24 bg-gradient-to-br from-primary/5 via-background to-accent/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-balance mb-6">
            Invest in the Future of
            <span className="text-primary block">API Development</span>
          </h2>
          <p className="text-xl text-muted-foreground text-balance max-w-3xl mx-auto leading-relaxed">
            APISpark is seeking strategic investors to join us in revolutionizing API development. With our innovative
            drag-and-drop platform launching November 2025, now is the perfect time to invest in the future.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {investmentHighlights.map((highlight, index) => (
            <Card key={index} className="text-center border-0 shadow-lg hover:shadow-xl transition-all duration-300">
              <CardHeader>
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <highlight.icon className="h-8 w-8 text-primary" />
                </div>
                <CardTitle className="text-3xl font-bold text-primary">{highlight.value}</CardTitle>
                <p className="text-lg font-semibold">{highlight.title}</p>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground text-sm leading-relaxed">{highlight.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="bg-card rounded-2xl p-8 md:p-12 shadow-xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-2xl md:text-3xl font-bold mb-6">Join Us at the Ground Floor</h3>
              <p className="text-muted-foreground text-lg leading-relaxed mb-8">
                APISpark is seeking seed funding to launch our revolutionary API development platform. Be part of the
                next generation of developer tools that will transform how APIs are built and deployed.
              </p>
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-primary rounded-full"></div>
                  <span>Seeking: $2M seed funding</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-primary rounded-full"></div>
                  <span>Use of funds: Product development & market launch</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-primary rounded-full"></div>
                  <span>Launch date: November 2025</span>
                </div>
              </div>
            </div>
            <div className="text-center lg:text-right">
              <Button size="lg" className="text-lg px-8 py-4 mb-4" asChild>
                <Link href="#contact">Schedule Investor Call</Link>
              </Button>
              <p className="text-sm text-muted-foreground">
                Early-stage investment opportunity. Contact us for details.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
