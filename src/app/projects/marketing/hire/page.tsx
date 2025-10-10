"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";

export default function HireMarketingManagement() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    clientType: "",
    socialMedia: "",
    currentFollowers: "",
    goals: "",
    budget: "",
    timeline: "",
    message: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      const response = await fetch('/api/marketing-apply', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(form),
      });

      if (response.ok) {
        alert("Your marketing management request has been submitted. We'll contact you within 24 hours!");
        setForm({
          name: "",
          email: "",
          phone: "",
          clientType: "",
          socialMedia: "",
          currentFollowers: "",
          goals: "",
          budget: "",
          timeline: "",
          message: "",
        });
      } else {
        alert("Failed to submit form. Please try again.");
      }
    } catch (error) {
      alert("Failed to submit form. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-900 via-neutral-800 to-black text-gray-100 py-28 px-6">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-8"
        >
          <Link href="/projects/marketing" className="text-purple-400 hover:text-purple-300 mb-4 inline-block">
            ← Back to Services
          </Link>
          <h1 className="text-4xl font-bold text-white mb-4">
            Apply for Marketing & Management
          </h1>
          <p className="text-gray-300 max-w-2xl mx-auto">
            Tell us about your brand, goals, and vision. We'll create a customized growth strategy just for you.
          </p>
        </motion.div>

        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="bg-neutral-900/70 backdrop-blur-sm rounded-2xl shadow-xl p-8 space-y-8 border border-purple-500/20"
        >
          {/* Personal Information */}
          <div>
            <h3 className="text-xl font-semibold text-white mb-6 border-b border-purple-500/30 pb-2">
              Personal Information
            </h3>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block mb-3 font-semibold text-gray-200">Full Name *</label>
                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-lg bg-neutral-800 border border-neutral-700 text-gray-100 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  placeholder="Your full name"
                />
              </div>

              <div>
                <label className="block mb-3 font-semibold text-gray-200">Email Address *</label>
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-lg bg-neutral-800 border border-neutral-700 text-gray-100 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  placeholder="your.email@example.com"
                />
              </div>

              <div>
                <label className="block mb-3 font-semibold text-gray-200">Phone Number</label>
                <input
                  type="tel"
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg bg-neutral-800 border border-neutral-700 text-gray-100 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  placeholder="+91 12345 67890"
                />
              </div>

              <div>
                <label className="block mb-3 font-semibold text-gray-200">You are a *</label>
                <select
                  name="clientType"
                  value={form.clientType}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-lg bg-neutral-800 border border-neutral-700 text-gray-100 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                >
                  <option value="">Select your role</option>
                  <option value="model">Model / Creator</option>
                  <option value="influencer">Social Media Influencer</option>
                  <option value="business">Business Owner</option>
                  <option value="artist">Artist / Performer</option>
                  <option value="startup">Startup Founder</option>
                  <option value="other">Other</option>
                </select>
              </div>
            </div>
          </div>

          {/* Current Presence */}
          <div>
            <h3 className="text-xl font-semibold text-white mb-6 border-b border-purple-500/30 pb-2">
              Current Digital Presence
            </h3>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block mb-3 font-semibold text-gray-200">Main Social Media Profile</label>
                <input
                  type="url"
                  name="socialMedia"
                  value={form.socialMedia}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg bg-neutral-800 border border-neutral-700 text-gray-100 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  placeholder="https://instagram.com/yourprofile"
                />
              </div>

              <div>
                <label className="block mb-3 font-semibold text-gray-200">Current Followers/Subscribers</label>
                <select
                  name="currentFollowers"
                  value={form.currentFollowers}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg bg-neutral-800 border border-neutral-700 text-gray-100 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                >
                  <option value="">Select range</option>
                  <option value="0-1k">0 - 1,000</option>
                  <option value="1k-10k">1,000 - 10,000</option>
                  <option value="10k-50k">10,000 - 50,000</option>
                  <option value="50k-100k">50,000 - 100,000</option>
                  <option value="100k+">100,000+</option>
                </select>
              </div>
            </div>
          </div>

          {/* Goals & Requirements */}
          <div>
            <h3 className="text-xl font-semibold text-white mb-6 border-b border-purple-500/30 pb-2">
              Goals & Requirements
            </h3>
            <div className="space-y-6">
              <div>
                <label className="block mb-3 font-semibold text-gray-200">Primary Goals *</label>
                <textarea
                  name="goals"
                  rows={3}
                  value={form.goals}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-lg bg-neutral-800 border border-neutral-700 text-gray-100 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  placeholder="What do you want to achieve? (e.g., grow followers, get brand deals, improve engagement, launch products...)"
                />
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block mb-3 font-semibold text-gray-200">Monthly Budget</label>
                  <select
                    name="budget"
                    value={form.budget}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg bg-neutral-800 border border-neutral-700 text-gray-100 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  >
                    <option value="">Select budget range</option>
                    <option value="10k-25k">₹10,000 - ₹25,000</option>
                    <option value="25k-50k">₹25,000 - ₹50,000</option>
                    <option value="50k-100k">₹50,000 - ₹100,000</option>
                    <option value="100k+">₹100,000+</option>
                  </select>
                </div>

                <div>
                  <label className="block mb-3 font-semibold text-gray-200">Desired Timeline</label>
                  <select
                    name="timeline"
                    value={form.timeline}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg bg-neutral-800 border border-neutral-700 text-gray-100 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  >
                    <option value="">Select timeline</option>
                    <option value="immediate">Immediate Start</option>
                    <option value="1month">Within 1 Month</option>
                    <option value="3months">1-3 Months</option>
                    <option value="flexible">Flexible</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block mb-3 font-semibold text-gray-200">Additional Message</label>
                <textarea
                  name="message"
                  rows={4}
                  value={form.message}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg bg-neutral-800 border border-neutral-700 text-gray-100 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  placeholder="Any specific requirements, challenges, or questions you have..."
                />
              </div>
            </div>
          </div>

                    <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-4 rounded-lg bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold hover:from-purple-700 hover:to-pink-700 transition text-lg shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isSubmitting ? 'Submitting...' : 'Apply for Management Services'}
          </button>

          <p className="text-gray-400 text-center text-sm">
            We'll review your application and contact you within 24 hours to discuss your custom growth strategy.
          </p>
        </motion.form>
      </div>
    </main>
  );
}