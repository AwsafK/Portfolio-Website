import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ExternalLink, Github, Music, Bot, Cpu, Database, X, HardHat } from 'lucide-react';

const projects = [
  {
    title: 'Spotify Chart Predictor',
    description: 'Machine learning model using Random Forest to predict songs that will break into the Spotify top 50 based on audio features and historical data.',
    icon: Music,
    tech: ['Python', 'Random Forest', 'Scikit-learn', 'Pandas'],
    github: '#',
    demo: 'under-construction',
  },
  {
    title: 'AI Query Assistant',
    description: 'Integrated pre-trained language models via Hugging Face APIs to generate structured responses with an engineered Node.js backend handling latency and input validation.',
    icon: Bot,
    tech: ['JavaScript', 'Node.js', 'Hugging Face', 'Docker'],
    github: 'https://github.com/AwsafK/Repo-Website',
    demo: 'under-construction',
  },
  {
    title: 'Satellite Telemetry Handler',
    description: 'High-performance C++ backend service to ingest, validate, and transform high-volume telemetry records — 60% reduced memory usage and 50% faster runtime.',
    icon: Cpu,
    tech: ['C++', 'Data Processing', 'Performance Optimization'],
    github: 'https://github.com/AwsafK/satellite-telemetry',
    demo: null,
  },
  {
    title: 'Cashflow CLI Tool',
    description: 'Transaction-processing system built in Java emphasizing data consistency and recoverability for 10+ concurrent machines, with automated receipt generation.',
    icon: Database,
    tech: ['Java', 'Git', 'JUnit', 'Data Consistency'],
    github: 'https://github.com/AwsafK/cmd-transaction-handler',
    demo: null,
  },
];

