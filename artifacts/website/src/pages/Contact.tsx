import { motion } from "framer-motion";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { CheckCircle, Mail, Phone, MapPin, Clock } from "lucide-react";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    practice: "",
    specialty: "",
    message: "",
  });

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <div className="pt-16">
      {/* Header */}
      <section className="bg-slate-900 py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-primary/10" />
        <div className="container px-4 md:px-6 mx-auto relative z-10 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-6xl font-bold text-white mb-6"
          >
            Contact Us
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-slate-300 max-w-2xl mx-auto text-xl leading-relaxed"
          >
            Get in touch to schedule your free consultation and learn how we can help your practice maximize revenue.
          </motion.p>
        </div>
      </section>

      <section className="py-24 bg-gray-50">
        <div className="container px-4 md:px-6 mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="lg:col-span-2 space-y-8"
            >
              <div>
                <h2 className="text-3xl font-bold text-foreground mb-4">Let's Talk</h2>
                <p className="text-muted-foreground leading-relaxed">
                  Ready to optimize your revenue cycle? Our team of experts is here to answer your questions and create a custom plan for your practice.
                </p>
              </div>

              <div className="space-y-6">
                {[
                  { icon: Phone, label: "Phone", value: "+1 (800) 555-1234", href: "tel:+18005551234" },
                  { icon: Mail, label: "Email", value: "info@leveragercm.com", href: "mailto:info@leveragercm.com" },
                  { icon: MapPin, label: "Address", value: "123 Medical Drive, Suite 400\nHealthcare City, HC 12345", href: null },
                  { icon: Clock, label: "Business Hours", value: "Mon-Fri: 8am - 6pm EST\nSat: 9am - 1pm EST", href: null },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <div key={item.label} className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="text-sm font-semibold text-foreground mb-1">{item.label}</div>
                        {item.href ? (
                          <a href={item.href} className="text-muted-foreground hover:text-primary transition-colors whitespace-pre-line">
                            {item.value}
                          </a>
                        ) : (
                          <p className="text-muted-foreground whitespace-pre-line">{item.value}</p>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="bg-gradient-to-br from-primary/5 to-primary/10 rounded-2xl p-6 border border-primary/10">
                <h3 className="font-bold text-foreground mb-2">Free Consultation Includes:</h3>
                <ul className="space-y-2">
                  {[
                    "Revenue cycle assessment",
                    "Denial rate analysis",
                    "Custom pricing proposal",
                    "Implementation timeline",
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-2 text-sm text-muted-foreground">
                      <CheckCircle className="w-4 h-4 text-primary shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>

            {/* Form */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="lg:col-span-3"
            >
              {submitted ? (
                <div className="bg-white rounded-2xl p-12 shadow-md border border-border/50 text-center">
                  <div className="w-16 h-16 rounded-full bg-green-100 text-green-600 flex items-center justify-center mx-auto mb-6">
                    <CheckCircle className="w-9 h-9" />
                  </div>
                  <h3 className="text-2xl font-bold text-foreground mb-3">Thank You!</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    We've received your message and will contact you within 1 business day to schedule your free consultation.
                  </p>
                </div>
              ) : (
                <div className="bg-white rounded-2xl p-8 shadow-md border border-border/50">
                  <h3 className="text-2xl font-bold text-foreground mb-6">Request a Free Consultation</h3>
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      <div className="space-y-2">
                        <Label htmlFor="name">Full Name *</Label>
                        <Input
                          id="name"
                          name="name"
                          placeholder="Dr. Jane Smith"
                          value={form.name}
                          onChange={handleChange}
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="email">Email Address *</Label>
                        <Input
                          id="email"
                          name="email"
                          type="email"
                          placeholder="dr.smith@yourpractice.com"
                          value={form.email}
                          onChange={handleChange}
                          required
                        />
                      </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      <div className="space-y-2">
                        <Label htmlFor="phone">Phone Number</Label>
                        <Input
                          id="phone"
                          name="phone"
                          type="tel"
                          placeholder="+1 (555) 000-0000"
                          value={form.phone}
                          onChange={handleChange}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="practice">Practice Name *</Label>
                        <Input
                          id="practice"
                          name="practice"
                          placeholder="Smith Family Medicine"
                          value={form.practice}
                          onChange={handleChange}
                          required
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="specialty">Medical Specialty</Label>
                      <Input
                        id="specialty"
                        name="specialty"
                        placeholder="e.g. Internal Medicine, Cardiology..."
                        value={form.specialty}
                        onChange={handleChange}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="message">Message</Label>
                      <Textarea
                        id="message"
                        name="message"
                        placeholder="Tell us about your current billing challenges and what you're looking to improve..."
                        rows={4}
                        value={form.message}
                        onChange={handleChange}
                      />
                    </div>
                    <Button type="submit" className="w-full rounded-xl" size="lg">
                      Request Free Consultation
                    </Button>
                    <p className="text-xs text-muted-foreground text-center">
                      By submitting this form, you agree to be contacted by our team. No spam, ever.
                    </p>
                  </form>
                </div>
              )}
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
