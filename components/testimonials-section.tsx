import { Card, CardContent } from "@/components/ui/card"
import { Users, Calendar, Rocket } from "lucide-react"

export function TestimonialsSection() {
  return (
    <section className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-balance mb-6">
            Ready to Transform
            <span className="text-primary block">API Development</span>
          </h2>
          <p className="text-xl text-muted-foreground text-balance max-w-3xl mx-auto leading-relaxed">
            APISpark is launching November 2025. Join our waitlist to be among the first to experience the future of API
            building.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300">
            <CardContent className="p-8 text-center">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Calendar className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Launch Date</h3>
              <p className="text-muted-foreground leading-relaxed">
                Mark your calendar! APISpark officially launches in November 2025, bringing revolutionary API
                development tools to market.
              </p>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300">
            <CardContent className="p-8 text-center">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Users className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Early Access</h3>
              <p className="text-muted-foreground leading-relaxed">
                Join our exclusive waitlist to get early access, special pricing, and be part of shaping the future of
                API development.
              </p>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300">
            <CardContent className="p-8 text-center">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Rocket className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Innovation Ready</h3>
              <p className="text-muted-foreground leading-relaxed">
                Built with cutting-edge drag-and-drop technology and AI-powered code generation to revolutionize how
                APIs are created.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
