import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

const featuredArticles = [
  {
    id: 4,
    title: "Why Compassionate Care Matters: Finding Support That Feels Like Family",
    excerpt: "Understanding the profound impact of genuine, heartfelt caregiving on your loved one's emotional and physical well-being.",
    category: "Aging Parent Care",
    image: "/caregiver-holding-elderly-hands-warm-sunlight.jpg",
    date: "January 15, 2026",
    readTime: "7 min read",
  },
  {
    id: 1,
    title: "Understanding Dementia: A Compassionate Guide for Caregivers",
    excerpt: "Learn how to provide loving care while maintaining your own well-being on this challenging journey.",
    category: "Caregiving",
    image: "/elderly-person-hands-being-held-by-caregiver--gent.jpg",
    date: "January 12, 2026",
    readTime: "8 min read",
  },
  {
    id: 2,
    title: "Creating Meaningful Connections Across Generations",
    excerpt: "Discover activities and conversations that bring families closer together, no matter the age gap.",
    category: "Family",
    image: "/grandmother-teaching-grandchild-to-cook-in-bright-.jpg",
    date: "January 10, 2026",
    readTime: "5 min read",
  },
]

export function FeaturedArticles() {
  return (
    <section className="py-16 lg:py-24 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-12">
          <div>
            <p className="text-accent font-medium tracking-wide uppercase text-sm mb-2">Featured</p>
            <h2 className="text-3xl md:text-4xl font-serif text-primary">Latest from Our Compass</h2>
          </div>
          <Link
            href="/articles"
            className="inline-flex items-center gap-2 text-primary font-medium hover:text-accent transition-colors group"
          >
            View All Articles
            <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredArticles.map((article) => (
            <article
              key={article.id}
              className="group bg-card rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow"
            >
              <Link href={`/articles/${article.id}`}>
                <div className="aspect-[3/2] relative overflow-hidden">
                  <Image
                    src={article.image || "/placeholder.svg"}
                    alt={article.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="inline-block px-3 py-1 bg-accent text-accent-foreground text-xs font-medium rounded-full">
                      {article.category}
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-3 text-sm text-muted-foreground mb-3">
                    <span>{article.date}</span>
                    <span>•</span>
                    <span>{article.readTime}</span>
                  </div>
                  <h3 className="text-xl font-serif text-foreground mb-3 group-hover:text-primary transition-colors line-clamp-2">
                    {article.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed line-clamp-2">{article.excerpt}</p>
                </div>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
