import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { FeaturedArticles } from "@/components/featured-articles"
import { Categories } from "@/components/categories"
import { Newsletter } from "@/components/newsletter"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      <FeaturedArticles />
      <Categories />
      <Newsletter />
      <Footer />
    </main>
  )
}
