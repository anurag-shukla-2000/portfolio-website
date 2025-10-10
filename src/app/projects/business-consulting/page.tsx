"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import {
  BuildingOfficeIcon,
  ChartBarIcon,
  GlobeAltIcon,
  TagIcon,
  PresentationChartLineIcon,
  PaintBrushIcon,
  DocumentTextIcon,
  CurrencyDollarIcon,
  CpuChipIcon
} from "@heroicons/react/24/outline";


export default function BusinessConsulting() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-950 via-neutral-950 to-black text-gray-100 py-30 px-6">
      <div className="max-w-6xl mx-auto">

        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <h1 className="text-5xl font-extrabold text-white mb-6 tracking-tight">
            Business Consulting & Startup Solutions
          </h1>
          <p className="text-lg text-gray-300 max-w-3xl mx-auto leading-relaxed">
            From registration to scaling — I will help you structure, legalize, and grow your business.
            Whether you're a freelancer, a new founder, or a growing enterprise — I will set up your base right.
          </p>
        </motion.div>

        {/* Capabilities Grid */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="grid md:grid-cols-3 gap-8 mb-24"
        >
{[
  {
    title: "Company Formation",
    desc: "LLP, Private Limited, or Sole Proprietorship setup with all required legal filings (PAN, TAN, GST, MSME, DSC, MCA filings).",
    icon: BuildingOfficeIcon,
  },
  {
    title: "Financial & Compliance Planning",
    desc: "Accounting systems, expense planning, cash-flow mapping, tax consultancy, and CA coordination for returns and audits.",
    icon: ChartBarIcon,
  },
  {
    title: "Digital Business Setup",
    desc: "Website & brand creation, domain + hosting integration, Google workspace setup, and digital presence establishment.",
    icon: GlobeAltIcon,
  },
  {
    title: "Strategy & Operations",
    desc: "Competitor analysis, pricing structure, process optimization, SOP design, and team management planning.",
    icon: TagIcon,
  },
  {
    title: "Pitch Decks & Funding Docs",
    desc: "Professional investor decks, valuation estimates, and startup documentation for incubation, angel, or seed rounds.",
    icon: PresentationChartLineIcon,
  },
  {
    title: "Brand Identity & Marketing Systems",
    desc: "Logo, branding, and social strategy systems ensuring consistency and engagement across Instagram, LinkedIn, and web.",
    icon: PaintBrushIcon,
  },
  {
    title: "Legal Documentation",
    desc: "Drafting partnership agreements, terms of service, privacy policies, and other essential legal documents.",
    icon: DocumentTextIcon,
  },
  {
    title: "Tax Planning & GST",
    desc: "Optimal tax structure planning, GST registration, return filings, and compliance management.",
    icon: CurrencyDollarIcon,
  },
  {
    title: "Business Process Automation",
    desc: "Workflow automation, CRM setup, and digital tool integration for operational efficiency.",
    icon: CpuChipIcon,
  },
].map((item, i) => (
  <motion.div
    key={i}
    initial={{ opacity: 0, y: 40 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.6, delay: i * 0.1 }}
    className="bg-neutral-900/70 backdrop-blur-sm p-8 rounded-2xl shadow-lg hover:scale-[1.02] transition-all border border-blue-500/20 hover:border-blue-500/40"
  >
    <div className="w-12 h-12 bg-blue-500/10 rounded-xl flex items-center justify-center mb-4">
      <item.icon className="w-6 h-6 text-blue-400" />
    </div>
    <h3 className="text-2xl font-semibold text-white mb-3">
      {item.title}
    </h3>
    <p className="text-gray-300 text-sm leading-relaxed">{item.desc}</p>
  </motion.div>
))}
        </motion.div>

        
        {/* Credentials */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="bg-neutral-900/70 backdrop-blur-sm rounded-2xl shadow-xl p-10 mb-20 border border-blue-500/20"
        >
          <h2 className="text-3xl font-bold mb-8 text-center text-white">
            Why Work With Me?
          </h2>

          <div className="grid md:grid-cols-2 gap-10">
            <div>
              <ul className="text-gray-300 space-y-4">
                <li className="flex items-start">
                  <span className="text-blue-400 mr-3 text-lg">✓</span>
                  <span>Hands-on experience with real LLP & Pvt Ltd registration process through MCA</span>
                </li>
                <li className="flex items-start">
                  <span className="text-blue-400 mr-3 text-lg">✓</span>
                  <span>Guidance from legal, CA, and finance professionals in execution</span>
                </li>
                <li className="flex items-start">
                  <span className="text-blue-400 mr-3 text-lg">✓</span>
                  <span>Practical startup structure understanding — from idea to invoice</span>
                </li>
                <li className="flex items-start">
                  <span className="text-blue-400 mr-3 text-lg">✓</span>
                  <span>Technical background in automation & web systems integration</span>
                </li>
              </ul>
            </div>
            <div>
              <ul className="text-gray-300 space-y-4">
                <li className="flex items-start">
                  <span className="text-blue-400 mr-3 text-lg">✓</span>
                  <span>End-to-end solution: Legal setup → Branding → Digital launch</span>
                </li>
                <li className="flex items-start">
                  <span className="text-blue-400 mr-3 text-lg">✓</span>
                  <span>Affordable pricing for small founders and early teams</span>
                </li>
                <li className="flex items-start">
                  <span className="text-blue-400 mr-3 text-lg">✓</span>
                  <span>Direct mentoring for founders on operational planning & execution</span>
                </li>
                <li className="flex items-start">
                  <span className="text-blue-400 mr-3 text-lg">✓</span>
                  <span>Scalable services — ideal for freelancers converting to official entities</span>
                </li>
              </ul>
            </div>
          </div>
        </motion.div>

        {/* Client Types */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <h2 className="text-3xl font-bold mb-12 text-white">Perfect For</h2>
          <div className="flex flex-wrap justify-center gap-6">
            {[
              { type: "Startups & Founders", desc: "Turning ideas into registered, operational businesses" },
              { type: "Freelancers", desc: "Transitioning from individual to registered business entity" },
              { type: "Small Businesses", desc: "Scaling operations with proper legal and financial structure" },
              { type: "E-commerce Ventures", desc: "Setting up complete online business infrastructure" },
            ].map((client, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="bg-neutral-900/70 p-6 rounded-2xl border border-blue-500/20 w-64"
              >
                <h3 className="text-xl font-semibold mb-3 text-blue-300">{client.type}</h3>
                <p className="text-gray-300 text-sm">{client.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Pricing Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <h2 className="pt-8 pb-4 text-3xl font-bold mb-6 text-white">Consulting Packages</h2>
          <div className="flex flex-wrap justify-center gap-8">
            {[
              {
                title: "Startup Foundation",
                price: "₹12,000",
                period: "one-time",
                features: ["LLP/Pvt Ltd Registration", "GST Registration", "PAN & TAN", "Basic Documentation"],
                color: "blue"
              },
              {
                title: "Growth Package",
                price: "₹20,000",
                period: "one-time",
                features: ["Everything in Foundation", "Digital Presence Setup", "Financial Planning", "3 Months Support"],
                color: "green",
                popular: true
              },
              {
                title: "Complete Build",
                price: "₹30,000",
                period: "one-time",
                features: ["Full Business Setup", "Brand Identity", "Marketing Strategy", "6 Months Support"],
                color: "purple"
              },
            ].map((pkg, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.2 }}
                className={`bg-neutral-900/70 p-8 rounded-2xl border w-80 relative ${
                  pkg.popular ? 'border-blue-500 ring-2 ring-blue-500/20' : 'border-blue-500/20'
                }`}
              >
                {pkg.popular && (
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-blue-500 text-white px-4 py-1 rounded-full text-sm font-semibold">
                    Most Popular
                  </div>
                )}
                <h3 className={`text-2xl font-semibold mb-4 text-${pkg.color}-400`}>
                  {pkg.title}
                </h3>
                <div className="mb-6">
                  <span className="text-3xl font-bold text-white">{pkg.price}</span>
                  <span className="text-gray-400 text-sm ml-2">/{pkg.period}</span>
                </div>
                <ul className="text-gray-300 text-sm space-y-3 mb-8">
                  {pkg.features.map((feature, j) => (
                    <li key={j} className="flex items-center">
                      <span className="text-green-400 mr-2">✓</span>
                      {feature}
                    </li>
                  ))}
                </ul>
                <Link
                  href="/projects/business-consulting/hire"
                  className={`w-full py-3 rounded-lg bg-${pkg.color}-600 text-white font-semibold hover:bg-${pkg.color}-700 transition block text-center`}
                >
                  Get Started
                </Link>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <Link
            href="/projects/business-consulting/hire"
            className="px-8 pt-4 pb-4 rounded-lg bg-gradient-to-r from-blue-600 to-cyan-600 text-white font-semibold hover:from-blue-700 hover:to-cyan-700 transition shadow-lg"
          >
            Start Your Business Journey
          </Link>
          <p className="py-4 text-gray-400 mt-4 text-sm">
            Ready to build your business the right way? Book a free consultation today.
          </p>
        </motion.div>
      </div>
    </main>
  );
}