"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";

export default function TeachingApply() {
  const [form, setForm] = useState({ 
    name: "", 
    email: "", 
    phone: "",
    subject: "", 
    experience: "",
    goals: "",
    preferredTime: "",
    message: "" 
  });

   const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      const response = await fetch('/api/teaching-apply', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(form),
      });

      if (response.ok) {
        alert("Thank you! I'll contact you within 24 hours to schedule your session.");
        setForm({ 
          name: "", 
          email: "", 
          phone: "",
          subject: "", 
          experience: "",
          goals: "",
          preferredTime: "",
          message: "" 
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

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  return (
    <main className="min-h-screen bg-white text-gray-900">
      {/* Header */}
      <section className="pt-30 px-6 border-b border-gray-100">
        <div className="max-w-4xl mx-auto text-center">
          <Link href="/projects/teaching" className="text-gray-500 hover:text-gray-700 text-sm mb-4 inline-block">
            ← Back to Teaching
          </Link>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-3xl font-bold mb-3"
          >
            Book Your Learning Session
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-gray-600 max-w-2xl mx-auto"
          >
            Start your learning journey with a free 15-minute trial session
          </motion.p>
        </div>
      </section>

      {/* Application Form */}
      <section className="py-12 px-6">
        <div className="max-w-2xl mx-auto">
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            {/* Personal Information */}
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Full Name *
                </label>
                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  required
                  className="w-full p-3 bg-white rounded-lg border border-gray-300 focus:outline-none focus:border-gray-500 transition-colors"
                  placeholder="Your full name"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email Address *
                </label>
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  required
                  className="w-full p-3 bg-white rounded-lg border border-gray-300 focus:outline-none focus:border-gray-500 transition-colors"
                  placeholder="your.email@example.com"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Phone Number
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  className="w-full p-3 bg-white rounded-lg border border-gray-300 focus:outline-none focus:border-gray-500 transition-colors"
                  placeholder="+91 12345 67890"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Preferred Time
                </label>
                <select
                  name="preferredTime"
                  value={form.preferredTime}
                  onChange={handleChange}
                  className="w-full p-3 bg-white rounded-lg border border-gray-300 focus:outline-none focus:border-gray-500 transition-colors"
                >
                  <option value="">Select preferred time</option>
                  <option value="morning">Morning (9AM - 12PM)</option>
                  <option value="afternoon">Afternoon (12PM - 4PM)</option>
                  <option value="evening">Evening (4PM - 8PM)</option>
                  <option value="weekend">Weekend</option>
                </select>
              </div>
            </div>

            {/* Learning Details */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Subject of Interest *
              </label>
              <select
                name="subject"
                value={form.subject}
                onChange={handleChange}
                required
                className="w-full p-3 bg-white rounded-lg border border-gray-300 focus:outline-none focus:border-gray-500 transition-colors"
              >
                <option value="">Select a subject</option>
                <option value="python">Python Programming</option>
                <option value="web-dev">Web Design & Development</option>
                <option value="mathematics">Mathematics</option>
                <option value="physics">Physics</option>
                <option value="ielts">IELTS Preparation</option>
                <option value="sat">SAT Math</option>
                <option value="other">Other</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Current Experience Level
              </label>
              <select
                name="experience"
                value={form.experience}
                onChange={handleChange}
                className="w-full p-3 bg-white rounded-lg border border-gray-300 focus:outline-none focus:border-gray-500 transition-colors"
              >
                <option value="">Select your level</option>
                <option value="beginner">Beginner</option>
                <option value="intermediate">Intermediate</option>
                <option value="advanced">Advanced</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Learning Goals *
              </label>
              <textarea
                name="goals"
                value={form.goals}
                onChange={handleChange}
                required
                rows={3}
                className="w-full p-3 bg-white rounded-lg border border-gray-300 focus:outline-none focus:border-gray-500 transition-colors resize-none"
                placeholder="What do you want to achieve? (e.g., master Python basics, improve IELTS score, prepare for exams...)"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Additional Notes
              </label>
              <textarea
                name="message"
                value={form.message}
                onChange={handleChange}
                rows={3}
                className="w-full p-3 bg-white rounded-lg border border-gray-300 focus:outline-none focus:border-gray-500 transition-colors resize-none"
                placeholder="Any specific topics, schedule preferences, or questions..."
              />
            </div>

            {/* Submit Button */}
                        <motion.button
              type="submit"
              disabled={isSubmitting}
              whileHover={!isSubmitting ? { scale: 1.02 } : {}}
              whileTap={!isSubmitting ? { scale: 0.98 } : {}}
              className="w-full bg-black text-white font-medium py-3 rounded-lg hover:bg-gray-800 transition-all duration-300 shadow-sm disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSubmitting ? 'Submitting...' : 'Book Free Trial Session'}
            </motion.button>

            <p className="text-center text-gray-500 text-sm">
              I'll contact you within 24 hours to confirm your free trial session
            </p>
          </motion.form>
        </div>
      </section>

      {/* Quick Info */}
      <section className="py-8 px-6 bg-gray-50 border-t border-gray-100">
        <div className="max-w-2xl mx-auto text-center">
          <div className="grid md:grid-cols-3 gap-6 text-sm text-gray-600">
            <div>
              <div className="font-medium text-gray-900 mb-1">Free Trial</div>
              <div>15-minute session</div>
            </div>
            <div>
              <div className="font-medium text-gray-900 mb-1">Flexible Schedule</div>
              <div>Online sessions</div>
            </div>
            <div>
              <div className="font-medium text-gray-900 mb-1">Quick Response</div>
              <div>Within 24 hours</div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}