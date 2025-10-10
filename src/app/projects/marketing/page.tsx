"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import { 
  ChartBarIcon, 
  VideoCameraIcon, 
  UserGroupIcon,
  MegaphoneIcon,
  UsersIcon,
  BriefcaseIcon,
  ShoppingCartIcon,
  ChartPieIcon,
  ShieldCheckIcon
} from "@heroicons/react/24/outline";

export default function MarketingManagement() {
  const services = [
    {
      title: "Social Media Growth",
      desc: "Strategic content calendars, engagement optimization, and audience building across all major platforms.",
      icon: ChartBarIcon,
    },
    {
      title: "Content Production",
      desc: "Professional photoshoots, video production, and graphic design for consistent brand storytelling.",
      icon: VideoCameraIcon,
    },
    {
      title: "Influencer Branding",
      desc: "Personal brand development, niche positioning, and strategic collaboration management.",
      icon: UserGroupIcon,
    },
    {
      title: "Paid Advertising",
      desc: "Data-driven ad campaigns across Meta, Google, and TikTok with precise targeting and optimization.",
      icon: MegaphoneIcon,
    },
    {
      title: "Partnership Strategy",
      desc: "Brand collaboration setup, sponsorship deals, and strategic partnership development.",
      icon: UsersIcon,
    },
    {
      title: "Portfolio Development",
      desc: "Professional portfolio creation, profile optimization, and personal branding strategy.",
      icon: BriefcaseIcon,
    },
    {
      title: "E-commerce Strategy",
      desc: "Product launch campaigns, sales funnel optimization, and online store performance.",
      icon: ShoppingCartIcon,
    },
    {
      title: "Performance Analytics",
      desc: "Comprehensive growth metrics, ROI tracking, and data-driven strategy optimization.",
      icon: ChartPieIcon,
    },
    {
      title: "Reputation Management",
      desc: "Online reputation protection, crisis communication, and brand safety strategies.",
      icon: ShieldCheckIcon,
    },
  ];

  const clients = [
    { type: "Content Creators", desc: "Monetizing influence and building sustainable personal brands" },
    { type: "Small Businesses", desc: "Digital transformation and market presence expansion" },
    { type: "Startup Founders", desc: "Establishing authority and accelerating brand growth" },
    { type: "Artists & Performers", desc: "Audience development and creative brand positioning" },
  ];

  const packages = [
    {
      title: "Essential Growth",
      price: "₹3000",
      period: "month",
      features: ["Content Strategy", "Profile Optimization", "Monthly Analytics", "Email Support"],
    },
    {
      title: "Professional Suite",
      price: "₹8,000",
      period: "month",
      features: ["Full Content Creation", "Ad Campaign Management", "Partnership Outreach", "Weekly Strategy"],
      popular: true
    },
    {
      title: "Enterprise Solution",
      price: "₹20,000",
      period: "month",
      features: ["Dedicated Team", "Crisis Management", "Media Relations", "Priority Support"],
    },
  ];

  return (
    <main className="min-h-screen bg-black text-gray-900">
      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6 bg-black-900 text-gray-100">
        <div className="max-w-4xl mx-auto text-center">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl font-bold text-white mb-6"
          >
            Strategic Marketing & Brand Growth
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-slate-300 leading-relaxed"
          >
            I will architect digital presence while you focus on your craft. 
            Comprehensive strategies for growth, engagement, and market Acknowledgement.
          </motion.p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 px-6 bg-slate-800/30">
        <div className="max-w-6xl mx-auto">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl font-bold text-center mb-16 text-white"
          >
            Comprehensive Marketing Services
          </motion.h2>
          
          <div className="grid md:grid-cols-3 gap-6">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="group bg-slate-800/50 backdrop-blur-sm p-6 rounded-2xl border border-slate-700/50 hover:border-blue-500/30 transition-all"
              >
                <div className="w-12 h-12 bg-blue-500/10 rounded-xl flex items-center justify-center mb-4 group-hover:bg-blue-500/20 transition-colors">
                  <service.icon className="w-6 h-6 text-blue-400" />
                </div>
                <h3 className="text-xl font-semibold text-white mb-3">
                  {service.title}
                </h3>
                <p className="text-slate-300 text-sm leading-relaxed">
                  {service.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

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
    {clients.map((client, i) => (
      <motion.div
        key={i}
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: i * 0.1 }}
        className="bg-gray-900/70 p-6 rounded-2xl border border-blue-500/20 w-64"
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
  <h2 className="text-3xl font-bold mb-6 text-white">Management Packages</h2>
  <div className="flex flex-wrap justify-center gap-8">
    {packages.map((pkg, i) => (
      <motion.div
        key={i}
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: i * 0.2 }}
        className={`bg-gray-900/70 p-8 rounded-2xl border w-80 relative ${
          pkg.popular ? 'border-blue-500 ring-2 ring-blue-500/20' : 'border-blue-500/20'
        }`}
      >
        {pkg.popular && (
          <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-blue-500 text-white px-4 py-1 rounded-full text-sm font-semibold">
            Most Popular
          </div>
        )}
        <h3 className="text-2xl font-semibold mb-4 text-white">
          {pkg.title}
        </h3>
        <div className="mb-6">
          <span className="text-3xl font-bold text-white">{pkg.price}</span>
          <span className="text-gray-400 text-sm ml-2">/{pkg.period}</span>
        </div>
        <ul className="text-gray-300 text-sm space-y-3 mb-8">
          {pkg.features.map((feature, j) => (
            <li key={j} className="flex items-center">
              <span className="text-blue-400 mr-2">✓</span>
              {feature}
            </li>
          ))}
        </ul>
        <Link
          href="/projects/marketing/hire"
          className="w-full py-3 rounded-lg bg-blue-600 text-white font-semibold hover:bg-blue-700 transition block text-center"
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
    href="/projects/marketing/hire"
    className="pt-4 px-8 py-4 rounded-lg bg-blue-600 text-white font-semibold hover:bg-blue-700 transition"
  >
    Start Your Brand Growth Journey
  </Link>
  <p className="pt-5 pb-8 text-gray-400 mt-4 text-sm">
    Ready to transform your digital presence? Book a free strategy call today.
  </p>
</motion.div>
    </main>
  );
}