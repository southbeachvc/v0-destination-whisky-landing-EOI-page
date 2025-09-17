"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"
import { CheckCircle, Mail } from "lucide-react"

export function HeroSection() {
  const [email, setEmail] = useState("")
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!email) return

    setIsLoading(true)
    setError("")

    try {
      const GOOGLE_FORM_URL =
        "https://docs.google.com/forms/d/e/1FAIpQLSeT2TOpqwvf_5MDi_nBh6Du4DqJnKbN0HuYa9D_pJ9h1aPixQ/formResponse"

      const EMAIL_FIELD_NAME = "emailAddress" // This matches your form's field name

      console.log("[v0] Submitting email:", email)
      console.log("[v0] Form URL:", GOOGLE_FORM_URL)
      console.log("[v0] Field name:", EMAIL_FIELD_NAME)

      const formData = new FormData()
      formData.append(EMAIL_FIELD_NAME, email)

      // Submit to Google Forms
      await fetch(GOOGLE_FORM_URL, {
        method: "POST",
        body: formData,
        mode: "no-cors", // Required for Google Forms
      })

      console.log("[v0] Form submitted successfully")

      // Since we use no-cors, we can't check the response, so we assume success
      setIsSubmitted(true)
      setEmail("")
    } catch (err) {
      console.error("Form submission error:", err)
      setError("Something went wrong. Please try again.")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('/japanese-whisky-distillery-mountain-scenery.jpg')`,
        }}
      >
        <div className="absolute inset-0 bg-black/40" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-4 text-center text-white">
        <h1 className="font-[family-name:var(--font-playfair)] text-5xl md:text-7xl font-bold mb-6 text-balance">
          Embark on a Journey of Whisky Experiences.
        </h1>
        <p className="text-xl md:text-2xl mb-8 text-balance opacity-90 max-w-2xl mx-auto">
          Discover exceptional whisky distilleries, bars, events and festivals, and products in Asia Pacific. Join the
          Destination Whisky community.
        </p>

        {/* Email Collection Form */}
        <Card className="max-w-md mx-auto p-6 bg-white/95 backdrop-blur-sm">
          {!isSubmitted ? (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="text-left">
                <h3 className="font-semibold text-foreground mb-2">Join the Whisky Adventure</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Be the first to know when we launch Destination Whisky.
                </p>
              </div>
              <div className="flex gap-2">
                <Input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="flex-1"
                />
                <Button type="submit" disabled={isLoading} className="bg-primary hover:bg-primary/90">
                  {isLoading ? (
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  ) : (
                    <Mail className="w-4 h-4" />
                  )}
                </Button>
              </div>
              {error && <p className="text-sm text-red-500 text-left">{error}</p>}
            </form>
          ) : (
            <div className="text-center py-4">
              <CheckCircle className="w-12 h-12 text-green-500 mx-auto mb-3" />
              <h3 className="font-semibold text-foreground mb-2">Welcome to the Journey!</h3>
              <p className="text-sm text-muted-foreground">
                Thank you for joining our whisky adventure. We'll be in touch soon.
              </p>
            </div>
          )}
        </Card>

        <p className="text-sm opacity-75 mt-4">Join whisky enthusiasts already on the waitlist.</p>
      </div>
    </section>
  )
}
