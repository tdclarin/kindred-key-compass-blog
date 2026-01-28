import Link from "next/link"
import { Heart, Users, Leaf, Brain, Home, Sun } from "lucide-react"

const categories = [
  {
    title: "Caregiving",
    description: "Support and guidance for caring for aging parents and loved ones",
    icon: Heart,
    href: "/caregiving",
    articles: 24,
  },
  {
    title: "Dementia Care",
    description: "Compassionate resources for dementia and memory care",
    icon: Brain,
    href: "/dementia-care",
    articles: 18,
  },
  {
    title: "Healthy Living",
    description: "Tips for nutrition, exercise, and overall wellness",
    icon: Leaf,
    href: "/healthy-living",
    articles: 32,
  },
  {
    title: "Family Connection",
    description: "Building stronger bonds across generations",
    icon: Users,
    href: "/family",
    articles: 21,
  },
  {
    title: "Home & Safety",
    description: "Creating safe and comfortable living environments",
    icon: Home,
    href: "/home-safety",
    articles: 15,
  },
  {
    title: "Self-Care",
    description: "Nurturing your own well-being as a caregiver",
    icon: Sun,
    href: "/self-care",
    articles: 19,
  },
]

export function Categories() {
  return (
    <section className="py-16 lg:py-24">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <p className="text-accent font-medium tracking-wide uppercase text-sm mb-2">Explore Topics</p>
          <h2 className="text-3xl md:text-4xl font-serif text-primary mb-4">Find Your Direction</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Navigate through our carefully curated categories to find the guidance and resources your family needs.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((category) => {
            const Icon = category.icon
            return (
              <Link
                key={category.title}
                href={category.href}
                className="group p-6 bg-card rounded-lg border border-border hover:border-accent/50 hover:shadow-md transition-all"
              >
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-accent/10 rounded-lg group-hover:bg-accent/20 transition-colors">
                    <Icon className="h-6 w-6 text-accent" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors mb-1">
                      {category.title}
                    </h3>
                    <p className="text-sm text-muted-foreground mb-2">{category.description}</p>
                    <span className="text-xs text-accent font-medium">{category.articles} articles</span>
                  </div>
                </div>
              </Link>
            )
          })}
        </div>
      </div>
    </section>
  )
}
