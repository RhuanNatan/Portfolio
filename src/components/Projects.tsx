"use client";

import { motion } from "framer-motion";

const projects = [
  {
    id: 1,
    title: "Project Alpha",
    category: "E-Commerce",
    description: "A high-performance storefront built with Next.js and Shopify.",
  },
  {
    id: 2,
    title: "Project Beta",
    category: "Fintech",
    description: "Dashboard application with real-time data visualization.",
  },
  {
    id: 3,
    title: "Project Gamma",
    category: "Web3",
    description: "Decentralized application interface for a new protocol.",
  },
  {
    id: 4,
    title: "Project Delta",
    category: "Creative",
    description: "Interactive promotional experience for a global brand.",
  },
];

export default function Projects() {
  return (
    <section className="min-h-screen bg-[#121212] py-24 px-8 md:px-24">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-white mb-16">
            Selected Work
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              className="group relative rounded-2xl p-8 backdrop-blur-md bg-white/5 border border-white/10 overflow-hidden hover:bg-white/10 transition-colors duration-500 cursor-pointer"
            >
              {/* Subtle hover glow effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <div className="relative z-10 flex flex-col h-full justify-between min-h-[250px]">
                <div>
                  <p className="text-sm font-medium text-gray-400 mb-2 uppercase tracking-wider">
                    {project.category}
                  </p>
                  <h3 className="text-2xl font-bold text-white mb-4">
                    {project.title}
                  </h3>
                </div>
                <p className="text-gray-300">
                  {project.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
