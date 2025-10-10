"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

export default function UIDesignPortfolio() {
  const [fullscreenImage, setFullscreenImage] = useState<string | null>(null);
  const [hoveredSkill, setHoveredSkill] = useState<number | null>(null);

  const projects = [
    {
      img: "/projects/uiux_showcase1.png",
      title: "E-commerce Design",
      desc: "Next-generation shopping interface with dynamic product cards, seamless navigation, and psychologically driven color systems designed for retention and conversion.",
      tags: ["UI Design", "User Research", "Prototyping"],
    },
    {
      img: "/projects/uiux_showcase2.png",
      title: "Finance Dashboard",
      desc: "Data visualization experience emphasizing clarity, responsiveness, and intelligent micro-interactions built for actionable insights and ease of use.",
      tags: ["UX Design", "Data Viz", "Interaction Design"],
    },
  ];

  const skills = [
    { name: "UI/UX Design", level: 95, color: "from-purple-500 to-pink-500" },
    { name: "Illustration", level: 88, color: "from-blue-500 to-cyan-500" },
    { name: "Animation", level: 92, color: "from-green-500 to-emerald-500" },
    { name: "Graphic Design", level: 90, color: "from-orange-500 to-red-500" },
    { name: "Video Editing", level: 85, color: "from-indigo-500 to-purple-500" },
    { name: "Branding Systems", level: 93, color: "from-teal-500 to-blue-500" },
    { name: "Photography", level: 82, color: "from-pink-500 to-rose-500" },
    { name: "Motion Design", level: 89, color: "from-yellow-500 to-orange-500" },
  ];

  const software = [
    { name: "Figma", icon: "🎨", proficiency: "Expert" },
    { name: "Adobe Creative Suite", icon: "🔄", proficiency: "Advanced" },
    { name: "After Effects", icon: "⚡", proficiency: "Advanced" },
    { name: "Premiere Pro", icon: "🎬", proficiency: "Advanced" },
    { name: "Procreate", icon: "✏️", proficiency: "Expert" },
    { name: "Blender", icon: "🔄", proficiency: "Intermediate" },
  ];

     // Fixed floating animation using keyframes
  const floatingAnimation = {
    y: [0, -20, 0],
    transition: {
      duration: 4,
      repeat: Infinity,
      ease: "easeInOut"
    }
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-900 via-neutral-950 to-black text-gray-100 py-24 px-6 relative overflow-hidden">
      {/* Animated Background Elements */}
      <motion.div
        className="absolute top-30 left-10 w-4 h-4 bg-purple-500/20 rounded-full"
        animate={{ y: [0, -20, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute top-40 right-20 w-6 h-6 bg-blue-500/20 rounded-full"
        animate={{ y: [0, -20, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1 }}
      />
      <motion.div
        className="absolute bottom-40 left-8 w-3 h-3 bg-green-500/20 rounded-full"
        animate={{ y: [0, -20, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 2 }}
      />

      
      <div className="max-w-6xl mx-auto relative z-10">
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-6xl font-bold text-white mb-6 tracking-tight"
          >
            Visual Design
            <motion.span
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-white-400 mt-2"
            >
              & Digital Experiences
            </motion.span>
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed"
          >
            Crafting immersive digital experiences through storytelling, 
            <span className="text-blue-300"> usability</span>, and 
            <span className="text-blue-300"> visual precision</span>
          </motion.p>
        </motion.div>

        {/* Projects Showcase */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="grid md:grid-cols-2 gap-8 mb-24"
        >
          {projects.map((project, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.2 }}
              whileHover={{ y: -10 }}
              className="group cursor-pointer"
              onClick={() => setFullscreenImage(project.img)}
            >
              <div className="relative overflow-hidden rounded-2xl bg-neutral-900/50 backdrop-blur-sm border border-neutral-800/50">
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.4 }}
                  className="relative h-80 overflow-hidden"
                >
                  <Image
                    src={project.img}
                    alt={project.title}
                    fill
                    className="object-cover transition-all duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500" />
                </motion.div>
                
                <div className="p-6">
                  <h3 className="text-2xl font-semibold text-white mb-3 group-hover:text-purple-300 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-gray-400 text-sm leading-relaxed mb-4">
                    {project.desc}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag, tagIndex) => (
                      <span
                        key={tagIndex}
                        className="px-3 py-1 bg-neutral-800/50 text-gray-300 text-xs rounded-full border border-neutral-700/50"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Skills Section */}
<motion.div
  initial={{ opacity: 0, y: 40 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true }}
  transition={{ duration: 0.8 }}
  className="mb-24"
>
  <h2 className="text-4xl font-bold text-center mb-16 text-white">
    Design <span className="text-gray-300">Expertise</span>
  </h2>
  
  <div className="grid md:grid-cols-2 gap-12">
    {/* Skills List */}
    <div className="space-y-4">
      {skills.map((skill, index) => (
        <motion.div
          key={skill.name}
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: index * 0.1 }}
          whileHover={{ x: 10 }}
          className="group cursor-default"
        >
          <div className="flex items-center justify-between p-4 rounded-lg bg-neutral-900/30 border border-neutral-800/30 hover:border-neutral-700/50 transition-all">
            <span className="text-gray-300 font-medium text-lg">{skill.name}</span>
            <motion.div
              initial={{ scale: 0, rotate: -180 }}
              whileInView={{ scale: 1, rotate: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 + 0.3 }}
              className="text-white text-sm opacity-0 group-hover:opacity-100 transition-opacity"
            >
              ✓
            </motion.div>
          </div>
        </motion.div>
      ))}
    </div>

    {/* Software Tools */}
    <div className="grid grid-cols-2 gap-4">
      {software.map((tool, index) => (
        <motion.div
          key={tool.name}
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: index * 0.1 }}
          whileHover={{ scale: 1.02, y: -2 }}
          className="bg-neutral-900/30 backdrop-blur-sm p-6 rounded-xl border border-neutral-800/30 text-center group hover:border-neutral-700/50 transition-all"
        >
          <motion.div 
            className="text-2xl mb-3"
            whileHover={{ scale: 1.1 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            {tool.icon}
          </motion.div>
          <h3 className="text-white font-semibold text-sm mb-2">{tool.name}</h3>
          <span className="text-gray-400 text-xs">{tool.proficiency}</span>
        </motion.div>
      ))}
    </div>
  </div>
</motion.div>{/* Live Portfolio Section */}
<motion.div
  initial={{ opacity: 0, y: 40 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true }}
  transition={{ duration: 0.8 }}
  className="text-center mb-20"
>
  <h2 className="text-4xl font-bold mb-8 text-white">
    Live <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">Project</span>
  </h2>
  
  <motion.div
    whileHover={{ scale: 1.01 }}
    transition={{ duration: 0.3 }}
    className="relative rounded-lg overflow-hidden border border-neutral-700/30 bg-neutral-900/20 backdrop-blur-sm mx-auto max-w-4xl"
  >
    <iframe
      src="https://www.behance.net/embed/project/236292597?ilo0=1"
      className="w-full h-[450px] border-0"
      allowFullScreen
      allow="autoplay; clipboard-write"
      title="Product Design Project"
      scrolling="no"
    />
  </motion.div>
</motion.div>

       {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <div className="bg-neutral-900/50 backdrop-blur-sm rounded-2xl p-12 border border-neutral-800/50">
            <h3 className="text-3xl font-bold text-white mb-4">
              Ready to create something extraordinary?
            </h3>
            <p className="text-gray-400 mb-8 max-w-md mx-auto">
              Let's collaborate to bring your vision to life with stunning design and seamless user experiences.
            </p>
            <Link
              href="/projects/uiux-designs/hire"
              className="inline-flex items-center gap-2 mt-6 px-5 py-2.5 rounded-lg bg-neutral-800/50 text-gray-300 font-medium hover:bg-neutral-700/50 transition-all duration-300 border border-neutral-700/50 hover:border-neutral-600/50"
  >
              Start Your Project
              <motion.span
                animate={{ x: [0, 5, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
                className="ml-2"
              >
                →
              </motion.span>
            </Link>
          </div>
        </motion.div>
      </div>
      
      
      {/* Fullscreen Image Modal */}
      <AnimatePresence>
        {fullscreenImage && (
          <motion.div
            className="fixed inset-0 bg-black/90 backdrop-blur-md flex items-center justify-center z-50 p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setFullscreenImage(null)}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="relative max-w-6xl w-full"
            >
              <Image
                src={fullscreenImage}
                alt="Fullscreen Project"
                width={1200}
                height={800}
                className="w-full h-auto rounded-2xl shadow-2xl"
              />
              <button
                className="absolute -top-4 -right-4 w-8 h-8 bg-red-500 rounded-full flex items-center justify-center text-white hover:bg-red-600 transition-colors"
                onClick={() => setFullscreenImage(null)}
              >
                ×
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}