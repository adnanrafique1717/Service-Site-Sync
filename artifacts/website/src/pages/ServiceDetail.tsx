import { motion } from "framer-motion";
import { Link, useParams } from "wouter";
import { ArrowLeft, ArrowRight, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { getServiceBySlug, SERVICES } from "@/lib/services-data";
import { useEffect } from "react";
import NotFound from "@/pages/not-found";

export default function ServiceDetail() {
  const params = useParams<{ slug: string }>();
  const service = getServiceBySlug(params.slug);

  useEffect(() => {
    if (service) {
      document.title = service.metaTitle;
      const metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc) {
        metaDesc.setAttribute("content", service.metaDescription);
      } else {
        const meta = document.createElement("meta");
        meta.name = "description";
        meta.content = service.metaDescription;
        document.head.appendChild(meta);
      }
    }
  }, [service]);

  if (!service) {
    return <NotFound />;
  }

  const Icon = service.icon;
  const currentIndex = SERVICES.findIndex((s) => s.slug === service.slug);
  const prevService = currentIndex > 0 ? SERVICES[currentIndex - 1] : null;
  const nextService = currentIndex < SERVICES.length - 1 ? SERVICES[currentIndex + 1] : null;

  return (
    <div className="pt-16">
      {/* Header */}
      <section className="bg-slate-900 py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-primary/10" />
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
        <div className="container px-4 md:px-6 mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            className="mb-6"
          >
            <Link href="/services" className="inline-flex items-center gap-2 text-slate-400 hover:text-white transition-colors text-sm">
              <ArrowLeft className="w-4 h-4" /> Back to Services
            </Link>
          </motion.div>
          <div className="flex items-start gap-6">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="w-16 h-16 rounded-2xl bg-white/10 backdrop-blur text-white flex items-center justify-center shrink-0"
            >
              <Icon className="w-9 h-9" />
            </motion.div>
            <div>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-primary font-semibold text-sm uppercase tracking-wider mb-2"
              >
                Our Services
              </motion.p>
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-4xl md:text-5xl font-bold text-white mb-4"
              >
                {service.title}
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="text-slate-300 text-xl max-w-2xl leading-relaxed"
              >
                {service.shortDescription}
              </motion.p>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20 bg-white">
        <div className="container px-4 md:px-6 mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <h2 className="text-3xl font-bold text-foreground mb-6">Overview</h2>
                <p className="text-muted-foreground text-lg leading-relaxed mb-10">
                  {service.fullDescription}
                </p>

                <h2 className="text-3xl font-bold text-foreground mb-6">Key Benefits</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
                  {service.benefits.map((benefit, idx) => (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: idx * 0.1 }}
                      className="bg-gray-50 rounded-xl p-6 border border-border/50"
                    >
                      <div className="flex items-start gap-3 mb-3">
                        <CheckCircle className="w-6 h-6 text-primary shrink-0 mt-0.5" />
                        <h3 className="font-bold text-foreground">{benefit.title}</h3>
                      </div>
                      <p className="text-muted-foreground text-sm leading-relaxed pl-9">{benefit.description}</p>
                    </motion.div>
                  ))}
                </div>

                <h2 className="text-3xl font-bold text-foreground mb-6">How It Works</h2>
                <ol className="space-y-4">
                  {service.howItWorks.map((step, idx) => (
                    <motion.li
                      key={idx}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.1 }}
                      className="flex items-start gap-4"
                    >
                      <span className="w-8 h-8 rounded-full bg-primary/10 text-primary font-bold flex items-center justify-center shrink-0 text-sm">
                        {idx + 1}
                      </span>
                      <span className="text-foreground leading-relaxed mt-1">{step}</span>
                    </motion.li>
                  ))}
                </ol>
              </motion.div>
            </div>

            <div className="lg:col-span-1">
              <div className="sticky top-24 space-y-6">
                {/* CTA Card */}
                <div className="bg-gradient-to-br from-primary to-secondary rounded-2xl p-8 text-white">
                  <h3 className="font-bold text-xl mb-3">Ready to Get Started?</h3>
                  <p className="text-white/80 text-sm leading-relaxed mb-6">
                    Schedule a free consultation to see how {service.title} can transform your practice's revenue performance.
                  </p>
                  <Link href="/contact">
                    <Button className="w-full bg-white text-primary hover:bg-white/90 rounded-xl">
                      Book Free Consultation
                    </Button>
                  </Link>
                </div>

                {/* All Services */}
                <div className="bg-gray-50 rounded-2xl p-6 border border-border/50">
                  <h3 className="font-bold text-foreground mb-4">All Services</h3>
                  <ul className="space-y-2">
                    {SERVICES.map((s) => (
                      <li key={s.slug}>
                        <Link
                          href={`/services/${s.slug}`}
                          className={`flex items-center gap-2 py-2 px-3 rounded-lg text-sm transition-colors ${
                            s.slug === service.slug
                              ? "bg-primary/10 text-primary font-semibold"
                              : "text-muted-foreground hover:bg-gray-100 hover:text-foreground"
                          }`}
                        >
                          <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                          {s.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Prev/Next Navigation */}
      <section className="py-12 bg-gray-50 border-t border-border/50">
        <div className="container px-4 md:px-6 mx-auto">
          <div className="flex justify-between gap-4">
            {prevService ? (
              <Link href={`/services/${prevService.slug}`} className="group flex items-center gap-3 text-muted-foreground hover:text-primary transition-colors">
                <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
                <div>
                  <div className="text-xs uppercase tracking-wider mb-0.5">Previous</div>
                  <div className="font-semibold">{prevService.title}</div>
                </div>
              </Link>
            ) : <div />}
            {nextService ? (
              <Link href={`/services/${nextService.slug}`} className="group flex items-center gap-3 text-muted-foreground hover:text-primary transition-colors text-right">
                <div>
                  <div className="text-xs uppercase tracking-wider mb-0.5">Next</div>
                  <div className="font-semibold">{nextService.title}</div>
                </div>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
            ) : <div />}
          </div>
        </div>
      </section>
    </div>
  );
}
