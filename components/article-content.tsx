import Image from "next/image"
import Link from "next/link"
import { ArrowLeft, Clock, Calendar, Share2, Bookmark } from "lucide-react"
import { Button } from "@/components/ui/button"

interface Article {
  id: number
  title: string
  excerpt: string
  category: string
  image: string
  date: string
  readTime: string
  author: {
    name: string
    role: string
    avatar: string
  }
  content: string
}

export function ArticleContent({ article }: { article: Article }) {
  return (
    <article className="pt-8 pb-16">
      {/* Back Navigation */}
      <div className="container mx-auto px-4 mb-8">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Home
        </Link>
      </div>

      {/* Hero Image */}
      <div className="container mx-auto px-4 mb-8">
        <div className="relative aspect-[21/9] rounded-xl overflow-hidden">
          <Image src={article.image || "/placeholder.svg"} alt={article.title} fill className="object-cover" priority />
          <div className="absolute inset-0 bg-gradient-to-t from-primary/60 via-transparent to-transparent" />
          <div className="absolute bottom-6 left-6">
            <span className="inline-block px-4 py-1.5 bg-accent text-accent-foreground text-sm font-medium rounded-full">
              {article.category}
            </span>
          </div>
        </div>
      </div>

      {/* Article Header */}
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-serif text-primary leading-tight mb-6 text-balance">
            {article.title}
          </h1>

          <p className="text-lg text-muted-foreground leading-relaxed mb-8">{article.excerpt}</p>

          {/* Meta Info */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 pb-8 border-b border-border">
            {/* Author */}
            <div className="flex items-center gap-4">
              <div className="relative h-12 w-12 rounded-full overflow-hidden">
                <Image
                  src={article.author.avatar || "/placeholder.svg"}
                  alt={article.author.name}
                  fill
                  className="object-cover"
                />
              </div>
              <div>
                <p className="font-medium text-foreground">{article.author.name}</p>
                <p className="text-sm text-muted-foreground">{article.author.role}</p>
              </div>
            </div>

            {/* Date & Read Time */}
            <div className="flex items-center gap-6 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4" />
                <span>{article.date}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4" />
                <span>{article.readTime}</span>
              </div>
            </div>
          </div>

          {/* Share Actions */}
          <div className="flex items-center justify-end gap-2 py-4">
            <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-primary">
              <Share2 className="h-4 w-4 mr-2" />
              Share
            </Button>
            <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-primary">
              <Bookmark className="h-4 w-4 mr-2" />
              Save
            </Button>
          </div>

          {/* Article Body */}
          <div className="prose prose-lg max-w-none mt-8">
            {article.content.split("\n").map((paragraph, index) => {
              const trimmed = paragraph.trim()
              if (!trimmed) return null

              if (trimmed.startsWith("## ")) {
                return (
                  <h2 key={index} className="text-2xl font-serif text-primary mt-12 mb-4">
                    {trimmed.replace("## ", "")}
                  </h2>
                )
              }

              if (trimmed.startsWith("### ")) {
                return (
                  <h3 key={index} className="text-xl font-serif text-primary mt-8 mb-3">
                    {trimmed.replace("### ", "")}
                  </h3>
                )
              }

              if (trimmed.startsWith("- **")) {
                const content = trimmed.replace("- **", "").replace("**", ": ")
                const [bold, rest] = content.split(": ")
                return (
                  <li key={index} className="text-foreground leading-relaxed ml-4 mb-2 list-disc">
                    <strong className="text-primary">{bold}:</strong> {rest}
                  </li>
                )
              }

              if (trimmed.startsWith("- ")) {
                return (
                  <li key={index} className="text-foreground leading-relaxed ml-4 mb-2 list-disc">
                    {trimmed.replace("- ", "")}
                  </li>
                )
              }

              if (trimmed.match(/^\d+\. /)) {
                return (
                  <li key={index} className="text-foreground leading-relaxed ml-4 mb-2 list-decimal">
                    {trimmed.replace(/^\d+\. /, "")}
                  </li>
                )
              }

              if (trimmed.startsWith("**") && trimmed.endsWith("**")) {
                return (
                  <p key={index} className="text-foreground leading-relaxed my-4 font-semibold text-primary">
                    {trimmed.replace(/\*\*/g, "")}
                  </p>
                )
              }

              if (trimmed.startsWith("*") && trimmed.endsWith("*")) {
                return (
                  <p
                    key={index}
                    className="text-muted-foreground italic leading-relaxed my-6 border-l-4 border-accent pl-4"
                  >
                    {trimmed.replace(/^\*|\*$/g, "")}
                  </p>
                )
              }

              // Parse inline formatting (bold and links)
              const parseInlineFormatting = (text: string) => {
                // Split by both bold and link patterns
                const parts = text.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g)
                return parts.map((part, i) => {
                  // Bold text
                  if (part.startsWith("**") && part.endsWith("**")) {
                    return (
                      <strong key={i} className="text-primary">
                        {part.replace(/\*\*/g, "")}
                      </strong>
                    )
                  }
                  // Markdown link [text](url)
                  const linkMatch = part.match(/\[([^\]]+)\]\(([^)]+)\)/)
                  if (linkMatch) {
                    return (
                      <a
                        key={i}
                        href={linkMatch[2]}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-accent hover:text-accent/80 underline underline-offset-2 transition-colors"
                      >
                        {linkMatch[1]}
                      </a>
                    )
                  }
                  return part
                })
              }

              return (
                <p key={index} className="text-foreground leading-relaxed my-4">
                  {parseInlineFormatting(trimmed)}
                </p>
              )
            })}
          </div>

          {/* Author Bio */}
          <div className="mt-16 p-8 bg-secondary/50 rounded-xl">
            <div className="flex flex-col sm:flex-row items-start gap-6">
              <div className="relative h-20 w-20 rounded-full overflow-hidden flex-shrink-0">
                <Image
                  src={article.author.avatar || "/placeholder.svg"}
                  alt={article.author.name}
                  fill
                  className="object-cover"
                />
              </div>
              <div>
                <p className="text-sm text-accent font-medium mb-1">Written by</p>
                <h3 className="text-xl font-serif text-primary mb-2">{article.author.name}</h3>
                <p className="text-muted-foreground leading-relaxed">
                  {article.author.name} is a {article.author.role.toLowerCase()} at Kindred Key Compass, dedicated to
                  helping families navigate life's challenges with compassion and practical guidance.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </article>
  )
}
