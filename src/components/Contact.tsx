"use client";

import { useState } from "react";

export default function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    
    // Prevent multiple submissions
    if (isSubmitting) return;
    
    setIsSubmitting(true);
    
    const form = e.currentTarget;
    const formData = new FormData(form);
    const formDataObject = {
      name: formData.get('name'),
      email: formData.get('email'),
      message: formData.get('message'),
    };
    
    let success = false;
    
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formDataObject),
      });

      // Check if response is truly successful
      if (response.ok) {
        const result = await response.json();
        if (result.success) {
          success = true;
          alert("Message sent successfully! I'll get back to you within 24 hours.");
          
          // CLEAR THE FORM - Multiple methods to ensure it works
          form.reset(); // Method 1: Reset the entire form
          
          // Method 2: Manually clear each field as backup
          const nameInput = form.querySelector('[name="name"]') as HTMLInputElement;
          const emailInput = form.querySelector('[name="email"]') as HTMLInputElement;
          const messageInput = form.querySelector('[name="message"]') as HTMLTextAreaElement;
          
          if (nameInput) nameInput.value = '';
          if (emailInput) emailInput.value = '';
          if (messageInput) messageInput.value = '';
          
        } else {
          throw new Error(result.message || 'API returned error');
        }
      } else {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
    } catch (error) {
      console.error('Form submission error:', error);
      // Only show error if we haven't already shown success
      if (!success) {
        alert("Failed to send message. Please try again.");
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-20 bg-white text-gray-900 border-t border-gray-100">
      <div className="max-w-4xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Let&apos;s Work Together</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Get in touch and discuss what you need.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Contact Form */}
          <div className="bg-gray-50 rounded-2xl p-8 border border-gray-200">
            <h3 className="text-xl font-semibold mb-6 text-gray-900">Send a Message</h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <input
                  type="text"
                  name="name"
                  placeholder="Your Name"
                  required
                  className="w-full p-4 bg-white rounded-lg border border-gray-300 focus:outline-none focus:border-gray-500 transition-colors"
                />
              </div>
              <div>
                <input
                  type="email"
                  name="email"
                  placeholder="your.email@example.com"
                  required
                  className="w-full p-4 bg-white rounded-lg border border-gray-300 focus:outline-none focus:border-gray-500 transition-colors"
                />
              </div>
              <div>
                <textarea
                  name="message"
                  placeholder="Tell me about your project, timeline, and budget..."
                  rows={5}
                  required
                  className="w-full p-4 bg-white rounded-lg border border-gray-300 focus:outline-none focus:border-gray-500 transition-colors resize-none"
                />
              </div>
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-black text-white font-medium py-4 rounded-lg hover:bg-gray-800 transition-colors shadow-sm disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? 'Sending...' : 'Send Message'}
              </button>
            </form>
          </div>

          {/* Platform Links & Info */}
          <div className="space-y-8">
            {/* Quick Contact */}
            <div>
              <h3 className="text-xl font-semibold mb-4 text-gray-900">Hire Me On</h3>
              <div className="space-y-4">
                <a
                  href="https://www.upwork.com/freelancers/~0145b31a2d167c0405"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center p-4 bg-white rounded-lg border border-gray-200 hover:border-gray-300 transition-colors group"
                >
                  <div className="w-10 h-10 bg-orange-500 rounded-lg flex items-center justify-center mr-4">
                    <span className="text-white font-bold text-sm">UW</span>
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900 group-hover:text-orange-600 transition-colors">
                      Upwork
                    </div>
                    <div className="text-sm text-gray-600">Professional freelance platform</div>
                  </div>
                </a>
                
                <a
                  href="https://www.fiverr.com/anurag_shukla__"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center p-4 bg-white rounded-lg border border-gray-200 hover:border-gray-300 transition-colors group"
                >
                  <div className="w-10 h-10 bg-green-500 rounded-lg flex items-center justify-center mr-4">
                    <span className="text-white font-bold text-sm">FI</span>
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900 group-hover:text-green-600 transition-colors">
                      Fiverr
                    </div>
                    <div className="text-sm text-gray-600">Quick project-based work</div>
                  </div>
                </a>
              </div>
            </div>

            {/* Response Info */}
            <div className="bg-blue-50 rounded-xl p-6 border border-blue-200">
              <h4 className="font-semibold text-blue-900 mb-2">What to Expect</h4>
              <ul className="text-sm text-blue-800 space-y-2">
                <li className="flex items-center">
                  <div className="w-1.5 h-1.5 bg-blue-500 rounded-full mr-3"></div>
                  Response within 24 hours
                </li>
                <li className="flex items-center">
                  <div className="w-1.5 h-1.5 bg-blue-500 rounded-full mr-3"></div>
                  Free initial consultation
                </li>
                <li className="flex items-center">
                  <div className="w-1.5 h-1.5 bg-blue-500 rounded-full mr-3"></div>
                  Transparent pricing & timeline
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}