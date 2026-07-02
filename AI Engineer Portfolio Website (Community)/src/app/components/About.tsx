import React from 'react';
import { motion } from 'motion/react';
import { MapPin, GraduationCap, Sparkles } from 'lucide-react';

const profileImage = 'https://avatars.githubusercontent.com/u/146606664?v=4';

export function About() {
  return (
    <section id="about" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-sm font-semibold uppercase tracking-widest mb-3" style={{ color: '#B451FB', fontFamily: 'Inter, sans-serif' }}>
            About
          </p>
          <h2 className="text-4xl md:text-5xl font-bold" style={{ color: 'var(--pg-text)', fontFamily: 'Inter, sans-serif' }}>
            A little about me
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Profile image */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="flex justify-center"
          >
            <div className="relative">
              <div
                className="w-72 h-72 md:w-80 md:h-80 rounded-full overflow-hidden"
                style={{
                  border: '3px solid #B451FB',
                  boxShadow: '0 0 40px var(--pg-glow), 0 0 80px rgba(180,81,251,0.08)',
                }}
              >
                <img src={profileImage} alt="Awsaf Kabir" className="w-full h-full object-cover" />
              </div>
              <div
                className="absolute inset-0 rounded-full pointer-events-none"
                style={{
                  background: 'radial-gradient(circle at center, var(--pg-glow) 0%, transparent 65%)',
                  margin: '-20px',
                  width: 'calc(100% + 40px)',
                  height: 'calc(100% + 40px)',
                }}
              />
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
                className="absolute rounded-full pointer-events-none"
                style={{
                  border: '1px dashed rgba(180,81,251,0.18)',
                  inset: '-16px',
                  width: 'calc(100% + 32px)',
                  height: 'calc(100% + 32px)',
                }}
              />
            </div>
          </motion.div>

          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <h3 className="text-2xl font-bold leading-snug" style={{ color: 'var(--pg-text)', fontFamily: 'Inter, sans-serif' }}>
              Building intelligent systems with purpose
            </h3>

            <p className="leading-relaxed" style={{ color: 'var(--pg-text-secondary)', fontFamily: 'Inter, sans-serif' }}>
              {"I'm a U.S. Permanent Resident Computer Science student at UT Dallas with a proven track record of taking initiative and driving results in high-visibility, fast-paced environments. My journey combines hands-on technical experience in AI/ML with strong leadership skills honed through supervising large teams."}
            </p>

            <p className="leading-relaxed" style={{ color: 'var(--pg-text-secondary)', fontFamily: 'Inter, sans-serif' }}>
              With coursework spanning Artificial Intelligence, Machine Learning, and Database Systems, I build projects that bridge theory and practice — from AI query assistants using Hugging Face to high-performance C++ telemetry handlers.
            </p>

            <div className="flex flex-col gap-3">
              {[
                { icon: MapPin, text: 'Dallas, Texas' },
                { icon: GraduationCap, text: 'BS Computer Science, UT Dallas' },
                { icon: Sparkles, text: 'AI/ML • Systems Programming • Data Engineering' },
              ].map(({ icon: Icon, text }) => (
                <div key={text} className="flex items-center gap-3">
                  <Icon size={16} style={{ color: '#B451FB', flexShrink: 0 }} />
                  <span className="text-sm" style={{ color: 'var(--pg-text-muted)', fontFamily: 'Inter, sans-serif' }}>{text}</span>
                </div>
              ))}
            </div>

            <div
              className="p-4 rounded-xl"
              style={{
                background: 'var(--pg-quote-bg)',
                border: '1px solid var(--pg-card-border)',
              }}
            >
              <p className="text-sm italic" style={{ color: 'var(--pg-quote-text)', fontFamily: 'Inter, sans-serif' }}>
                "Leveraging analytical thinking and leadership to drive productivity and create impactful AI solutions."
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
