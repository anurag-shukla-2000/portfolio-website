"use client";
import { useState } from "react";

export default function HireForDesignWork() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    projectType: "",
    budget: "",
    message: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      const response = await fetch('/api/design-hire', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        alert("Form submitted successfully! I'll get back to you shortly.");
        setFormData({
          name: "",
          email: "",
          projectType: "",
          budget: "",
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
    <div className="min-h-screen bg-neutral-950 text-white px-6 py-30 flex justify-center">
      <div className="max-w-2xl w-full">
        <h1 className="text-4xl font-bold mb-6 text-center">
          Hire for Design Work
        </h1>
        <p className="text-gray-400 mb-10 text-center">
          Let’s collaborate on your next UI/UX, branding, or visual design
          project. Fill out the form below and I’ll respond within 24 hours.
        </p>

        <form
          onSubmit={handleSubmit}
          className="space-y-6 bg-neutral-900 p-8 rounded-2xl shadow-xl"
        >
          <div>
            <label className="block text-sm mb-2">Full Name</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              className="w-full p-3 bg-neutral-800 rounded-lg text-white border border-neutral-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm mb-2">Email Address</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full p-3 bg-neutral-800 rounded-lg text-white border border-neutral-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm mb-2">Project Type</label>
            <select
              name="projectType"
              value={formData.projectType}
              onChange={handleChange}
              required
              className="w-full p-3 bg-neutral-800 rounded-lg text-white border border-neutral-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">Select type</option>
              <option value="UI/UX Design">UI/UX Design</option>
              <option value="Branding & Logo">Branding & Logo</option>
              <option value="Illustration">Illustration</option>
              <option value="Video Editing">Video Editing</option>
              <option value="Animation">Animation</option>
              <option value="Other">Other</option>
            </select>
          </div>

          <div>
            <label className="block text-sm mb-2">Estimated Budget (₹)</label>
            <input
              type="text"
              name="budget"
              value={formData.budget}
              onChange={handleChange}
              placeholder="Example: ₹10,000 - ₹50,000"
              className="w-full p-3 bg-neutral-800 rounded-lg text-white border border-neutral-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm mb-2">Project Description</label>
            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              rows="5"
              placeholder="Describe your project goals, style, and timeline..."
              required
              className="w-full p-3 bg-neutral-800 rounded-lg text-white border border-neutral-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
            ></textarea>
          </div>
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-4 rounded-lg bg-gradient-to-r from-blue-600 to-gray-600 text-white font-semibold hover:from-blue-700 hover:to-gray-700 transition text-lg shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isSubmitting ? 'Submitting...' : 'Submit Request'}
          </button>
        </form>
      </div>
    </div>
  );
}