function UnderConstructionModal({ onClose }: { onClose: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="fixed inset-0 z-50 flex items-center justify-center px-6"
      style={{ background: 'rgba(11,11,18,0.80)', backdropFilter: 'blur(8px)' }}
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ type: 'spring', stiffness: 280, damping: 24 }}
        className="relative rounded-2xl p-10 max-w-sm w-full text-center"
        style={{
          background: 'var(--pg-card-bg)',
          border: '1px solid rgba(180,81,251,0.30)',
          boxShadow: '0 0 60px rgba(180,81,251,0.15)',
          backdropFilter: 'blur(16px)',
        }}
        onClick={e => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 rounded-lg transition-colors duration-200"
          style={{ color: 'var(--pg-text-muted)' }}
          onMouseEnter={e => ((e.currentTarget as HTMLButtonElement).style.color = 'var(--pg-text)')}
          onMouseLeave={e => ((e.currentTarget as HTMLButtonElement).style.color = 'var(--pg-text-muted)')}
          aria-label="Close"
        >
          <X size={18} />
        </button>

        <motion.div
          animate={{ rotate: [-4, 4, -4] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-5"
          style={{ background: 'var(--pg-icon-bg)', border: '1px solid var(--pg-badge-border)' }}
        >
          <HardHat size={28} style={{ color: '#B451FB' }} />
        </motion.div>

        <h3 className="text-xl font-bold mb-2" style={{ color: 'var(--pg-text)', fontFamily: 'Inter, sans-serif' }}>
          Under Construction
        </h3>
        <p className="text-sm leading-relaxed" style={{ color: 'var(--pg-text-muted)', fontFamily: 'Inter, sans-serif' }}>
          This demo is currently being built. Check back soon or explore the GitHub repo in the meantime.
        </p>

        <button
          onClick={onClose}
          className="mt-6 w-full py-2.5 rounded-xl text-sm font-semibold text-white transition-all duration-200"
          style={{ background: '#B451FB', fontFamily: 'Inter, sans-serif' }}
          onMouseEnter={e => ((e.currentTarget as HTMLButtonElement).style.background = '#A02EEF')}
          onMouseLeave={e => ((e.currentTarget as HTMLButtonElement).style.background = '#B451FB')}
        >
          Got it
        </button>
      </motion.div>
    </motion.div>
  );
}

export function Projects() {
  const [showModal, setShowModal] = useState(false);

  return (
    <section id="projects" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-sm font-semibold uppercase tracking-widest mb-3" style={{ color: '#B451FB', fontFamily: 'Inter, sans-serif' }}>
            Work
          </p>
          <h2 className="text-4xl md:text-5xl font-bold" style={{ color: 'var(--pg-text)', fontFamily: 'Inter, sans-serif' }}>
            Featured Projects
          </h2>
          <p className="mt-4 text-base max-w-xl mx-auto" style={{ color: 'var(--pg-text-muted)', fontFamily: 'Inter, sans-serif' }}>
            From machine learning to systems programming — projects that combine AI innovation with engineering precision.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.12 }}
              viewport={{ once: true }}
              whileHover={{ y: -6, scale: 1.03 }}
              className="group flex flex-col rounded-xl overflow-hidden"
              style={{
                background: 'var(--pg-card-bg)',
                border: '1px solid var(--pg-card-border)',
                backdropFilter: 'blur(12px)',
                transition: 'border-color 0.25s, box-shadow 0.25s',
              }}
              onMouseEnter={e => {
                const el = e.currentTarget as HTMLDivElement;
                el.style.borderColor = '#B451FB';
                el.style.boxShadow = '0 8px 40px rgba(180,81,251,0.15)';
              }}
              onMouseLeave={e => {
                const el = e.currentTarget as HTMLDivElement;
                el.style.borderColor = 'var(--pg-card-border)';
                el.style.boxShadow = 'none';
              }}
            >
              <div className="p-6 flex-1 flex flex-col">
                <div
                  className="w-10 h-10 rounded-lg flex items-center justify-center mb-4"
                  style={{ background: 'var(--pg-icon-bg)' }}
                >
                  <project.icon size={20} style={{ color: 'var(--pg-icon-color)' }} />
                </div>

                <h3
                  className="text-lg font-semibold mb-2"
                  style={{ color: 'var(--pg-text)', fontFamily: 'Inter, sans-serif', transition: 'color 0.2s' }}
                >
                  {project.title}
                </h3>
                <p className="text-sm leading-relaxed flex-1 mb-4" style={{ color: 'var(--pg-text-muted)', fontFamily: 'Inter, sans-serif' }}>
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-5">
                  {project.tech.map(t => (
                    <span
                      key={t}
                      className="text-xs px-2.5 py-1 rounded-full font-medium"
                      style={{
                        background: 'var(--pg-badge-bg)',
                        color: 'var(--pg-badge-text)',
                        border: '1px solid var(--pg-badge-border)',
                        fontFamily: 'Inter, sans-serif',
                      }}
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div
                className="px-6 py-4 flex items-center gap-3"
                style={{ borderTop: '1px solid var(--pg-card-border)' }}
              >
                {project.github !== '#' ? (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200"
                    style={{
                      background: 'var(--pg-badge-bg)',
                      color: 'var(--pg-badge-text)',
                      border: '1px solid var(--pg-badge-border)',
                      fontFamily: 'Inter, sans-serif',
                      textDecoration: 'none',
                    }}
                    onMouseEnter={e => ((e.currentTarget as HTMLAnchorElement).style.background = 'rgba(180,81,251,0.20)')}
                    onMouseLeave={e => ((e.currentTarget as HTMLAnchorElement).style.background = 'var(--pg-badge-bg)')}
                    aria-label={`GitHub for ${project.title}`}
                  >
                    <Github size={15} />
                    GitHub
                  </a>
                ) : (
                  <span
                    className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium"
                    style={{
                      background: 'var(--pg-badge-bg)',
                      color: 'var(--pg-text-muted)',
                      border: '1px solid var(--pg-card-border)',
                      fontFamily: 'Inter, sans-serif',
                      opacity: 0.5,
                    }}
                  >
                    <Github size={15} />
                    GitHub
                  </span>
                )}

                {project.demo === 'under-construction' && (
                  <button
                    onClick={() => setShowModal(true)}
                    className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold text-white transition-all duration-200"
                    style={{ background: '#B451FB', fontFamily: 'Inter, sans-serif' }}
                    onMouseEnter={e => ((e.currentTarget as HTMLButtonElement).style.background = '#A02EEF')}
                    onMouseLeave={e => ((e.currentTarget as HTMLButtonElement).style.background = '#B451FB')}
                    aria-label={`Live demo for ${project.title}`}
                  >
                    <ExternalLink size={15} />
                    Live Demo
                  </button>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {showModal && <UnderConstructionModal onClose={() => setShowModal(false)} />}
    </section>
  );
}
