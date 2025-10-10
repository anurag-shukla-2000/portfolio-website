// src/app/projects/[projectId]/page.tsx
"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { motion } from "framer-motion";

interface Button {
  label: string;
  link: string;
  type?: "primary" | "secondary";
  external?: boolean;
}

interface ProjectDetail {
  title: string;
  description: string;
  steps?: string[];
  buttons?: Button[];
  skills?: string[];
  softwares?: string[];
}

const projectMap: Record<string, ProjectDetail> = {
  "stock-predictor": {
    title: "Data Analysis & Machine Learning",
    description:
      "A full pipeline demonstrating data retrieval, preprocessing, feature engineering, modeling, evaluation and visualization. This example uses the hospital readmission notebook as a complete ML workflow template and can be adapted for stock forecasting/Sales Predictions, and other businesses.",
    steps: [
      "Data collection: APIs/CSV/DB extraction",
      "Preprocessing: missing values, scaling, encoding",
      "EDA: distributions, correlations and initial visualizations",
      "Feature engineering: time-series features, rolling stats, lag features",
      "Modeling: train/test split, model selection (RandomForest, XGBoost, LSTM etc.)",
      "Evaluation: backtesting, metrics (RMSE, MAE, ROC-AUC where applicable)",
      "Deployment: batch/real-time prediction and dashboarding - Tableau",
    ],
    buttons: [
      { label: "Project Code", link: "/projects/code/stock-predictor", type: "primary", external: false },
      { label: "Code (GitHub)", link: "https://github.com/anurag-shukla-2000/hospital_readmission_prediction", type: "secondary", external: true },
      { label: "Documentation (PDF)", link: "/projects/hospital_report.pdf", type: "secondary", external: true },
    ],
  },

  "detach-web": {
    title: "App/Website Development",
    description:
      "Full product site for your idea → design → frontend → backend → deployment → monitoring. Focus on modular product UI and responsive e-commerce layout.",
    steps: [
      "Ideation & wireframes (Figma)",
      "Visual design & prototyping",
      "Frontend implementation: Next.js + TailwindCSS",
      "Backend & APIs: product management, cart, orders",
      "Testing: responsive QA and performance optimization",
      "Deployment & monitoring",
    ],
    buttons: [
      { label: "Visit Website", link: "https://detach-2c5a3.firebaseapp.com/", type: "primary", external: true },
    ],
  },

  "ui-ux-design": {
    title: "UI/UX Design & Visual Storytelling",
    description:
      "End-to-end design process focused on impactful visuals, storytelling, and user-centered interaction using top-tier tools and workflows.",
    steps: [
      "Research & User Persona Creation: Understanding brand goals and user psychology",
      "Wireframing: Mapping logical flows and user interactions",
      "High-Fidelity Design: Clean, conversion-focused interfaces in Figma and XD",
      "Motion & Visual Design: Adding animations, transitions, and branded identity",
      "Client Delivery: Final assets, prototypes, and design documentation",
    ],
    buttons: [
      {
        label: "View Prototype",
        link: "https://www.figma.com/",
        type: "primary",
      },
      {
        label: "Case Study (PDF)",
        link: "/projects/uiux_case_study.pdf",
        type: "secondary",
      },
    ],
    skills: [
      "Illustration",
      "Animation",
      "Graphic Design",
      "Video Editing",
      "UI/UX",
      "Branding & Logo",
      "Cinematography",
      "Photography",
      "Stop Motion",
      "Procreate",
    ],
    softwares: [
      "Photoshop",
      "Premiere Pro",
      "Illustrator",
      "Figma",
      "Adobe XD",
      "After Effects",
      "Adobe Audition",
      "Autodesk Sketchbook",
      "DragonFrame",
    ],
  },
};

export default function ProjectDetail() {
  const params = useParams();
  const projectId = params?.projectId as string;
  const project = projectMap[projectId];

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <p className="text-gray-600 text-lg font-medium">Project not found.</p>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-white text-gray-900">
      {/* Header */}
      <section className="pt-30 pb-8 px-6 border-b border-gray-100">
        <div className="max-w-4xl mx-auto text-center">
          <Link href="/#projects" className="text-gray-500 hover:text-gray-700 text-sm mb-4 inline-block">
            ← Back to Projects
          </Link>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-3xl font-bold mb-3"
          >
            {project.title}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-gray-600 max-w-2xl mx-auto leading-relaxed"
          >
            {project.description}
          </motion.p>
        </div>
      </section>

    {/* Project Steps */}
{project.steps && (
  <section className="pt-12 pb-8 px-6">
    <div className="max-w-4xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="bg-gray-50 rounded-2xl p-8 border border-gray-200"
      >
        <h2 className="text-xl font-bold mb-6 text-gray-900">Project Process</h2>
        <div className="space-y-4">
          {project.steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="flex items-start space-x-4"
            >
              <div className="w-6 h-6 bg-black text-white rounded-full flex items-center justify-center text-sm font-medium flex-shrink-0 mt-0.5">
                {index + 1}
              </div>
              <p className="text-gray-700 leading-relaxed">{step}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  </section>
)}

      {/* Skills & Software */}
      {(project.skills || project.softwares) && (
        <section className="py-8 px-6 bg-gray-50">
          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-2 gap-8">
              {project.skills && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                >
                  <h3 className="font-bold text-lg mb-4 text-gray-900">Skills Applied</h3>
                  <div className="flex flex-wrap gap-2">
                    {project.skills.map((skill, index) => (
                      <motion.span
                        key={skill}
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.05 }}
                        className="px-3 py-1 bg-white border border-gray-300 rounded-full text-sm text-gray-700"
                      >
                        {skill}
                      </motion.span>
                    ))}
                  </div>
                </motion.div>
              )}

              {project.softwares && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                >
                  <h3 className="font-bold text-lg mb-4 text-gray-900">Tools & Software</h3>
                  <div className="flex flex-wrap gap-2">
                    {project.softwares.map((software, index) => (
                      <motion.span
                        key={software}
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.05 }}
                        className="px-3 py-1 bg-white border border-gray-300 rounded-full text-sm text-gray-700"
                      >
                        {software}
                      </motion.span>
                    ))}
                  </div>
                </motion.div>
              )}
            </div>
          </div>
        </section>
      )}

      {/* Action Buttons */}
      {project.buttons && (
        <section className="pt-8 pb-30 px-6">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="space-y-4"
            >
              <h3 className="text-xl font-bold mb-6 text-gray-900">Explore This Project</h3>
              <div className="flex flex-wrap justify-center gap-4">
                {project.buttons.map((btn, index) =>
                  btn.external ? (
                    <motion.a
                      key={btn.label}
                      href={btn.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className={`px-6 py-3 rounded-lg font-medium transition-all ${
                        btn.type === "primary" 
                          ? "bg-black text-white hover:bg-gray-800 shadow-sm" 
                          : "bg-white text-gray-900 border border-gray-300 hover:border-gray-400 shadow-sm"
                      }`}
                    >
                      {btn.label}
                    </motion.a>
                  ) : (
                    <motion.div
                      key={btn.label}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <Link
                        href={btn.link}
                        className={`px-6 py-3 rounded-lg font-medium transition-all block ${
                          btn.type === "primary" 
                            ? "bg-black text-white hover:bg-gray-800 shadow-sm" 
                            : "bg-white text-gray-900 border border-gray-300 hover:border-gray-400 shadow-sm"
                        }`}
                      >
                        {btn.label}
                      </Link>
                    </motion.div>
                  )
                )}
              </div>
            </motion.div>
          </div>
        </section>
      )}
    </main>
  );
}