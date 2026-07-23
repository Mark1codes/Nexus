"use client"

import { useState } from "react"
import Header from "@/components/layout/header"
import Footer from "@/components/layout/footer"
import LiveChatWidget from "@/components/layout/live-chat-widget"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Mail, Phone, MapPin, Clock, ArrowRight, ShieldCheck, Leaf, Compass, CheckCircle } from "lucide-react"

export default function AboutPage() {
  const [formSubmitted, setFormSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  })

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!formData.name || !formData.email || !formData.message) return

    setLoading(true)
    // Simulate API request
    setTimeout(() => {
      setLoading(false)
      setFormSubmitted(true)
      setFormData({ name: "", email: "", subject: "", message: "" })
    }, 1200)
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative py-20 md:py-28 px-4 sm:px-6 lg:px-8 border-b border-border overflow-hidden">
          <div className="absolute inset-0 bg-linear-to-b from-secondary/20 to-transparent pointer-events-none" />
          <div className="max-w-4xl mx-auto text-center space-y-6 relative z-10 animate-fadeIn">
            <span className="text-xs uppercase tracking-widest text-accent font-semibold bg-accent/10 px-3 py-1 rounded-full">
              Our Identity
            </span>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-light tracking-tight leading-tight text-foreground">
              Quiet Elegance.
              <br />
              <span className="font-normal text-primary">Conscious Craftsmanship.</span>
            </h1>
            <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed font-light">
              NEXUS was born from a desire to strip away the noise. We build modular, timeless wardrobe essentials for the modern minimalist who demands quality over quantity.
            </p>
          </div>
        </section>

        {/* Philosophy / Pillars Section */}
        <section className="py-24 px-4 sm:px-6 lg:px-8 bg-secondary/10">
          <div className="max-w-7xl mx-auto">
            <div className="text-center max-w-3xl mx-auto mb-16 space-y-4 animate-fadeIn">
              <h2 className="text-3xl md:text-4xl font-light">The Pillars of NEXUS</h2>
              <p className="text-muted-foreground">
                Every fabric choice, seam, and silhouette is guided by our commitment to three core tenets.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Tenet 1 */}
              <div 
                className="bg-white dark:bg-card border border-border p-8 rounded-xl shadow-xs hover:shadow-lg transition-all duration-300 hover:-translate-y-1 animate-fadeIn"
                style={{ animationDelay: "100ms" }}
              >
                <div className="w-12 h-12 rounded-lg bg-primary/5 flex items-center justify-center text-primary mb-6">
                  <Compass className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-medium mb-3">Intentional Design</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  We reject fleeting trends. We focus on architectural cuts, neutral color palettes, and modular pairing capabilities so your wardrobe remains forever relevant.
                </p>
              </div>

              {/* Tenet 2 */}
              <div 
                className="bg-white dark:bg-card border border-border p-8 rounded-xl shadow-xs hover:shadow-lg transition-all duration-300 hover:-translate-y-1 animate-fadeIn"
                style={{ animationDelay: "200ms" }}
              >
                <div className="w-12 h-12 rounded-lg bg-primary/5 flex items-center justify-center text-primary mb-6">
                  <Leaf className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-medium mb-3">Conscious Sourcing</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  We partner exclusively with family-owned mills that prioritize sustainable cultivation. From GOTS-certified organic cotton to ethical merino wool, we respect the earth.
                </p>
              </div>

              {/* Tenet 3 */}
              <div 
                className="bg-white dark:bg-card border border-border p-8 rounded-xl shadow-xs hover:shadow-lg transition-all duration-300 hover:-translate-y-1 animate-fadeIn"
                style={{ animationDelay: "300ms" }}
              >
                <div className="w-12 h-12 rounded-lg bg-primary/5 flex items-center justify-center text-primary mb-6">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-medium mb-3">Timeless Quality</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Fast fashion is built to break. Our garments are reinforced at stress points, using premium French seams and high-tension stitching designed to endure decades of wear.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Page Anchor & Section */}
        <section id="contact" className="py-24 px-4 sm:px-6 lg:px-8 border-t border-border scroll-mt-16">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
              
              {/* Left Column: Contact Details */}
              <div className="space-y-8 animate-slideInLeft">
                <div className="space-y-4">
                  <span className="text-xs uppercase tracking-widest text-accent font-semibold">
                    Get in Touch
                  </span>
                  <h2 className="text-4xl font-light">We value direct communication.</h2>
                  <p className="text-muted-foreground max-w-md">
                    Have questions about sizing, materials, or custom orders? Reach out and speak directly with our NYC-based studio team.
                  </p>
                </div>

                <div className="space-y-6 pt-4">
                  {/* Item 1 */}
                  <div className="flex gap-4 items-start">
                    <div className="p-3 bg-secondary rounded-lg text-primary shrink-0">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-sm">Call Our Studio</h4>
                      <p className="text-xs text-muted-foreground mt-0.5">Mon–Fri, 9am–6pm EST</p>
                      <a href="tel:+1234567890" className="text-sm font-medium text-foreground hover:text-accent transition-colors mt-1 block">
                        +1 (234) 567-890
                      </a>
                    </div>
                  </div>

                  {/* Item 2 */}
                  <div className="flex gap-4 items-start">
                    <div className="p-3 bg-secondary rounded-lg text-primary shrink-0">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-sm">Email Support</h4>
                      <p className="text-xs text-muted-foreground mt-0.5">We respond within 24 hours</p>
                      <a href="mailto:hello@nexus.com" className="text-sm font-medium text-foreground hover:text-accent transition-colors mt-1 block">
                        hello@nexus.com
                      </a>
                    </div>
                  </div>

                  {/* Item 3 */}
                  <div className="flex gap-4 items-start">
                    <div className="p-3 bg-secondary rounded-lg text-primary shrink-0">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-sm">Visit the Atelier</h4>
                      <p className="text-xs text-muted-foreground mt-0.5">Private fittings by appointment only</p>
                      <span className="text-sm text-foreground mt-1 block leading-relaxed">
                        123 Fashion Ave, Floor 4<br />New York, NY 10001
                      </span>
                    </div>
                  </div>

                  {/* Item 4 */}
                  <div className="flex gap-4 items-start">
                    <div className="p-3 bg-secondary rounded-lg text-primary shrink-0">
                      <Clock className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-sm">Customer Care Hours</h4>
                      <p className="text-sm text-foreground mt-1 block leading-relaxed">
                        Online support available 24/7.<br />Atelier appointments scheduled weekly.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column: Contact Form Card */}
              <div className="bg-white dark:bg-card border border-border p-8 sm:p-10 rounded-xl shadow-xs animate-slideInRight">
                {formSubmitted ? (
                  <div className="py-12 text-center space-y-4 animate-scaleIn">
                    <div className="w-16 h-16 bg-green-500/10 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                      <CheckCircle className="w-10 h-10" />
                    </div>
                    <h3 className="text-2xl font-light">Message Received</h3>
                    <p className="text-sm text-muted-foreground max-w-sm mx-auto leading-relaxed">
                      Thank you for contacting NEXUS. One of our specialists will get back to you shortly.
                    </p>
                    <Button 
                      variant="outline" 
                      onClick={() => setFormSubmitted(false)}
                      className="mt-6"
                    >
                      Send Another Message
                    </Button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="space-y-2">
                      <h3 className="text-2xl font-light">Send a Message</h3>
                      <p className="text-xs text-muted-foreground">
                        Fields marked with * are required.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label htmlFor="name" className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                          Full Name *
                        </label>
                        <Input
                          id="name"
                          name="name"
                          required
                          placeholder="E.g., John Doe"
                          value={formData.name}
                          onChange={handleInputChange}
                          className="bg-transparent"
                        />
                      </div>
                      <div className="space-y-2">
                        <label htmlFor="email" className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                          Email Address *
                        </label>
                        <Input
                          id="email"
                          name="email"
                          type="email"
                          required
                          placeholder="E.g., john@example.com"
                          value={formData.email}
                          onChange={handleInputChange}
                          className="bg-transparent"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label htmlFor="subject" className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                        Subject
                      </label>
                      <Input
                        id="subject"
                        name="subject"
                        placeholder="Regarding my order, sizing, partnership, etc."
                        value={formData.subject}
                        onChange={handleInputChange}
                        className="bg-transparent"
                      />
                    </div>

                    <div className="space-y-2">
                      <label htmlFor="message" className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                        Message *
                      </label>
                      <Textarea
                        id="message"
                        name="message"
                        required
                        placeholder="Write your message here..."
                        rows={5}
                        value={formData.message}
                        onChange={handleInputChange}
                        className="bg-transparent focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] rounded-md border min-h-24"
                      />
                    </div>

                    <Button 
                      type="submit" 
                      disabled={loading}
                      className="w-full flex items-center justify-center gap-2 mt-4"
                    >
                      {loading ? "Sending..." : "Send Message"}
                      {!loading && <ArrowRight className="w-4 h-4" />}
                    </Button>
                  </form>
                )}
              </div>

            </div>
          </div>
        </section>
      </main>

      <Footer />
      <LiveChatWidget />
    </div>
  )
}
