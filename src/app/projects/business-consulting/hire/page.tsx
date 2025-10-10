"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";

export default function HireBusinessConsulting() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    businessStage: "",
    service: "",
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
      const response = await fetch('/api/business-consulting', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(form),
      });

      if (response.ok) {
        alert("Your consultation request has been submitted. We'll contact you within 24 hours!");
        setForm({
          name: "",
          email: "",
          phone: "",
          businessStage: "",
          service: "",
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
    <main className="min-h-screen bg-gradient-to-br from-blue-950 via-neutral-950 to-black text-gray-100 py-28 px-6">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-8"
        >
          <Link href="/projects/business-consulting" className="text-blue-400 hover:text-blue-300 mb-4 inline-block">
            ← Back to Services
          </Link>
          <h1 className="text-4xl font-bold text-white mb-4">
            Book Your Business Consultation
          </h1>
          <p className="text-gray-300 max-w-2xl mx-auto">
            Get professional help with company setup, legal registration, branding, financial planning,
            and digital transformation. Fill out the form below to get started.
          </p>
        </motion.div>

        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="bg-neutral-900/70 backdrop-blur-sm rounded-2xl shadow-xl p-8 space-y-8 border border-blue-500/20"
        >
          {/* Personal Information */}
          <div>
            <h3 className="text-xl font-semibold text-white mb-6 border-b border-blue-500/30 pb-2">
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
                  className="w-full px-4 py-3 rounded-lg bg-neutral-800 border border-neutral-700 text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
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
                  className="w-full px-4 py-3 rounded-lg bg-neutral-800 border border-neutral-700 text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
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
                  className="w-full px-4 py-3 rounded-lg bg-neutral-800 border border-neutral-700 text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="+91 12345 67890"
                />
              </div>

              <div>
                <label className="block mb-3 font-semibold text-gray-200">Business Stage *</label>
                <select
                  name="businessStage"
                  value={form.businessStage}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-lg bg-neutral-800 border border-neutral-700 text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="">Select your business stage</option>
                  <option value="idea">Just an Idea / Planning Phase</option>
                  <option value="pre-registration">Ready for Registration</option>
                  <option value="registered">Registered but Need Structure</option>
                  <option value="growing">Growing & Scaling</option>
                  <option value="established">Established Business</option>
                </select>
              </div>
            </div>
          </div>

          {/* Service Requirements */}
          <div>
            <h3 className="text-xl font-semibold text-white mb-6 border-b border-blue-500/30 pb-2">
              Service Requirements
            </h3>
            <div className="space-y-6">
              <div>
                <label className="block mb-3 font-semibold text-gray-200">Primary Service Needed *</label>
                <select
                  name="service"
                  value={form.service}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-lg bg-neutral-800 border border-neutral-700 text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="">Select service</option>
                  <option value="llp">LLP Registration</option>
                  <option value="pvt-ltd">Private Limited Registration</option>
                  <option value="sole-proprietor">Sole Proprietorship Setup</option>
                  <option value="gst-compliance">GST Registration & Compliance</option>
                  <option value="financial-planning">Financial Planning & Tax Strategy</option>
                  <option value="digital-setup">Digital Business Setup</option>
                  <option value="branding">Brand Identity & Marketing</option>
                  <option value="pitch-deck">Pitch Deck & Funding Docs</option>
                  <option value="complete">Complete Business Setup Package</option>
                  <option value="consultation">General Business Consultation</option>
                </select>
              </div>

              <div>
                <label className="block mb-3 font-semibold text-gray-200">Additional Requirements</label>
                <textarea
                  name="message"
                  rows={4}
                  value={form.message}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg bg-neutral-800 border border-neutral-700 text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Tell us about your specific needs, timeline, budget considerations, or any questions you have..."
                />
              </div>
            </div>
          </div>

          {/* Additional Information */}
          <div className="bg-blue-500/10 rounded-xl p-6 border border-blue-500/20">
            <h4 className="font-semibold text-blue-300 mb-3">What to Expect Next</h4>
            <ul className="text-gray-300 text-sm space-y-2">
              <li className="flex items-start">
                <span className="text-blue-400 mr-2">•</span>
                <span>We'll contact you within 24 hours to understand your requirements</span>
              </li>
              <li className="flex items-start">
                <span className="text-blue-400 mr-2">•</span>
                <span>Free initial consultation to discuss your business goals</span>
              </li>
              <li className="flex items-start">
                <span className="text-blue-400 mr-2">•</span>
                <span>Customized package and pricing based on your specific needs</span>
              </li>
              <li className="flex items-start">
                <span className="text-blue-400 mr-2">•</span>
                <span>Clear timeline and process explanation</span>
              </li>
            </ul>
          </div>

           <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-4 rounded-lg bg-gradient-to-r from-blue-600 to-cyan-600 text-white font-semibold hover:from-blue-700 hover:to-cyan-700 transition text-lg shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isSubmitting ? 'Submitting...' : 'Submit Consultation Request'}
          </button>

          <p className="text-gray-400 text-center text-sm">
            We respect your privacy. Your information is secure and will never be shared with third parties.
          </p>
        </motion.form>

        {/* Quick Contact Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-center mt-12"
        >
          <p className="text-gray-400 mb-4">Prefer to reach out directly?</p>
          <div className="flex flex-wrap justify-center gap-6 text-sm">
            <div className="flex items-center text-gray-300">
              <span className="text-blue-400 mr-2">📧</span>
              <span>anurags17shukla@gmail.com</span>
            </div>
            <div className="flex items-center text-gray-300">
              <span className="text-blue-400 mr-2">📱</span>
              <span>+91 9244967565</span>
            </div>
            <div className="flex items-center text-gray-300">
              <span className="text-blue-400 mr-2">🕒</span>
              <span>Mon-Sat: 9AM - 6PM</span>
            </div>
          </div>
        </motion.div>
      </div>
    </main>
  );
}