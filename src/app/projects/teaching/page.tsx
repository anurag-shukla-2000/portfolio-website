"use client";
import { motion } from "framer-motion";
import Link from "next/link";

export default function TeachingPage() {
  const subjects = [
    {
      title: "Python Programming",
      levels: ["Beginner to Advanced Concepts/Code", "Data Analysis", "Machine Learning", "Visualization"],
      description: "Master Python from basics to advanced applications including ML, data science, and automation."
    },
    {
      title: "Web Design & Development",
      levels: ["HTML/CSS", "JavaScript", "React/Next.js", "UI/UX Design"],
      description: "Complete web development stack with modern frameworks and design principles."
    },
    {
      title: "Mathematics",
      levels: ["Class 8,9,10,", "Class 11-12 CBSE", "Calculus", "Probability", "Algebra & Statistics"],
      description: "Comprehensive math tutoring so that your concepts are set for life."
    },
    {
      title: "Physics",
      levels: ["Class 11-12 CBSE", "JEE/NEET Foundation", "Mechanics", "Electromagnetism"],
      description: "Concept-driven physics learning with practical applications and problem-solving techniques."
    },
    {
      title: "IELTS Preparation",
      levels: ["All Modules", "Writing & Speaking", "Reading Strategies", "Listening Skills"],
      description: "Targeted IELTS training with proven strategies for achieving 7.5+ band score."
    },
    {
      title: "SAT Math",
      levels: ["Algebra", "Advanced Math", "Problem Solving", "Data Analysis"],
      description: "Comprehensive SAT Math preparation focused on 720+ score with timed practice tests."
    }
  ];

  const qualifications = [
    "Masters In Applied Computer Science - Dalhousie University",
    "B.Tech Computer Science — 82% (R.G.P.V., 2022)",
    "12th CBSE — 90% (Physics-85 Maths-90 English-95)",
    "10th CBSE — 9.6 CGPA",
    "IELTS 2022 Band 8.5",
    "IELTS 2025 Band 8.0",
    "SAT 2018 - 1420/1600"
  ];

  return (
    <main className="min-h-screen bg-white text-gray-900">
      {/* Hero Section */}
      <section className="pt-30 pb-8 px-6 border-b border-gray-100">
        <div className="max-w-4xl mx-auto text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl font-bold mb-4"
          >
            I love to Teach
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-lg text-gray-600 max-w-2xl mx-auto"
          >
            I used to teach all the backbancher 1 hour before exam. Now I teach students online with a structured approach to help them excel in their academics and competitive exams.
          </motion.p>
        </div>
      </section>

      {/* Subjects Grid */}
      <section className="py-12 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-2xl font-bold text-center mb-8"
          >
            Comprehensive Course Catalog
          </motion.h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {subjects.map((subject, index) => (
              <motion.div
                key={subject.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ scale: 1.02 }}
                className="group cursor-pointer"
              >
                <div className="bg-white p-6 rounded-xl border border-gray-200 hover:border-gray-300 transition-all duration-300 shadow-sm hover:shadow-md h-full">
                  <h3 className="font-semibold text-lg mb-3 text-gray-900 group-hover:text-black">
                    {subject.title}
                  </h3>
                  <p className="text-gray-600 text-sm mb-4 leading-relaxed">
                    {subject.description}
                  </p>
                  <div className="space-y-2">
                    {subject.levels.map((level, i) => (
                      <div key={i} className="flex items-center text-sm text-gray-500">
                        <div className="w-1.5 h-1.5 bg-gray-400 rounded-full mr-3" />
                        {level}
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Qualifications & Pricing */}
      <section className="py-12 px-6 bg-gray-50 border-t border-gray-100">
        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8">
            {/* Qualifications */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h3 className="font-bold text-lg mb-4 text-gray-900">Academic Credentials</h3>
              <div className="space-y-3">
                {qualifications.map((qual, index) => (
                  <motion.div
                    key={qual}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-start space-x-3 text-sm text-gray-600"
                  >
                    <div className="w-1 h-1 bg-gray-400 rounded-full mt-2 flex-shrink-0" />
                    <span>{qual}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Pricing */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h3 className="font-bold text-lg mb-4 text-gray-900">Pricing Structure</h3>
              <div className="space-y-4">
                <div className="bg-white p-4 rounded-lg border border-gray-200">
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-semibold text-gray-900">Individual Sessions</span>
                    <span className="font-bold text-lg">₹700</span>
                  </div>
                  <p className="text-sm text-gray-600">Per 1-hour online class</p>
                </div>
                
                <div className="bg-white p-4 rounded-lg border border-gray-200">
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-semibold text-gray-900">Group Batches</span>
                    <span className="font-bold text-lg">₹500</span>
                  </div>
                  <p className="text-sm text-gray-600">Per person (max 5 students)</p>
                </div>
                
                <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-blue-500 rounded-full" />
                    <span className="text-sm font-medium text-blue-900">Free 15-minute trial session</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12 px-6 border-t border-gray-100">
        <div className="max-w-2xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h3 className="text-xl font-bold mb-4 text-gray-900">I also applied to many Universities, and understand the process, and can help you with the process and share my experience of doing masters abroad</h3>
            <p className="text-gray-600 mb-6 text-sm">
              Book your free trial session and experience personalized learning today. Don't worry about money if you are still in school. Just send me a message.
            </p>
            <Link
              href="/projects/teaching/apply"
              className="inline-flex items-center px-6 py-3 bg-black text-white font-medium rounded-lg hover:bg-gray-800 transition-colors shadow-sm"
            >
              Book Session
            </Link>
          </motion.div>
        </div>
      </section>
    </main>
  );
}