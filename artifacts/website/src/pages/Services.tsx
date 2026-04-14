import { motion } from "framer-motion";
import { Link } from "wouter";
import { ArrowRight, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SERVICES } from "@/lib/services-data";

export default function Services() {
  return (
    <div className="pt-16">
      {/* Header */}
      <section className="bg-slate-900 py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-primary/10" />
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
        <div className="container px-4 md:px-6 mx-auto relative z-10 text-center">
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="inline-block text-primary font-semibold text-sm uppercase tracking-wider mb-4"
          >
            What We Offer
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-6xl font-bold text-white mb-6"
          >
            Our Services
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-slate-300 max-w-2xl mx-auto text-xl leading-relaxed"
          >
            Comprehensive revenue cycle management solutions designed to maximize your practice's financial performance at every stage.
          </motion.p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24 bg-gray-50">
        <div className="container px-4 md:px-6 mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {SERVICES.map((service, idx) => {
              const Icon = service.icon;
              return (
                <motion.div
                  key={service.slug}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.05 }}
                  className="group bg-white rounded-2xl p-8 shadow-md border border-border/50 hover:shadow-xl hover:border-primary/20 transition-all duration-300 flex gap-6"
                >
                  <div className="w-14 h-14 rounded-2xl bg-primary/5 text-primary flex items-center justify-center shrink-0 group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                    <Icon className="w-7 h-7" />
                  </div>
                  <div className="flex flex-col">
                    <h2 className="text-xl font-bold text-foreground mb-2">{service.title}</h2>
                    <p className="text-muted-foreground leading-relaxed mb-4 flex-grow">{service.shortDescription}</p>
                    <Link
                      href={`/services/${service.slug}`}
                      className="inline-flex items-center gap-2 text-primary font-semibold text-sm hover:translate-x-1 transition-transform"
                    >
                      Learn More <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why RCM Section */}
      <section className="py-24 bg-white">
        <div className="container px-4 md:px-6 mx-auto">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-4xl font-bold text-foreground mb-6">Why Revenue Cycle Management Matters</h2>
            <p className="text-muted-foreground text-lg leading-relaxed mb-12">
              Healthcare providers lose an estimated 5-10% of their total revenue due to billing errors, claim denials, and inefficient follow-up. Effective RCM ensures you collect every dollar you've earned.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
              {[
                { title: "Reduce Revenue Leakage", desc: "Stop losing money to missed charges, billing errors, and uncollected balances." },
                { title: "Improve Cash Flow", desc: "Faster claims submission and follow-up means money in your account sooner." },
                { title: "Free Up Your Team", desc: "Let your clinical staff focus on patients while our experts manage billing." },
              ].map((item) => (
                <div key={item.title} className="bg-gray-50 rounded-xl p-6 border border-border/50">
                  <CheckCircle className="w-8 h-8 text-primary mb-3" />
                  <h3 className="font-bold text-foreground mb-2">{item.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-br from-primary to-secondary">
        <div className="container px-4 md:px-6 mx-auto text-center">
          <h2 className="text-4xl font-bold text-white mb-4">Ready to Optimize Your Revenue?</h2>
          <p className="text-white/80 text-lg max-w-2xl mx-auto mb-8">
            Join hundreds of practices that have increased their collections and reduced denials with our expert services.
          </p>
          <Link href="/contact">
            <Button size="lg" className="rounded-xl bg-white text-primary hover:bg-white/90 text-base px-8">
              Get Free Consultation
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
