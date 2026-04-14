import { Link } from "wouter";
import { Activity, Mail, Phone, MapPin } from "lucide-react";

const SERVICE_LINKS = [
  { label: "Reduced Denials", href: "/services/reduced-denials" },
  { label: "Increased Revenue", href: "/services/increased-revenue" },
  { label: "Bigger Savings", href: "/services/bigger-savings" },
  { label: "Denial Handling", href: "/services/denial-handling" },
  { label: "Flexible Pricing", href: "/services/flexible-pricing" },
  { label: "Dedicated Team", href: "/services/dedicated-team" },
  { label: "Billing Transparency", href: "/services/billing-transparency" },
  { label: "Revenue Cycle", href: "/services/revenue-cycle" },
];

export function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-200 pt-20 pb-10">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white">
                <Activity className="w-6 h-6" />
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-xl leading-none text-white">Leverage RCM</span>
                <span className="text-[10px] font-bold text-slate-400 tracking-widest uppercase">Solutions</span>
              </div>
            </div>
            <p className="text-slate-400 leading-relaxed">
              Expert revenue cycle management solutions helping healthcare providers maximize collections, reduce denials, and grow their practice.
            </p>
          </div>

          <div>
            <h3 className="font-bold text-white mb-6 text-lg">Quick Links</h3>
            <ul className="space-y-3">
              {[
                { label: "Home", href: "/" },
                { label: "Services", href: "/services" },
                { label: "About Us", href: "/about" },
                { label: "Contact", href: "/contact" },
              ].map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-slate-400 hover:text-white transition-colors duration-200"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-white mb-6 text-lg">Our Services</h3>
            <ul className="space-y-3">
              {SERVICE_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-slate-400 hover:text-white transition-colors duration-200"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-white mb-6 text-lg">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-slate-400">
                <MapPin className="w-5 h-5 mt-0.5 text-primary shrink-0" />
                <span>123 Medical Drive, Suite 400<br />Healthcare City, HC 12345</span>
              </li>
              <li className="flex items-center gap-3 text-slate-400">
                <Phone className="w-5 h-5 text-primary shrink-0" />
                <a href="tel:+18005551234" className="hover:text-white transition-colors">+1 (800) 555-1234</a>
              </li>
              <li className="flex items-center gap-3 text-slate-400">
                <Mail className="w-5 h-5 text-primary shrink-0" />
                <a href="mailto:info@leveragercm.com" className="hover:text-white transition-colors">info@leveragercm.com</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-8 text-center text-slate-500 text-sm">
          <p>&copy; {new Date().getFullYear()} Leverage RCM Solutions. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
