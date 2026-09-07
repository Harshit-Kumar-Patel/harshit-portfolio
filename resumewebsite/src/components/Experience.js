import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { FiCalendar, FiMapPin, FiUsers } from 'react-icons/fi';

const Experience = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const experiences = [
    {
      title: "Product Management Intern",
      company: "Dutient.ai",
      location: "Remote",
      period: "Aug 2026 – Present",
      responsibilities: [
        "Supporting product discovery, requirements definition, and execution across cross-functional teams.",
        "Contributing to PRDs, user stories, acceptance criteria, and feature briefs for product initiatives.",
        "Supporting user research, usability testing, competitive analysis, and identification of product opportunities.",
        "Assisting with backlog prioritization, sprint planning, and roadmap tracking to support product delivery.",
        "Working across product strategy, GTM planning, customer discovery, product analytics, and feature adoption initiatives."
      ]
    },
    {
      title: "LLM Post-Training Intern",
      company: "Ethara AI",
      location: "Remote",
      period: "Jan 2026 – Jun 2026",
      responsibilities: [
        "Evaluated large language model outputs for reasoning quality, factual accuracy, and instruction following.",
        "Supported supervised fine-tuning (SFT) workflows and dataset refinement to improve post-training performance.",
        "Worked on improving model alignment and response consistency across a wide range of prompts."
      ]
    },
    {
      title: "Product Research Intern",
      company: "Institute for Global Research on Public Policy & the SDGs",
      location: "Remote",
      period: "Jan 2026 – Jun 2026",
      responsibilities: [
        "Conducted market research and product discovery for AI and EdTech initiatives.",
        "Identified customer pain points through qualitative research and secondary analysis.",
        "Turned research findings into product recommendations that fed directly into roadmap planning."
      ]
    },
    {
      title: "Computer Science Faculty",
      company: "Sant Sai Shikshan Sansthan",
      location: "Varanasi",
      period: "Jul 2025",
      responsibilities: [
        "Delivered practical, application-based Computer Science instruction and improved student engagement through structured lesson planning."
      ]
    }
  ];

  return (
    <section id="experience" className="py-20 bg-white dark:bg-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <motion.h2
            className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Professional Experience
          </motion.h2>
          <motion.p
            className="text-xl text-gray-600 dark:text-gray-300"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            Building impactful solutions and leading teams
          </motion.p>
        </motion.div>

        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              transition={{ duration: 0.6, delay: 0.6 + index * 0.2 }}
              className="glass dark:glass-dark p-8 rounded-3xl shadow-xl hover:shadow-2xl transition-shadow duration-300"
            >
              <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                    {exp.title}
                  </h3>
                  <div className="flex items-center space-x-4 text-gray-600 dark:text-gray-300">
                    <div className="flex items-center space-x-1">
                      <FiUsers className="w-4 h-4" />
                      {exp.url ? (
                        <a
                          href={exp.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-semibold text-primary-500 hover:text-primary-600 hover:underline"
                        >
                          {exp.company}
                        </a>
                      ) : (
                        <span className="font-semibold">{exp.company}</span>
                      )}
                    </div>
                    <div className="flex items-center space-x-1">
                      <FiMapPin className="w-4 h-4" />
                      <span>{exp.location}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <FiCalendar className="w-4 h-4" />
                      <span>{exp.period}</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <h4 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3">
                  Key Responsibilities:
                </h4>
                <ul className="space-y-2">
                  {exp.responsibilities.map((responsibility, idx) => (
                    <motion.li
                      key={idx}
                      className="flex items-start space-x-3 text-gray-700 dark:text-gray-300"
                      initial={{ opacity: 0, x: -20 }}
                      animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                      transition={{ duration: 0.4, delay: 0.8 + index * 0.2 + idx * 0.1 }}
                    >
                      <div className="w-2 h-2 bg-primary-500 rounded-full mt-2 flex-shrink-0"></div>
                      <span>{responsibility}</span>
                    </motion.li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;