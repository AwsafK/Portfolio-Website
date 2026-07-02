import React from 'react';
import { motion } from 'motion/react';
import { Briefcase, GraduationCap, Users, BookOpen } from 'lucide-react';

const timeline = [
  {
    year: '2025',
    title: 'Team Leader',
    company: 'University of Texas at Dallas',
    period: 'Oct 2024 – Aug 2025',
    description: 'Supervised and coordinated teams of 30+ Orientation Leaders in time-sensitive, high-visibility environments. Identified and resolved operational issues quickly while prioritizing accuracy and accountability.',
    icon: Briefcase,
    skills: ['Leadership', 'Team Management', 'Problem Solving', 'Training'],
  },
  {
    year: '2024',
    title: 'Orientation Leader',
    company: 'University of Texas at Dallas',
    period: 'Mar 2024 – Jul 2024',
    description: 'Guided 4,000+ freshmen through orientation, translating complex procedures into clear, actionable instructions. Partnered with departments to ensure seamless transitions.',
    icon: Users,
    skills: ['Communication', 'Mentorship', 'Organization', 'Collaboration'],
  },
  {
    year: '2023',
    title: 'BS Computer Science',
    company: 'University of Texas at Dallas',
    period: '2023 – Expected May 2027',
    description: 'Pursuing a Bachelor of Science in Computer Science. Relevant coursework: Artificial Intelligence, Machine Learning, Database Systems, Data Structures & Algorithms, Computer Architecture.',
    icon: GraduationCap,
    skills: ['AI/ML', 'Algorithms', 'Database Systems', 'Computer Architecture'],
    isEducation: true,
  },
  {
    year: '2021',
    title: 'Mathematics Teacher',
    company: 'Home Tutoring, Dhaka',
    period: 'Jun 2021 – Dec 2022',
    description: 'Provided tutoring for Grade 10 Mathematics, developing effective communication strategies for explaining complex concepts and reinforcing analytical thinking.',
    icon: BookOpen,
    skills: ['Teaching', 'Problem Solving', 'Communication', 'Analytical Skills'],
  },
];

export function Experience() {
  return (
    <section id="experience" className="py-24 px-6">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-sm font-semibold uppercase tracking-widest mb-3" style={{ color: '#B451FB', fontFamily: 'Inter, sans-serif' }}>
            Timeline
          </p>
          <h2 className="text-4xl md:text-5xl font-bold" style={{ color: 'var(--pg-text)', fontFamily: 'Inter, sans-serif' }}>
            Experience & Education
          </h2>
          <p className="mt-4 text-base" style={{ color: 'var(--pg-text-muted)', fontFamily: 'Inter, sans-serif' }}>
            My journey in leadership, engineering, and academics
          </p>
        </motion.div>

        <div className="relative">
          {/* Vertical line */}
          <div
            className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px -translate-x-px"
            style={{ background: 'linear-gradient(to bottom, var(--pg-timeline-line), #B451FB, var(--pg-timeline-line))' }}
          />

          <div className="space-y-12">
            {timeline.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                viewport={{ once: true }}
                className={`relative flex flex-col md:flex-row gap-8 ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}
              >
                {/* Center node (desktop) */}
                <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 items-center justify-center z-10">
                  <motion.div
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    transition={{ delay: index * 0.15 + 0.3, duration: 0.4 }}
                    viewport={{ once: true }}
                    className="w-10 h-10 rounded-full flex items-center justify-center text-xs font-bold"
                    style={{
                      background: '#B451FB',
                      color: '#FFFFFF',
                      boxShadow: '0 0 16px var(--pg-node-glow)',
                      fontFamily: 'Inter, sans-serif',
                    }}
                  >
                    {item.year.slice(2)}
                  </motion.div>
                </div>

                {/* Mobile node */}
                <div className="md:hidden absolute left-6 -translate-x-1/2 z-10">
                  <motion.div
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    transition={{ delay: index * 0.15 + 0.3, duration: 0.4 }}
                    viewport={{ once: true }}
                    className="w-3 h-3 rounded-full"
                    style={{ background: '#B451FB', boxShadow: '0 0 8px rgba(180,81,251,0.6)' }}
                  />
                </div>

                <div className="hidden md:block md:w-1/2" />

                {/* Card */}
                <div className="md:w-1/2 pl-12 md:pl-0 md:px-8">
                  <motion.div
                    whileHover={{ y: -4, scale: 1.015 }}
                    transition={{ duration: 0.25 }}
                    className="rounded-xl p-6"
                    style={{
                      background: 'var(--pg-card-bg)',
                      border: '1px solid var(--pg-card-border)',
                      backdropFilter: 'blur(12px)',
                      transition: 'border-color 0.25s, box-shadow 0.25s',
                    }}
                    onMouseEnter={e => {
                      (e.currentTarget as HTMLDivElement).style.borderColor = 'var(--pg-card-border-hover)';
                      (e.currentTarget as HTMLDivElement).style.boxShadow = '0 8px 32px rgba(180,81,251,0.10)';
                    }}
                    onMouseLeave={e => {
                      (e.currentTarget as HTMLDivElement).style.borderColor = 'var(--pg-card-border)';
                      (e.currentTarget as HTMLDivElement).style.boxShadow = 'none';
                    }}
                  >
                    <div className="flex items-start gap-3 mb-3">
                      <div className="p-2 rounded-lg flex-shrink-0" style={{ background: 'var(--pg-icon-bg)' }}>
                        <item.icon size={18} style={{ color: '#B451FB' }} />
                      </div>
                      <div>
                        <div className="flex items-center gap-2 flex-wrap">
                          <h3 className="text-base font-semibold" style={{ color: 'var(--pg-text)', fontFamily: 'Inter, sans-serif' }}>
                            {item.title}
                          </h3>
                          {item.isEducation && (
                            <span
                              className="text-xs px-2 py-0.5 rounded-full font-medium"
                              style={{ background: 'var(--pg-badge-bg)', color: 'var(--pg-badge-text)', border: '1px solid var(--pg-badge-border)', fontFamily: 'Inter, sans-serif' }}
                            >
                              Education
                            </span>
                          )}
                        </div>
                        <p className="text-sm font-medium" style={{ color: '#B451FB', fontFamily: 'Inter, sans-serif' }}>
                          {item.company}
                        </p>
                      </div>
                    </div>

                    <p className="text-xs font-medium mb-3" style={{ color: 'var(--pg-accent-text)', fontFamily: 'JetBrains Mono, monospace' }}>
                      {item.period}
                    </p>
                    <p className="text-sm leading-relaxed mb-4" style={{ color: 'var(--pg-text-muted)', fontFamily: 'Inter, sans-serif' }}>
                      {item.description}
                    </p>

                    <div className="flex flex-wrap gap-2">
                      {item.skills.map(skill => (
                        <span
                          key={skill}
                          className="text-xs px-2.5 py-1 rounded-full font-medium"
                          style={{
                            background: 'var(--pg-badge-bg)',
                            color: 'var(--pg-badge-text)',
                            border: '1px solid var(--pg-badge-border)',
                            fontFamily: 'Inter, sans-serif',
                          }}
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
