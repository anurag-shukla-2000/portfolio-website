"use client";

import Link from "next/link";
import { motion } from "framer-motion";

interface Button {
  label: string;
  link: string;
  type?: "primary" | "secondary";
  external?: boolean;
}

interface Project {
  id: string;
  title: string;
  description: string;
  imageUrl?: string;
  videoUrl?: string;
  codeAvailable?: boolean;
  buttons?: Button[];
}

const projects: Project[] = [
  {
    id: "stock-predictor",
    title: "Data Analysis & ML",
    description:
      "Full ML pipeline: data retrieval → preprocessing → feature engineering → model training → evaluation → visualization. Example notebook uses hospital readmission workflow template and can be adapted for stock forecasting.",
    imageUrl: "/projects/hospital_screenshot.png",
    codeAvailable: true,
    buttons: [
  {
    label: "Project Applications",
    link: "/projects/stock-predictor",
    type: "primary",
    external: false,
  },
  {
    label: "Documentation (PDF)",
    link: "/projects/hospital_report.pdf",
    type: "secondary",
    external: true,
  },
  {
    label: "Project Code",
    link: "/projects/code/stock-predictor",
    type: "secondary",
    external: false,
  },
  {
    label: "Code (GitHub)",
    link: "https://github.com/anurag-shukla-2000/hospital_readmission_prediction",
    type: "secondary",
    external: true,
  },
],
  },
  {
    id: "detach-web",
    title: "App/Website Development",
    description:
      "Full product site: UI/UX design → responsive frontend (Next.js + Tailwind) → backend integration → deployment. Focused on modular design and seamless e-commerce experience.",
    imageUrl: "/projects/fullstack.png",
    codeAvailable: false,
    buttons: [
      {
        label: "Project Applications",
        link: "/projects/detach-web",
        type: "primary",
        external: false,
      },
      {
        label: "See Demo Website",
        link: "https://detach-2c5a3.firebaseapp.com/",
        type: "secondary",
        external: true,
      },
    ],
  },

  {
    id: "uiux-designs",
    title: "Premium UI/UX Design & Brand Systems",
    description:
      "High-converting interfaces for digital products. Focused on brand identity, accessibility, color psychology, typography, and Figma-based prototypes that convert users into customers.",
    imageUrl: "/projects/uiux_showcase.png",
    codeAvailable: false,
    buttons: [
      {
        label: "Design Portfolio",
        link: "/projects/uiux-designs",
        type: "primary",
      },
      {
        label: "View Behance / Dribbble",
        link: "https://www.behance.net/anuragshukla16",
        type: "secondary",
        external: true,
      },
      {
        label: "Hire for Design Work",
        link: "/projects/uiux-designs/hire",
        type: "secondary",
      },
    ],
  },

  {
  id: "teaching",
  title: "Teaching & Mentorship",
  description:
    "1-on-1 and group teaching sessions for Python, ML, AI, Web Design, Maths, Physics, SAT, and IELTS. Flexible learning pace with real-world project integration.",
  imageUrl: "/projects/teaching.png",
  codeAvailable: false,
  buttons: [
    {
      label: "View Course Outlines",
      link: "/projects/teaching",
      type: "primary",
    },
    {
      label: "Book a Class",
      link: "/projects/teaching/apply",
      type: "secondary",
    },
    
  ],
},
{
  id: "business-consulting",
  title: "Business Consulting & Startup Setup",
  description:
    "LLP & Pvt Ltd registration, legal setup, financial planning, brand identity, and full digital system integration for early-stage startups and freelancers.",
  imageUrl: "/projects/business.png",
  codeAvailable: false,
  buttons: [
    {
      label: "Consulting Services",
      link: "/projects/business-consulting",
      type: "primary",
      external: false,
    },
    {
      label: "Book Consultation",
      link: "/projects/business-consulting/hire",
      type: "secondary",
      external: false,
    },
  ],
},

{
  id: "marketing",
  title: "Social Media Marketing & Talent Management",
  description: "Comprehensive social media growth for brands and individuals — content creation, photography, modeling direction, and digital campaign execution.",
  imageUrl: "/projects/marketing_showcase.png",
  codeAvailable: false,
  buttons: [
    {
      label: "Explore Services",
      link: "/projects/marketing",
      type: "primary",
      external: false,
    },
    {
      label: "Book Management",
      link: "/projects/marketing/hire",
      type: "secondary",
      external: false,
    },
  ],
},

];

export default function Projects() {
  return (
    <section id="projects" className="pt-8 pb-12 bg-gray-300 text-gray-900">
      <h2 className="text-3xl font-bold text-center mb-12">Projects & Portfolio</h2>

      <div className="max-w-6xl mx-auto grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
        {projects.map((project, i) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: i * 0.08 }}
            className="bg-gray-50 shadow-lg rounded-lg overflow-hidden hover:shadow-2xl transition"
          >
            <div className="relative group">
              {project.videoUrl ? (
                <video
                  autoPlay
                  loop
                  muted
                  className="w-full h-64 object-cover rounded-t-lg"
                >
                  <source src={project.videoUrl} type="video/mp4" />
                </video>
              ) : project.imageUrl ? (
                <img
                  src={project.imageUrl}
                  alt={project.title}
                  className="w-full h-64 object-cover rounded-t-lg"
                />
              ) : (
                <div className="w-full h-64 bg-gray-200 rounded-t-lg flex items-center justify-center">
                  <span className="text-gray-500">No preview</span>
                </div>
              )}

              <div className="absolute inset-0 bg-black/60 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition flex flex-col justify-center items-center text-center p-6 rounded-t-lg">
                <h3 className="text-2xl font-bold text-white drop-shadow-lg">{project.title}</h3>
                <p className="text-gray-100 mt-3 text-sm leading-relaxed drop-shadow">{project.description}</p>
              </div>
            </div>

            <div className="p-6 flex flex-wrap gap-3 justify-center">
              {project.buttons?.map((btn) =>
                btn.external ? (
                  <a
                    key={btn.label}
                    href={btn.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`px-4 py-2 rounded-lg font-semibold transition ${
                      btn.type === "primary" ? "bg-blue-600 text-white hover:bg-blue-700" : "bg-gray-800 text-white hover:bg-black"
                    }`}
                  >
                    {btn.label}
                  </a>
                ) : (
                  <Link
                    key={btn.label}
                    href={btn.link}
                    className={`px-4 py-2 rounded-lg font-semibold transition ${
                      btn.type === "primary" ? "bg-blue-600 text-white hover:bg-blue-700" : "bg-gray-800 text-white hover:bg-black"
                    }`}
                  >
                    {btn.label}
                  </Link>
                )
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
