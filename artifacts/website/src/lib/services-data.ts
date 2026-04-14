import { TrendingUp, DollarSign, PiggyBank, FileWarning, CreditCard, Users, BarChart, ShieldCheck, type LucideIcon } from "lucide-react";

export interface ServiceItem {
  slug: string;
  title: string;
  shortDescription: string;
  icon: LucideIcon;
  metaTitle: string;
  metaDescription: string;
  fullDescription: string;
  benefits: { title: string; description: string }[];
  howItWorks: string[];
}

export const SERVICES: ServiceItem[] = [
  {
    slug: "reduced-denials",
    title: "Reduced Denials",
    shortDescription: "Higher acceptance upon first submission and lower Denial Ratios increase profitability.",
    icon: FileWarning,
    metaTitle: "Reduced Denials | Leverage RCM Solutions",
    metaDescription: "Achieve higher claim acceptance rates and lower denial ratios with our proactive denial management strategies.",
    fullDescription: "Claim denials are one of the biggest revenue leaks in any medical practice. Our Reduced Denials service is designed to address denials at their root — before they happen. Through rigorous pre-submission review, accurate coding, and payer-specific submission rules, we significantly increase your first-pass acceptance rate.",
    benefits: [
      { title: "Higher First-Pass Acceptance", description: "We review every claim before submission to catch errors, missing information, and payer-specific issues that typically cause denials." },
      { title: "Lower Denial Ratios", description: "With systematic denial tracking and root cause analysis, we continuously improve your practice's denial ratio quarter over quarter." },
      { title: "Faster Reimbursements", description: "Fewer denials mean faster payments. When claims are accepted on the first submission, your cash flow improves dramatically." },
      { title: "Increased Profitability", description: "Every denied claim that gets paid represents recovered revenue. Our proactive approach protects and grows your bottom line." },
    ],
    howItWorks: [
      "Pre-submission claim scrubbing and eligibility verification",
      "Payer-specific coding and documentation compliance checks",
      "Real-time denial tracking and categorization",
      "Root cause analysis to identify systemic issues",
      "Continuous staff training on denial prevention best practices",
    ],
  },
  {
    slug: "increased-revenue",
    title: "Increased Revenue",
    shortDescription: "10-20% Improvement in Monthly Collections within the first quarter with our billing services.",
    icon: TrendingUp,
    metaTitle: "Increased Revenue | Leverage RCM Solutions",
    metaDescription: "Boost your monthly collections by 10-20% within the first quarter with our expert revenue cycle management.",
    fullDescription: "Revenue optimization is at the heart of everything we do. Our Increased Revenue service is built around a comprehensive approach to capturing every dollar your practice has earned. From optimizing fee schedules to maximizing charge capture and accelerating collections, we drive measurable revenue growth.",
    benefits: [
      { title: "10-20% Collection Improvement", description: "Practices typically see a 10-20% improvement in monthly collections within the first quarter of working with us." },
      { title: "Optimized Fee Schedules", description: "We analyze and optimize your fee schedules to ensure you're billing at the correct and maximum allowable rates for your region and specialty." },
      { title: "Comprehensive Charge Capture", description: "We ensure every service rendered is accurately captured and billed — stopping revenue leakage from missed charges." },
      { title: "Accelerated Collections", description: "Our dedicated follow-up team ensures outstanding balances are collected quickly, reducing your accounts receivable aging." },
    ],
    howItWorks: [
      "Fee schedule analysis and optimization",
      "Comprehensive charge capture review",
      "Accelerated claims submission and follow-up",
      "Payer contract renegotiation support",
      "Monthly revenue performance reporting and benchmarking",
    ],
  },
  {
    slug: "bigger-savings",
    title: "Bigger Savings",
    shortDescription: "With our billing services, each physician can save up to $18K annually.",
    icon: PiggyBank,
    metaTitle: "Bigger Savings | Leverage RCM Solutions",
    metaDescription: "Save up to $18,000 per physician annually by outsourcing your medical billing to our expert team.",
    fullDescription: "Outsourcing your revenue cycle management to Leverage RCM delivers substantial cost savings compared to maintaining an in-house billing department. When you factor in salaries, benefits, training, software, compliance updates, and office overhead, the cost of in-house billing is often far higher than most practices realize.",
    benefits: [
      { title: "Up to $18K Annual Savings Per Physician", description: "When you eliminate in-house billing staff costs, software licenses, and overhead, most physicians save up to $18,000 per year." },
      { title: "No Software Overhead", description: "We handle all billing software, infrastructure, and technology costs — you pay nothing extra for the tools we use." },
      { title: "Eliminate Training Costs", description: "Keeping in-house billing staff up to date on constantly changing payer rules and codes is expensive. We absorb all of those costs." },
      { title: "Scalable Without Extra Cost", description: "As your practice grows, your billing scales with it — no need to hire additional billing staff." },
    ],
    howItWorks: [
      "Current billing cost assessment and benchmarking",
      "Identification of unnecessary billing overhead",
      "Transition to fully outsourced billing model",
      "Ongoing optimization to reduce administrative burden",
      "Regular savings and ROI reporting",
    ],
  },
  {
    slug: "denial-handling",
    title: "Denial Handling",
    shortDescription: "Pro-active handling of denied claims with maximum follow-up and Appeals.",
    icon: ShieldCheck,
    metaTitle: "Denial Handling | Leverage RCM Solutions",
    metaDescription: "Recover maximum revenue from denied claims with our proactive follow-up and expert appeals process.",
    fullDescription: "When claims are denied, most practices simply write them off — leaving significant revenue on the table. Our Denial Handling service takes a proactive, aggressive approach to denied claims recovery. We analyze every denial, develop a recovery strategy, and pursue appeals with persistence and expertise.",
    benefits: [
      { title: "Proactive Denial Management", description: "Rather than reacting to denials, we proactively monitor claim statuses and intervene before denials become write-offs." },
      { title: "Expert Appeals Process", description: "Our experienced appeals team crafts compelling, evidence-based appeals backed by documentation and medical necessity justification." },
      { title: "Maximum Recovery Rate", description: "We pursue every recoverable denial, significantly increasing the percentage of denied claims that ultimately get paid." },
      { title: "Denial Pattern Analysis", description: "By identifying patterns in your denials, we help you address root causes and prevent the same denials from recurring." },
    ],
    howItWorks: [
      "Systematic denial categorization and prioritization",
      "Rapid resubmission for administrative denials",
      "Formal appeals with supporting documentation",
      "Peer-to-peer review coordination for medical necessity denials",
      "Denial trend reporting and prevention recommendations",
    ],
  },
  {
    slug: "flexible-pricing",
    title: "Flexible Pricing",
    shortDescription: "Most flexible pricing: Collection Percentage, Fixed Monthly & Pay-Per-Claim options.",
    icon: CreditCard,
    metaTitle: "Flexible Pricing | Leverage RCM Solutions",
    metaDescription: "Choose from multiple flexible pricing models to match your practice's billing needs and volume.",
    fullDescription: "We understand that every practice is different. That's why Leverage RCM offers three distinct pricing models to best fit your practice's size, volume, and financial preferences. There are no hidden fees, no long-term lock-ins, and complete transparency in everything we charge.",
    benefits: [
      { title: "Collection Percentage Model", description: "Pay only a percentage of what we collect. This aligns our incentives with yours — we only succeed when you succeed." },
      { title: "Fixed Monthly Model", description: "Prefer predictable costs? Our fixed monthly model gives you consistent billing expenses regardless of volume fluctuations." },
      { title: "Pay-Per-Claim Model", description: "For practices with lower claim volumes, pay only for each claim submitted — a cost-effective option with no monthly minimums." },
      { title: "No Hidden Fees", description: "Complete pricing transparency. What we quote is what you pay — no setup fees, no surprise charges, no contract lock-ins." },
    ],
    howItWorks: [
      "Practice assessment to determine best pricing model",
      "Custom proposal with transparent cost breakdown",
      "Flexible terms with no long-term commitment required",
      "Monthly billing statements with complete transparency",
      "Annual review to ensure pricing model still fits your needs",
    ],
  },
  {
    slug: "dedicated-team",
    title: "Dedicated Team",
    shortDescription: "We believe that 80% of success depends on having the right people on the team.",
    icon: Users,
    metaTitle: "Dedicated Team | Leverage RCM Solutions",
    metaDescription: "Work with a dedicated billing team who knows your practice inside and out for maximum performance.",
    fullDescription: "When you partner with Leverage RCM, you don't get a call center or an anonymous billing department. You get a dedicated team of experienced billing professionals who know your practice, your specialty, your physicians, and your payers. This dedicated model is the foundation of everything we do.",
    benefits: [
      { title: "Practice-Specific Knowledge", description: "Your team learns the unique nuances of your practice, patients, and payers — delivering increasingly better results over time." },
      { title: "Single Point of Contact", description: "No more waiting on hold or explaining your situation to a different person every time. Your dedicated account manager is always there." },
      { title: "Specialty-Trained Billers", description: "Your billing team is trained specifically in your specialty's codes, modifiers, and documentation requirements." },
      { title: "Continuous Performance Improvement", description: "Your team actively seeks ways to improve your revenue cycle, bringing you actionable recommendations each month." },
    ],
    howItWorks: [
      "Dedicated account manager assignment from day one",
      "Specialty-specific team training and certification",
      "Regular performance reviews and strategy sessions",
      "Direct communication channels with your team",
      "Continuous education on payer updates affecting your practice",
    ],
  },
  {
    slug: "billing-transparency",
    title: "Billing Transparency",
    shortDescription: "Weekly & Monthly Analytical reports with a Daily Summary add transparency to the overall process.",
    icon: BarChart,
    metaTitle: "Billing Transparency | Leverage RCM Solutions",
    metaDescription: "Stay fully informed with weekly, monthly, and daily billing reports and complete process transparency.",
    fullDescription: "You should never have to wonder what's happening with your revenue cycle. Our Billing Transparency service gives you complete visibility into every aspect of your billing operation — from daily claim statuses to monthly performance analytics. We believe an informed client is an empowered client.",
    benefits: [
      { title: "Daily Summary Reports", description: "Receive a daily snapshot of claims submitted, payments received, and outstanding balances so you always know where you stand." },
      { title: "Weekly Performance Reports", description: "Weekly reports dig deeper into denial rates, aging AR, payer performance, and collection trends." },
      { title: "Monthly Analytics Package", description: "Comprehensive monthly reports including revenue cycle KPIs, year-over-year comparisons, and strategic recommendations." },
      { title: "Custom Dashboard Access", description: "Log into your practice's real-time dashboard anytime to see live data on your billing performance." },
    ],
    howItWorks: [
      "Automated daily claim status and payment reports",
      "Weekly denial and AR aging analysis",
      "Monthly revenue cycle performance dashboard",
      "Custom report configuration based on practice needs",
      "Quarterly business review with strategic billing recommendations",
    ],
  },
  {
    slug: "revenue-cycle",
    title: "Revenue Cycle",
    shortDescription: "Comprehensive management of the entire revenue lifecycle from patient access to payment.",
    icon: DollarSign,
    metaTitle: "Revenue Cycle Management | Leverage RCM Solutions",
    metaDescription: "End-to-end revenue cycle management from patient access and eligibility through billing, collections, and reporting.",
    fullDescription: "True revenue cycle management goes far beyond simply submitting claims. Our end-to-end Revenue Cycle service manages every touchpoint in your revenue lifecycle — from patient scheduling and eligibility verification through coding, billing, collections, and performance analytics. We handle it all so you can focus on care.",
    benefits: [
      { title: "Front-End Revenue Cycle", description: "Patient access, scheduling, insurance verification, and eligibility checks to ensure claims are clean before the patient even arrives." },
      { title: "Mid-Cycle Management", description: "Charge capture, medical coding, clinical documentation improvement, and claims management handled with precision." },
      { title: "Back-End Collections", description: "Payment posting, denial management, patient billing, and accounts receivable follow-up to maximize every dollar collected." },
      { title: "Analytics and Reporting", description: "Performance reporting, KPI tracking, and strategic recommendations to continuously improve your revenue cycle health." },
    ],
    howItWorks: [
      "Comprehensive revenue cycle assessment and gap analysis",
      "Front-end eligibility verification and pre-authorization",
      "Accurate charge capture and medical coding",
      "Claims submission and real-time tracking",
      "Payment posting, denial management, and patient collections",
    ],
  },
];

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return SERVICES.find((s) => s.slug === slug);
}
