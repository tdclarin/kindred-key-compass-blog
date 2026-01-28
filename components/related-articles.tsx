import Image from "next/image"
import Link from "next/link"

const allArticles = [
  {
    id: 1,
    title: "Understanding Dementia: A Compassionate Guide for Caregivers",
    excerpt: "Learn how to provide loving care while maintaining your own well-being.",
    category: "Caregiving",
    image: "/elderly-person-hands-being-held-by-caregiver--gent.jpg",
    date: "January 12, 2026",
    readTime: "8 min read",
  },
  {
    id: 2,
    title: "Creating Meaningful Connections Across Generations",
    excerpt: "Discover activities that bring families closer together.",
    category: "Family",
    image: "/grandmother-teaching-grandchild-to-cook-in-bright-.jpg",
    date: "January 10, 2026",
    readTime: "5 min read",
  },
  {
    id: 3,
    title: "Nourishing Your Body: Simple Healthy Eating for Busy Families",
    excerpt: "Practical tips for preparing nutritious meals everyone will enjoy.",
    category: "Healthy Living",
    image: "/colorful-healthy-meal-prep-containers-with-fresh-v.jpg",
    date: "January 8, 2026",
    readTime: "6 min read",
  },
]

export function RelatedArticles({ currentId }: { currentId: number }) {
  const relatedArticles = allArticles.filter((article) => article.id !== currentId).slice(0, 2)

  return (
    <section className="py-16 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-serif text-primary mb-8">Continue Reading</h2>

          <div className="grid sm:grid-cols-2 gap-6">
            {relatedArticles.map((article) => (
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
                    <div className="absolute top-3 left-3">
                      <span className="inline-block px-3 py-1 bg-accent text-accent-foreground text-xs font-medium rounded-full">
                        {article.category}
                      </span>
                    </div>
                  </div>
                  <div className="p-5">
                    <div className="flex items-center gap-2 text-xs text-muted-foreground mb-2">
                      <span>{article.date}</span>
                      <span>•</span>
                      <span>{article.readTime}</span>
                    </div>
                    <h3 className="text-lg font-serif text-foreground group-hover:text-primary transition-colors line-clamp-2">
                      {article.title}
                    </h3>
                  </div>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
