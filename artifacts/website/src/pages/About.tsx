import { motion } from "framer-motion";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { CheckCircle, Users, Award, TrendingUp } from "lucide-react";

const TEAM_MEMBERS = [
  {
    name: "Michael Reynolds",
    role: "CEO & Co-Founder",
    bio: "15+ years in healthcare revenue cycle management with a focus on practice optimization.",
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=400&h=400",
  },
  {
    name: "Sarah Johnson",
    role: "Chief Revenue Officer",
    bio: "Former hospital CFO with deep expertise in payer contracting and revenue optimization.",
    image: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&q=80&w=400&h=400",
  },
  {
    name: "David Chen",
    role: "VP of Operations",
    bio: "Expert in billing process design and technology integration for medical practices.",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=400&h=400",
  },
  {
    name: "Lisa Martinez",
    role: "Director of Client Success",
    bio: "Dedicated to ensuring every practice achieves maximum revenue performance.",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=400&h=400",
  },
];

const VALUES = [
  { icon: Users, title: "Client First", desc: "Every decision we make is driven by what's best for our clients and their patients." },
  { icon: Award, title: "Excellence", desc: "We hold ourselves to the highest standards in accuracy, compliance, and service quality." },
  { icon: TrendingUp, title: "Continuous Improvement", desc: "We never stop looking for ways to improve results for the practices we serve." },
  { icon: CheckCircle, title: "Transparency", desc: "Complete openness in reporting, pricing, and performance. No surprises, ever." },
];

export default function About() {
  return (
    <div className="pt-16">
      {/* Header */}
      <section className="bg-slate-900 py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-primary/10" />
        <div className="container px-4 md:px-6 mx-auto relative z-10 text-center">
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="inline-block text-primary font-semibold text-sm uppercase tracking-wider mb-4"
          >
            Our Story
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-6xl font-bold text-white mb-6"
          >
            About Leverage RCM
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-slate-300 max-w-2xl mx-auto text-xl leading-relaxed"
          >
            A team of dedicated revenue cycle experts committed to helping healthcare providers thrive financially.
          </motion.p>
        </div>
      </section>

      {/* Mission */}
      <section className="py-24 bg-white">
        <div className="container px-4 md:px-6 mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl font-bold text-foreground mb-6">Our Mission</h2>
              <p className="text-muted-foreground text-lg leading-relaxed mb-6">
                At Leverage RCM Solutions, our mission is simple: help healthcare providers capture every dollar they've rightfully earned so they can reinvest in the care their patients deserve.
              </p>
              <p className="text-muted-foreground text-lg leading-relaxed mb-6">
                We founded Leverage RCM after witnessing firsthand how much revenue practices were leaving on the table due to billing inefficiencies, claim denials, and inadequate follow-up. We knew there had to be a better way.
              </p>
              <p className="text-muted-foreground text-lg leading-relaxed">
                Today, we partner with over 500 practices across the country, delivering proven results through our dedicated team approach, specialty-specific expertise, and commitment to complete transparency.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="grid grid-cols-2 gap-4"
            >
              {[
                { value: "500+", label: "Practices Served" },
                { value: "98%", label: "Client Retention Rate" },
                { value: "$2B+", label: "Revenue Managed" },
                { value: "15+", label: "Years of Experience" },
              ].map((stat) => (
                <div key={stat.label} className="bg-gradient-to-br from-primary/5 to-primary/10 rounded-2xl p-8 text-center border border-primary/10">
                  <div className="text-4xl font-bold text-primary mb-2">{stat.value}</div>
                  <div className="text-muted-foreground text-sm">{stat.label}</div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 bg-gray-50">
        <div className="container px-4 md:px-6 mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-foreground mb-4">Our Core Values</h2>
            <p className="text-muted-foreground text-lg">The principles that guide everything we do</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {VALUES.map((value, idx) => {
              const Icon = value.icon;
              return (
                <motion.div
                  key={value.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="bg-white rounded-2xl p-8 text-center shadow-md border border-border/50"
                >
                  <div className="w-14 h-14 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mx-auto mb-4">
                    <Icon className="w-7 h-7" />
                  </div>
                  <h3 className="font-bold text-foreground mb-2">{value.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{value.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-24 bg-white">
        <div className="container px-4 md:px-6 mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-foreground mb-4">Our Leadership Team</h2>
            <p className="text-muted-foreground text-lg">Experienced professionals dedicated to your success</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {TEAM_MEMBERS.map((member, idx) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="text-center"
              >
                <div className="w-28 h-28 rounded-2xl overflow-hidden mx-auto mb-4 shadow-md">
                  <img src={member.image} alt={member.name} className="w-full h-full object-cover" />
                </div>
                <h3 className="font-bold text-foreground mb-1">{member.name}</h3>
                <div className="text-primary text-sm font-medium mb-2">{member.role}</div>
                <p className="text-muted-foreground text-sm leading-relaxed">{member.bio}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-br from-primary to-secondary">
        <div className="container px-4 md:px-6 mx-auto text-center">
          <h2 className="text-4xl font-bold text-white mb-4">Ready to Work Together?</h2>
          <p className="text-white/80 text-lg max-w-xl mx-auto mb-8">
            Let's discuss how Leverage RCM can help your practice maximize revenue and achieve financial success.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact">
              <Button size="lg" className="rounded-xl bg-white text-primary hover:bg-white/90 px-8">
                Get Free Consultation
              </Button>
            </Link>
            <Link href="/services">
              <Button size="lg" variant="outline" className="rounded-xl border-white/40 text-white hover:bg-white/10 hover:text-white px-8">
                Explore Services
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
