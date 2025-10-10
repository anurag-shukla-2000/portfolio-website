"use client";
import { FaReact, FaNodeJs, FaFigma } from "react-icons/fa";
import { 
  SiNextdotjs, 
  SiTensorflow, 
  SiPytorch, 
  SiPython, 
  SiHtml5, 
  SiCss3, 
  SiJavascript, 
  SiPostgresql, 
  SiAdobeillustrator, 
  SiAdobephotoshop, 
  SiMongodb 
} from "react-icons/si";

const technicalSkills = [
  { name: "Python", icon: <SiPython className="text-yellow-500" /> },
  { name: "Machine Learning", icon: <SiTensorflow className="text-orange-500" /> },
  { name: "Deep Learning / AI", icon: <SiPytorch className="text-red-600" /> },
  { name: "SQL", icon: <SiPostgresql className="text-blue-600" /> },
  { name: "MongoDB", icon: <SiMongodb className="text-green-700" /> },
  { name: "React", icon: <FaReact className="text-blue-500" /> },
  { name: "Next.js", icon: <SiNextdotjs className="text-black" /> },
  { name: "Node.js", icon: <FaNodeJs className="text-green-500" /> },
  { name: "HTML5", icon: <SiHtml5 className="text-orange-500" /> },
  { name: "CSS3", icon: <SiCss3 className="text-blue-500" /> },
  { name: "JavaScript", icon: <SiJavascript className="text-yellow-400" /> },
  { name: "UI/UX Design", icon: <FaFigma className="text-pink-500" /> },
  { name: "Illustrator", icon: <SiAdobeillustrator className="text-orange-600" /> },
  { name: "Photoshop", icon: <SiAdobephotoshop className="text-blue-600" /> },
  { name: "Digital Painting", icon: <FaFigma className="text-purple-500" /> },
  { name: "Mockups", icon: <FaFigma className="text-gray-700" /> },
];

export default function About() {
const skillCategories = [
  {
    title: "AI & Machine Learning",
    skills: ["Python Programming", "Computer Vision (OpenCV, YOLO)", "Natural Language Processing", "Model Training & Deployment", "Data Analysis & Visualization", "AWS Cloud Services"]
  },
  {
    title: "Full-Stack Development",
    skills: ["JavaScript/TypeScript", "React & Next.js", "Node.js & Express", "MongoDB Database", "HTML/CSS & Responsive Design", "MERN Stack Development", "Single-Page Applications (SPA)"]
  },
  {
    title: "Data Science & Analytics",
    skills: ["Data Analysis & Insights", "Data Visualization", "Statistical Modeling", "Business Intelligence", "Data Preprocessing", "Analytical Reporting"]
  },
  {
    title: "Creative & Design",
    skills: ["UI/UX Design & Prototyping", "Logo Design", "Social Media Content Creation", "Digital Art & Design", "Visual Storytelling", "Brand Identity", "Video Production"]
  },
  {
    title: "Business & Entrepreneurship",
    skills: ["Business Strategy & Planning", "Company Formation & Legal", "Financial Planning & Tax Strategy", "Marketing & Growth", "Pitch Deck Development", "Product Management"]
  },
  {
    title: "Teaching & Mentorship",
    skills: ["Python/ML Tutoring", "Web Development Instruction", "Technical Mentoring", "Academic - Mathematics & Physics", "IELTS & SAT Test Prep", "Abroad Education Application"]
  },
  {
    title: "Tools & Technologies",
    skills: ["Git & Version Control", "Docker & Containerization", "AWS Cloud Platform", "Data Visualization Tools", "Design Software", "Development Environments"]
  }
];

  return (
    <section id="about" className="py-24 bg-white text-gray-900">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-6">Building Digital Excellence</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            From code to creative vision, I architect solutions that bridge technology and business 
            with a focus on measurable impact and user-centric design.
          </p>
        </div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left Column - Personal Story & Technical Skills */}
          <div className="space-y-12">
            {/* Personal Story */}
            <div className="space-y-6">
              <h3 className="text-2xl font-semibold mb-6">My Journey</h3>
              <div className="space-y-4 text-gray-700 leading-relaxed">
<p>
I earned my B.Tech in Computer Science, building a strong foundation in software engineering and problem-solving. I then began a Master's in Applied Computer Science at Dalhousie University to deepen my expertise in AI and full-stack development. I'm currently taking a break from the program to dive headfirst into the real world—applying my skills through freelancing and building my own business from the ground up.
</p>

<p>
My professional path kicked off at TinoIQ, where I started as a Data Analyst, digging into data to find meaningful stories and insights. I then grew into a Machine Learning Engineer, where I was responsible for building and deploying complete, end-to-end automated systems. Now, I'm using that full range of experience in my own ventures. I'm freelancing, working directly with clients, and fully immersed in the journey of creating and growing my own business. This hands-on chapter is teaching me about everything from tech execution and UI/UX design to the core strategy of running a business.
</p>

<p>
At my core, I'm a builder. Nothing excites me more than taking an idea and turning it into something real and functional. This drive is the common thread through everything I do—whether it's writing code for a new feature, analyzing data for a client, designing a sleek user interface, creating engaging social media content, or developing the strategy for my own company. I'm passionate about using technology to make things that are not just smart and efficient, but also visually appealing and genuinely engaging for people.
</p>
              </div>
            </div>

            {/* Technical Skills Grid */}
            <div>
              <h3 className="text-2xl font-semibold mb-6">Technical Stack</h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                {technicalSkills.map((skill) => (
                  <div 
                    key={skill.name} 
                    className="flex flex-col items-center justify-center p-4 bg-gray-50 border border-gray-200 rounded-lg hover:shadow-md transition-all"
                  >
                    <div className="text-3xl mb-2">{skill.icon}</div>
                    <span className="text-sm font-medium text-center text-gray-700">{skill.name}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column - Core Competencies */}
          <div className="bg-gray-50 rounded-2xl p-8 border border-gray-200">
            <h3 className="text-2xl font-semibold mb-8 text-center">Core Competencies</h3>
            <div className="space-y-6">
              {skillCategories.map((category, index) => (
                <div key={category.title} className="space-y-3">
                  <h4 className="font-semibold text-gray-900 text-lg">{category.title}</h4>
                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill, skillIndex) => (
                      <span
                        key={skill}
                        className="px-3 py-1 bg-white border border-gray-300 rounded-full text-sm text-gray-700 hover:border-blue-500 transition-colors"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Philosophy */}
        <div className="text-center mt-16 pt-8 border-t border-gray-200">
          <p className="text-lg text-gray-600 italic max-w-2xl mx-auto">
            "I believe in building not just products, but partnerships—transforming complex challenges 
            into elegant solutions that drive real business value."
          </p>
        </div>
      </div>
    </section>
  );
}

