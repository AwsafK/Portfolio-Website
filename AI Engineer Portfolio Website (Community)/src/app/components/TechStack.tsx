import React from 'react';
import { motion } from 'motion/react';

const categories = [
  {
    label: 'Languages',
    skills: ['Java', 'Python', 'C++', 'JavaScript', 'SQL', 'Assembly (MIPS)'],
  },
  {
    label: 'AI / ML',
    skills: ['Hugging Face', 'Scikit-learn', 'Random Forest', 'NLP', 'Machine Learning'],
  },
  {
    label: 'Frameworks & Tools',
    skills: ['Node.js', 'Docker', 'Git / GitHub', 'JUnit', 'CI/CD'],
  },
  {
    label: 'Software Engineering',
    skills: ['Data Structures & Algorithms', 'OOP', 'Debugging & Optimization', 'Unit Testing'],
  },
  {
    label: 'Platforms',
    skills: ['Linux (Ubuntu)', 'VS Code', 'AWS (In Progress)', 'GitHub Actions'],
  },
  {
    label: 'Concepts',
    skills: ['Database Systems', 'Computer Architecture', 'Operating Systems', 'Agile'],
  },
];

export function TechStack() {
  return (
    <section id="skills" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-sm font-semibold uppercase tracking-widest mb-3" style={{ color: '#B451FB', fontFamily: 'Inter, sans-serif' }}>
            Skills
          </p>
          <h2 className="text-4xl md:text-5xl font-bold" style={{ color: 'var(--pg-text)', fontFamily: 'Inter, sans-serif' }}>
            Tech Stack
          </h2>
          <p className="mt-4 text-base" style={{ color: 'var(--pg-text-muted)', fontFamily: 'Inter, sans-serif' }}>
            Technologies and tools I use to build intelligent systems
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((cat, catIdx) => (
            <motion.div
              key={cat.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: catIdx * 0.1 }}
              viewport={{ once: true }}
              className="rounded-xl p-6"
              style={{
                background: 'var(--pg-card-bg)',
                border: '1px solid var(--pg-card-border)',
                backdropFilter: 'blur(12px)',
                transition: 'border-color 0.25s',
              }}
              onMouseEnter={e => {
                (e.currentTarget as HTMLDivElement).style.borderColor = 'var(--pg-card-border-hover)';
              }}
              onMouseLeave={e => {
                (e.currentTarget as HTMLDivElement).style.borderColor = 'var(--pg-card-border)';
              }}
            >
              <h3
                className="text-sm font-semibold uppercase tracking-widest mb-4"
                style={{ color: '#B451FB', fontFamily: 'Inter, sans-serif' }}
              >
                {cat.label}
              </h3>
              <div className="flex flex-wrap gap-2">
                {cat.skills.map((skill, skillIdx) => (
                  <motion.span
                    key={skill}
                    initial={{ opacity: 0, scale: 0.85 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.35, delay: catIdx * 0.1 + skillIdx * 0.05 }}
                    viewport={{ once: true }}
                    whileHover={{ scale: 1.07 }}
                    className="inline-flex items-center px-3 py-1.5 rounded-full text-sm font-medium cursor-default"
                    style={{
                      background: 'var(--pg-badge-bg)',
                      color: 'var(--pg-badge-text)',
                      border: '1px solid var(--pg-badge-border)',
                      fontFamily: 'Inter, sans-serif',
                      transition: 'background 0.2s',
                    }}
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
