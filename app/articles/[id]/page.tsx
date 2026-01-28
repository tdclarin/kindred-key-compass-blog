import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ArticleContent } from "@/components/article-content"
import { RelatedArticles } from "@/components/related-articles"
import { Newsletter } from "@/components/newsletter"

const articles: Record<
  string,
  {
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
> = {
  "1": {
    id: 1,
    title: "Understanding Dementia: A Compassionate Guide for Caregivers",
    excerpt: "Learn how to provide loving care while maintaining your own well-being on this challenging journey.",
    category: "Caregiving",
    image: "/elderly-person-hands-being-held-by-caregiver--gent.jpg",
    date: "January 12, 2026",
    readTime: "8 min read",
    author: {
      name: "Morgan Charvet",
      role: "Founder & Health Writer",
      avatar: "/avatar-morgan.svg",
    },
    content: `
Caring for someone with dementia is one of the most challenging yet profoundly meaningful experiences a family member can undertake. At Kindred Key Compass, we believe that with the right guidance and support, every caregiver can navigate this journey with grace and compassion.

## Understanding the Journey Ahead

Dementia affects each person differently, but there are common threads that connect all caregiving experiences. The key is to approach each day with patience, flexibility, and an open heart. Remember that the person you're caring for is still the same individual you've always known and loved—they're simply experiencing the world in a different way.

### Creating a Safe and Comfortable Environment

One of the most important aspects of dementia care is ensuring your loved one's environment supports their changing needs:

- **Reduce clutter** to minimize confusion and fall risks
- **Use clear labels** on doors and drawers to help with navigation
- **Maintain consistent lighting** to reduce shadows that may cause anxiety
- **Keep familiar objects** visible and accessible for comfort

## Communication Strategies That Work

As dementia progresses, communication becomes increasingly important—and challenging. Here are some approaches that many caregivers find helpful:

**Speak slowly and clearly**, using simple sentences. Give your loved one time to process what you've said before expecting a response. Non-verbal communication often becomes more important than words—a gentle touch, a warm smile, or sitting quietly together can convey love and support when words fail.

### The Power of Routine

Establishing consistent daily routines can significantly reduce anxiety and confusion for someone with dementia. Try to:

1. Wake up and go to bed at the same times each day
2. Schedule meals and snacks consistently
3. Plan activities for times when your loved one is most alert
4. Build in rest periods to prevent fatigue and overstimulation

## Taking Care of Yourself

Perhaps the most crucial advice we can offer is this: **you cannot pour from an empty cup**. Caregiver burnout is real and can affect both your health and your ability to provide care. Make sure to:

- Accept help from family members, friends, and professional services
- Take regular breaks, even if just for a few minutes
- Stay connected with your own social network
- Seek support groups where you can share experiences with others who understand

### Finding Moments of Joy

Even in the midst of caregiving challenges, there are opportunities for connection and happiness. Look for activities that bring pleasure to both you and your loved one:

- Looking through photo albums together
- Listening to favorite music from their younger years
- Gentle activities like gardening or folding laundry
- Simply sitting together in comfortable silence

## When to Seek Additional Help

There's no shame in recognizing when you need more support. Consider reaching out to professional services if:

- Your loved one's needs exceed what you can safely provide at home
- Your own health is suffering from the demands of caregiving
- You're feeling overwhelmed, isolated, or depressed
- You need respite to attend to other life responsibilities

At Kindred Key Compass, we're here to guide you through every step of this journey. Remember that seeking help isn't a sign of weakness—it's a sign of love and wisdom. Your commitment to your loved one's well-being is a beautiful testament to the bonds of family.

*For more resources on dementia care, visit our Caregiving category or reach out to our community through the newsletter below.*
    `,
  },
  "2": {
    id: 2,
    title: "Creating Meaningful Connections Across Generations",
    excerpt: "Discover activities and conversations that bring families closer together, no matter the age gap.",
    category: "Family",
    image: "/grandmother-teaching-grandchild-to-cook-in-bright-.jpg",
    date: "January 10, 2026",
    readTime: "5 min read",
    author: {
      name: "Morgan Charvet",
      role: "Founder & Health Writer",
      avatar: "/avatar-morgan.svg",
    },
    content: `
In our fast-paced world, finding meaningful ways to connect across generations can feel challenging. Yet these intergenerational bonds are among the most valuable gifts we can give our families—providing wisdom, support, and a sense of belonging that spans decades.

## The Value of Intergenerational Relationships

Research consistently shows that strong relationships between grandparents and grandchildren benefit everyone involved. Children gain wisdom, patience, and a sense of history, while older adults experience increased purpose, joy, and cognitive stimulation.

### Breaking Down Barriers

Sometimes age gaps can feel like chasms, but with intentionality, they become bridges. The key is finding common ground while celebrating differences.

## Activities That Bridge Generations

### Cooking and Baking Together

There's something magical about sharing family recipes across generations. The kitchen becomes a classroom where:

- Traditional recipes are passed down and preserved
- Stories naturally emerge while hands are busy
- New traditions can be created alongside old ones
- Everyone has a role to play, regardless of age

### Technology Exchange

Contrary to stereotypes, this can be a two-way street:

1. Younger family members can teach digital skills
2. Older family members can share the history before technology
3. Video calls keep distant family members connected
4. Digital photo projects can preserve family memories

## Creating Lasting Memories

**The most important ingredient in any intergenerational activity is presence.** Put away distractions, engage fully, and let the relationship itself be the goal rather than any specific outcome.

At Kindred Key Compass, we believe every family has the potential for deep, meaningful connections. Sometimes it just takes a little guidance to find the path.
    `,
  },
  "3": {
    id: 3,
    title: "Nourishing Your Body: Simple Healthy Eating for Busy Families",
    excerpt: "Practical tips for preparing nutritious meals that everyone will enjoy, even on your busiest days.",
    category: "Healthy Living",
    image: "/colorful-healthy-meal-prep-containers-with-fresh-v.jpg",
    date: "January 8, 2026",
    readTime: "6 min read",
    author: {
      name: "Morgan Charvet",
      role: "Founder & Health Writer",
      avatar: "/avatar-morgan.svg",
    },
    content: `
Between work, school, activities, and life's countless demands, getting a nutritious meal on the table can feel like an impossible task. But healthy eating doesn't have to be complicated—with a few strategies, you can nourish your family without spending hours in the kitchen.

## The Foundation of Family Nutrition

Good nutrition starts with simple principles: variety, balance, and moderation. You don't need expensive superfoods or complicated recipes to feed your family well.

### Building a Balanced Plate

Think of each meal as an opportunity to include:

- **Colorful vegetables and fruits** (aim for half the plate)
- **Lean proteins** like chicken, fish, beans, or tofu
- **Whole grains** such as brown rice, quinoa, or whole wheat bread
- **Healthy fats** from olive oil, nuts, or avocado

## Meal Prep Strategies That Work

### The Sunday Setup

Spending just 1-2 hours on Sunday can transform your entire week:

1. Wash and chop vegetables for easy snacking and cooking
2. Prepare grains in large batches
3. Marinate proteins for quick weeknight cooking
4. Portion out healthy snacks for grab-and-go convenience

### Embrace the Freezer

Your freezer is your best friend for busy days:

- Double recipes and freeze half for later
- Keep frozen vegetables on hand as backups
- Prepare breakfast items like muffins or egg cups in advance
- Stock healthy frozen options for emergency meals

## Getting Kids Involved

Children who participate in meal preparation are more likely to try new foods and develop healthy eating habits. Age-appropriate tasks include:

- **Toddlers**: Washing vegetables, stirring ingredients
- **School-age children**: Measuring ingredients, setting the table
- **Teenagers**: Following recipes, cooking simple meals independently

## Quick and Nutritious Meal Ideas

### 15-Minute Meals

- Stir-fry with pre-cut vegetables and protein
- Grain bowls with canned beans and fresh toppings
- Omelets loaded with vegetables
- Whole grain pasta with quick marinara and salad

**Remember: perfection is not the goal.** Some nights, dinner might be simple scrambled eggs and fruit—and that's perfectly okay. The most important thing is gathering together and sharing nourishment, both physical and emotional.

At Kindred Key Compass, we're here to support your family's journey toward healthier living, one meal at a time.
    `,
  },
  "4": {
    id: 4,
    title: "Why Compassionate Care Matters: Finding Support That Feels Like Family",
    excerpt: "Understanding the profound impact of genuine, heartfelt caregiving on your loved one's emotional and physical well-being.",
    category: "Aging Parent Care",
    image: "/caregiver-holding-elderly-hands-warm-sunlight.jpg",
    date: "January 15, 2026",
    readTime: "7 min read",
    author: {
      name: "Morgan Charvet",
      role: "Founder & Health Writer",
      avatar: "/avatar-morgan.svg",
    },
    content: `
When our parents or loved ones reach a stage in life where they need extra support, one of the most important decisions we face isn't just *what* kind of care they receive—but *how* that care is delivered. The difference between adequate care and truly compassionate care can transform your loved one's quality of life in ways that go far beyond physical health.

## The Emotional Side of Aging

As our loved ones age, they often grapple with feelings that can be difficult to express: the loss of independence, fear of becoming a burden, grief over capabilities they once had, and sometimes, profound loneliness. These emotional experiences are just as real and important as any physical ailment.

This is why the *quality* of human connection in caregiving matters so deeply. A caregiver who simply completes tasks—medication reminders, meal preparation, mobility assistance—provides necessary support. But a caregiver who does these things with genuine warmth, patience, and authentic interest in your loved one as a person? That's transformative care.

### What Compassionate Care Looks Like

Truly compassionate caregiving goes beyond the checklist:

- **Presence over efficiency** — Taking time to listen, even when there's no "problem" to solve
- **Dignity in every interaction** — Respecting autonomy and involving your loved one in decisions about their own care
- **Seeing the whole person** — Remembering their history, their interests, their sense of humor
- **Patience without judgment** — Understanding that some days are harder than others
- **Genuine connection** — Building a relationship, not just fulfilling a role

## The Physical Benefits of Emotional Support

Research consistently shows that emotional well-being directly impacts physical health, especially in older adults. Seniors who feel genuinely cared for and connected experience:

- **Lower rates of depression and anxiety**
- **Better immune function** and faster recovery from illness
- **Improved cognitive function** and slower progression of memory issues
- **Greater motivation** to participate in physical therapy and self-care
- **Better nutrition** when meals are shared with companionship

The mind-body connection is powerful. When your loved one feels valued and understood, their whole being responds.

## When Family Can't Do It All

Here's a truth many of us struggle with: loving someone deeply doesn't always mean we can provide everything they need. Between work obligations, raising children, managing our own health, and the sheer exhaustion of constant caregiving, many families reach a point where they need help.

This isn't failure. This is wisdom.

Recognizing when to bring in professional support is one of the most loving decisions you can make—for your parent *and* for yourself. The goal isn't to replace family care, but to extend it. To ensure your loved one receives consistent, quality attention even when you can't be there.

### What to Look for in Professional Care

When evaluating home care options, look beyond credentials and logistics. Ask yourself:

- Do they take time to truly understand my loved one's personality and preferences?
- Do their caregivers seem genuinely engaged, or are they just going through the motions?
- Is there warmth and patience in how they communicate?
- Do they treat this as a relationship, not just a service?

**The right care should feel like an extension of your family's love—not a replacement for it.**

## A Story of Compassion: Meeting Cristina

Recently, we had the privilege of meeting Cristina, the founder of [One Compassionate Home Care](https://www.onecompassionatehomecare.com/), and her story reminded us exactly why this work matters so deeply.

Cristina began her journey as a caregiver in California back in 1998—over 25 years ago. For years, she wasn't just showing up to do a job; she was becoming an active participant on her clients' care teams, learning their stories, understanding their fears, and celebrating their small victories. Through those countless hours at bedsides and kitchen tables, she developed something that can't be taught in a classroom: an intuitive understanding of what it truly means to care for someone as if they were family.

It was her clients and their families who encouraged her to take the next step. In 2020, she founded One Compassionate Home Care with a mission built on three simple principles: **trust, respect, and compassion**. These weren't just words on a website—they were the values she had lived every single day as a caregiver herself.

What moved us most was learning that in 2022, Cristina ensured her entire care team obtained certifications from both the International and National Council of Dementia Practitioners. This means every caregiver at One Compassionate follows validated best practice guidelines when caring for clients living with Alzheimer's and dementia—the same families many of our readers are supporting right now.

### Why Her Story Matters

When you're searching for care for your loved one, credentials matter. But what matters more is finding someone who truly *understands*—someone who has walked this path themselves, who knows that caregiving is not just about tasks completed but about moments shared, dignity preserved, and connections nurtured.

Cristina built One Compassionate Home Care to be the kind of agency she would want caring for her own family. And that's exactly the standard we believe every family deserves.

If you're exploring home care options and want to ensure your loved one receives support that honors their dignity and nurtures their spirit, we encourage you to [reach out to One Compassionate Home Care](https://www.onecompassionatehomecare.com/). Tell them Kindred Key Compass sent you—and know that you're placing your trust in hands that truly care.

## You're Not Alone in This

Navigating care decisions for an aging parent is one of life's most challenging responsibilities. It's okay to feel overwhelmed. It's okay to need help. And it's okay to want the very best for someone you love.

At Kindred Key Compass, we're here to guide you through these decisions with the same compassion we hope your loved one receives in their care. Because every family deserves direction, connection, and empowered living—especially during life's most tender moments.

*If you have questions about finding the right care for your family, explore our other articles in the Aging Parent Care category or subscribe to our newsletter for ongoing guidance and support.*
    `,
  },
}

export default async function ArticlePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const article = articles[id]

  if (!article) {
    return (
      <main className="min-h-screen">
        <Header />
        <div className="container mx-auto px-4 py-24 text-center">
          <h1 className="text-3xl font-serif text-primary mb-4">Article Not Found</h1>
          <p className="text-muted-foreground">The article you're looking for doesn't exist.</p>
        </div>
        <Footer />
      </main>
    )
  }

  return (
    <main className="min-h-screen">
      <Header />
      <ArticleContent article={article} />
      <RelatedArticles currentId={article.id} />
      <Newsletter />
      <Footer />
    </main>
  )
}
