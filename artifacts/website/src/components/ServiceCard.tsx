import { ArrowRight, type LucideIcon } from "lucide-react";
import { Link } from "wouter";

interface ServiceCardProps {
  title: string;
  description: string;
  icon: LucideIcon;
  href?: string;
}

export function ServiceCard({ title, description, icon: Icon, href = "/services" }: ServiceCardProps) {
  return (
    <div className="group relative bg-white rounded-2xl p-8 shadow-lg shadow-black/5 border border-border/50 hover:shadow-xl hover:shadow-primary/5 hover:border-primary/20 transition-all duration-300 h-full flex flex-col">
      <div className="w-14 h-14 rounded-2xl bg-primary/5 text-primary flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-white transition-colors duration-300">
        <Icon className="w-7 h-7" />
      </div>

      <h3 className="text-xl font-bold text-foreground mb-3">{title}</h3>
      <p className="text-muted-foreground leading-relaxed mb-6 flex-grow">{description}</p>

      <Link href={href} className="inline-flex items-center gap-2 text-primary font-semibold text-sm hover:translate-x-1 transition-transform cursor-pointer mt-auto">
        Read More <ArrowRight className="w-4 h-4" />
      </Link>
    </div>
  );
}
