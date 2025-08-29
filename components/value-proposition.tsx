import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { MousePointer, Brain, Code, Zap, Shield, Rocket } from "lucide-react"

const features = [
  {
    icon: MousePointer,
    title: "Drag & Drop Interface",
    description:
      "Build complex APIs visually with our intuitive drag-and-drop components. No more writing boilerplate code from scratch.",
  },
  {
    icon: Brain,
    title: "AI-Powered Code Generation",
    description:
      "Let AI handle the heavy lifting. Generate optimized, production-ready code with intelligent suggestions and automation.",
  },
  {
    icon: Code,
    title: "Clean Code Output",
    description:
      "Generate maintainable, well-documented code that follows industry best practices and can be easily customized.",
  },
  {
    icon: Zap,
    title: "Rapid Development",
    description: "Accelerate your API development process by 10x. From concept to deployment in minutes, not days.",
  },
  {
    icon: Shield,
    title: "Built-in Security",
    description:
      "Security-first approach with automatic implementation of authentication, authorization, and data protection.",
  },
  {
    icon: Rocket,
    title: "Ready to Scale",
    description: "APIs built with APISpark are designed for scale from day one, handling growth seamlessly.",
  },
]

export function ValueProposition() {
  return (
    <section id="services" className="py-24 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-balance mb-6">
            The Future of API Development
            <span className="text-primary block">is Here</span>
          </h2>
          <p className="text-xl text-muted-foreground text-balance max-w-3xl mx-auto leading-relaxed">
            APISpark combines visual development with AI intelligence, making API creation faster, smarter, and more
            accessible than ever before.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <Card
              key={index}
              className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
            >
              <CardHeader>
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <feature.icon className="h-6 w-6 text-primary" />
                </div>
                <CardTitle className="text-xl font-semibold">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
