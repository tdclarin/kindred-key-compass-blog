"use client"

import type React from "react"

import { useState } from "react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export function Newsletter() {
  const [email, setEmail] = useState("")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle newsletter signup
    console.log("Newsletter signup:", email)
    setEmail("")
  }

  return (
    <section className="py-16 lg:py-24 bg-primary">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="text-primary-foreground">
            <p className="font-medium tracking-wide uppercase text-sm mb-2 text-primary-foreground/70">
              Stay Connected
            </p>
            <h2 className="text-3xl md:text-4xl font-serif mb-4">Join Our Compass Community</h2>
            <p className="text-primary-foreground/80 leading-relaxed mb-6 max-w-lg">
              Receive weekly insights, caregiving tips, and uplifting stories delivered straight to your inbox. Be part
              of a community that understands your journey.
            </p>
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md">
              <Input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="flex-1 bg-primary-foreground/10 border-primary-foreground/20 text-primary-foreground placeholder:text-primary-foreground/50 focus:border-primary-foreground/40"
              />
              <Button
                type="submit"
                variant="secondary"
                className="bg-accent text-accent-foreground hover:bg-accent/90 shrink-0"
              >
                Subscribe
              </Button>
            </form>
            <p className="text-xs text-primary-foreground/60 mt-3">We respect your privacy. Unsubscribe at any time.</p>
          </div>
          <div className="relative hidden lg:block">
            <div className="aspect-square max-w-sm mx-auto relative">
              <Image
                src="/images/chatgpt-20image-20jan-2013-2c-202026-2c-2008-23-06-20pm.png"
                alt="Kindred Key Compass"
                fill
                className="object-contain opacity-20"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
