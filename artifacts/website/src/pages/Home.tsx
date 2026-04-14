import { motion } from "framer-motion";
import { ChevronRight, CheckCircle, Star, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { ServiceCard } from "@/components/ServiceCard";
import { SERVICES } from "@/lib/services-data";

const STATS = [
  { value: "98%", label: "First-Pass Acceptance Rate" },
  { value: "$18K", label: "Average Annual Savings Per Physician" },
  { value: "20%", label: "Average Revenue Improvement" },
  { value: "500+", label: "Practices Served" },
];

const TESTIMONIALS = [
  {
    text: "Leverage RCM transformed our billing process. We saw a 22% increase in collections in the first two months alone. The dedicated team approach means they truly know our practice.",
    author: "Dr. Sarah Mitchell",
    role: "Internal Medicine",
  },
  {
    text: "Our denial rate dropped from 18% to under 5% within the first quarter. The proactive denial handling and detailed reporting gives us complete confidence.",
    author: "Dr. James Patel",
    role: "Cardiology Practice Owner",
  },
  {
    text: "The billing transparency is what sold us. Daily summaries, weekly reports — we always know exactly what's happening with our revenue cycle.",
    author: "Dr. Maria Chen",
    role: "Family Medicine",
  },
];

const FAQS = [
  {
    question: "How quickly will we see results?",
    answer: "Most practices see measurable improvements within the first 30-60 days. Significant revenue improvements typically occur within the first quarter as our team optimizes your billing processes.",
  },
  {
    question: "Do you work with our current EHR/PM system?",
    answer: "Yes. We work with virtually all major EHR and practice management systems. Our team will integrate seamlessly with your existing technology infrastructure.",
  },
  {
    question: "What specialties do you serve?",
    answer: "We serve practices across all medical specialties including internal medicine, cardiology, family medicine, orthopedics, and more. Our billers are trained specifically in your specialty's coding requirements.",
  },
  {
    question: "How do your pricing models work?",
    answer: "We offer three flexible models: Collection Percentage (you pay a percentage of what we collect), Fixed Monthly (predictable costs), and Pay-Per-Claim (ideal for lower-volume practices). We'll recommend the best fit for your practice.",
  },
];

export default function Home() {
  return (
    <div className="pt-16">
      {/* Hero */}
      <section className="relative bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 py-28 overflow-hidden">
        <div className="absolute inset-0 bg-primary/5" />
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-secondary/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="inline-flex items-center gap-2 bg-primary/20 text-primary-foreground/90 border border-primary/30 rounded-full px-4 py-1.5 text-sm font-medium mb-6">
                <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                Trusted by 500+ Healthcare Practices
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight"
            >
              Maximize Your
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">
                Medical Revenue
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-xl text-slate-300 mb-10 max-w-2xl mx-auto leading-relaxed"
            >
              End-to-end revenue cycle management that reduces denials, accelerates collections, and increases revenue — so you can focus on what matters most: your patients.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <Link href="/contact">
                <Button size="lg" className="rounded-xl text-base px-8 py-6 shadow-xl shadow-primary/30">
                  Get Free Consultation <ChevronRight className="w-5 h-5 ml-1" />
                </Button>
              </Link>
              <Link href="/services">
                <Button size="lg" variant="outline" className="rounded-xl text-base px-8 py-6 border-white/20 text-white hover:bg-white/10 hover:text-white">
                  Explore Services
                </Button>
              </Link>
            </motion.div>
          </div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-20"
          >
            {STATS.map((stat) => (
              <div key={stat.label} className="text-center bg-white/5 backdrop-blur rounded-2xl p-6 border border-white/10">
                <div className="text-3xl md:text-4xl font-bold text-white mb-1">{stat.value}</div>
                <div className="text-slate-400 text-sm">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-24 bg-gray-50" id="services">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-16">
            <motion.span
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-primary font-semibold text-sm uppercase tracking-wider"
            >
              Our Expertise
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl font-bold text-foreground mt-2 mb-4"
            >
              Comprehensive Solutions
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-muted-foreground text-lg max-w-2xl mx-auto"
            >
              Everything your practice needs to maximize revenue, minimize denials, and streamline your billing operations.
            </motion.p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {SERVICES.map((service, idx) => (
              <motion.div
                key={service.slug}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.05 }}
                className="h-full"
              >
                <ServiceCard
                  title={service.title}
                  description={service.shortDescription}
                  icon={service.icon}
                  href={`/services/${service.slug}`}
                />
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link href="/services">
              <Button size="lg" variant="outline" className="rounded-xl">
                View All Services <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="text-primary font-semibold text-sm uppercase tracking-wider">Why Leverage RCM</span>
              <h2 className="text-4xl md:text-5xl font-bold text-foreground mt-2 mb-6">
                The Partner Your Practice Deserves
              </h2>
              <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
                We're not just a billing company — we're an extension of your practice. Our team of specialists works tirelessly to protect and grow your revenue while you focus on delivering exceptional patient care.
              </p>
              <ul className="space-y-4">
                {[
                  "Dedicated billing team assigned to your practice",
                  "Specialty-specific coding expertise",
                  "Complete billing transparency with daily reporting",
                  "Proven 10-20% revenue improvement within 90 days",
                  "Flexible pricing with no hidden fees",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <CheckCircle className="w-6 h-6 text-primary shrink-0 mt-0.5" />
                    <span className="text-foreground">{item}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-8">
                <Link href="/contact">
                  <Button className="rounded-xl">Get Started Today</Button>
                </Link>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="grid grid-cols-2 gap-4"
            >
              {STATS.map((stat) => (
                <div key={stat.label} className="bg-gradient-to-br from-primary/5 to-primary/10 rounded-2xl p-8 text-center border border-primary/10">
                  <div className="text-4xl font-bold text-primary mb-2">{stat.value}</div>
                  <div className="text-muted-foreground text-sm">{stat.label}</div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-slate-50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-foreground mb-4">What Our Clients Say</h2>
            <p className="text-muted-foreground text-lg">Real results from practices like yours</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {TESTIMONIALS.map((t, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white rounded-2xl p-8 shadow-md border border-border/50"
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                  ))}
                </div>
                <p className="text-muted-foreground leading-relaxed mb-6 italic">"{t.text}"</p>
                <div>
                  <div className="font-bold text-foreground">{t.author}</div>
                  <div className="text-primary text-sm">{t.role}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 md:px-6 max-w-3xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-foreground mb-4">Frequently Asked Questions</h2>
            <p className="text-muted-foreground text-lg">Common questions about working with Leverage RCM</p>
          </div>
          <div className="space-y-4">
            {FAQS.map((faq, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-gray-50 rounded-xl p-6 border border-border/50"
              >
                <h3 className="font-bold text-foreground mb-2">{faq.question}</h3>
                <p className="text-muted-foreground leading-relaxed">{faq.answer}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-gradient-to-br from-primary to-secondary">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Ready to Optimize Your Revenue?</h2>
            <p className="text-white/80 text-xl mb-10 max-w-2xl mx-auto">
              Join hundreds of practices that have increased collections and reduced denials with our expert services.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact">
                <Button size="lg" variant="secondary" className="rounded-xl bg-white text-primary hover:bg-white/90 text-base px-8">
                  Get Free Consultation
                </Button>
              </Link>
              <Link href="/services">
                <Button size="lg" variant="outline" className="rounded-xl border-white/40 text-white hover:bg-white/10 hover:text-white text-base px-8">
                  Explore Services
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
