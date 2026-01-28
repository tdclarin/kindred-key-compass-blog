import Image from "next/image"

export function Hero() {
  return (
    <section className="relative">
      <div className="container mx-auto px-4 py-16 lg:py-24">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <p className="text-accent font-medium tracking-wide uppercase text-sm">
              Guidance • Connection • Empowerment
            </p>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif leading-tight text-balance text-primary">
              Guiding Families Toward Direction, Connection, and Empowered Living
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed max-w-xl">
              At Kindred Key Compass, we provide families with compassionate guidance, unwavering support, and
              meaningful resources to help them navigate life's challenges and opportunities with confidence and
              connection.
            </p>
            <div className="flex flex-wrap gap-4 pt-4">
              <a
                href="/articles"
                className="inline-flex items-center justify-center px-6 py-3 bg-primary text-primary-foreground font-medium rounded-md hover:bg-primary/90 transition-colors"
              >
                Explore Articles
              </a>
              <a
                href="/about"
                className="inline-flex items-center justify-center px-6 py-3 border border-primary text-primary font-medium rounded-md hover:bg-primary/5 transition-colors"
              >
                Our Mission
              </a>
            </div>
          </div>
          <div className="relative">
            <div className="aspect-[4/3] relative rounded-lg overflow-hidden">
              <Image
                src="/multigenerational-family-sitting-together-in-warm-.jpg"
                alt="Multigenerational family sharing quality time together"
                fill
                className="object-cover"
                priority
              />
            </div>
            <div className="absolute -bottom-6 -left-6 bg-card p-6 rounded-lg shadow-lg max-w-xs hidden md:block">
              <p className="text-sm text-muted-foreground italic">"A compass of compassion for every family journey"</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
