import React from 'react';
import { motion } from 'motion/react';
import { ArrowDown, Github, Linkedin, Download, FolderOpen } from 'lucide-react';
import resumePDF from '/Awsaf_Kabir_Resume.pdf';

const profileImage = 'https://avatars.githubusercontent.com/u/146606664?v=4';

export function Hero() {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="min-h-screen flex items-center justify-center px-6 pt-16 relative">
      <div className="max-w-6xl w-full mx-auto grid md:grid-cols-2 gap-12 items-center">

        {/* Left: Text content */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.6 }}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-sm font-medium mb-6"
            style={{
              background: 'var(--pg-badge-bg)',
              border: '1px solid var(--pg-badge-border)',
              color: 'var(--pg-badge-text)',
              fontFamily: 'Inter, sans-serif',
            }}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#B451FB] animate-pulse" />
            Open to opportunities
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.7 }}
            className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight mb-4"
            style={{ color: 'var(--pg-text)', fontFamily: 'Inter, sans-serif' }}
          >
            Awsaf
            <br />
            <span style={{ color: '#B451FB' }}>Kabir</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35, duration: 0.6 }}
            className="text-lg font-medium mb-3"
            style={{ color: 'var(--pg-text-secondary)', fontFamily: 'Inter, sans-serif' }}
          >
            Undergraduate Computer Scientist
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45, duration: 0.6 }}
            className="text-base mb-8 leading-relaxed max-w-md"
            style={{ color: 'var(--pg-text-muted)', fontFamily: 'Inter, sans-serif' }}
          >
            Engineering intelligent systems at the intersection of AI/ML and software development. CS student at UT Dallas, passionate about building impactful solutions.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.55, duration: 0.6 }}
            className="flex flex-wrap gap-3 mb-10"
          >
            <button
              onClick={() => scrollTo('projects')}
              className="flex items-center gap-2 px-6 py-3 rounded-lg font-semibold text-white text-sm transition-all duration-200"
              style={{ background: '#B451FB', fontFamily: 'Inter, sans-serif' }}
              onMouseEnter={e => {
                (e.currentTarget as HTMLButtonElement).style.background = '#A02EEF';
                (e.currentTarget as HTMLButtonElement).style.boxShadow = '0 0 20px rgba(180,81,251,0.35)';
              }}
              onMouseLeave={e => {
                (e.currentTarget as HTMLButtonElement).style.background = '#B451FB';
                (e.currentTarget as HTMLButtonElement).style.boxShadow = 'none';
              }}
            >
              <FolderOpen size={16} />
              View Projects
            </button>

            <a
              href="/Awsaf_Kabir_Resume.pdf"
              download="Awsaf_Kabir_Resume.pdf"
              className="flex items-center gap-2 px-6 py-3 rounded-lg font-semibold text-sm transition-all duration-200"
              style={{
                background: 'transparent',
                border: '1px solid #B451FB',
                color: 'var(--pg-accent-text)',
                fontFamily: 'Inter, sans-serif',
                textDecoration: 'none',
              }}
              onMouseEnter={e => {
                (e.currentTarget as HTMLAnchorElement).style.background = 'var(--pg-badge-bg)';
              }}
              onMouseLeave={e => {
                (e.currentTarget as HTMLAnchorElement).style.background = 'transparent';
              }}
            >
              <Download size={16} />
              Download Resume
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7, duration: 0.6 }}
            className="flex items-center gap-4"
          >
            <a
              href="https://github.com/AwsafK"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg transition-colors duration-200"
              style={{ color: 'var(--pg-text-muted)' }}
              onMouseEnter={e => ((e.currentTarget as HTMLAnchorElement).style.color = '#B451FB')}
              onMouseLeave={e => ((e.currentTarget as HTMLAnchorElement).style.color = 'var(--pg-text-muted)')}
              aria-label="GitHub"
            >
              <Github size={20} />
            </a>
            <a
              href="https://www.linkedin.com/in/awsaf-kabir-99981b289/"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg transition-colors duration-200"
              style={{ color: 'var(--pg-text-muted)' }}
              onMouseEnter={e => ((e.currentTarget as HTMLAnchorElement).style.color = '#B451FB')}
              onMouseLeave={e => ((e.currentTarget as HTMLAnchorElement).style.color = 'var(--pg-text-muted)')}
              aria-label="LinkedIn"
            >
              <Linkedin size={20} />
            </a>
            <a
              href="https://mail.google.com/mail/?view=cm&to=awsafakabir13@gmail.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm transition-colors duration-200"
              style={{ color: 'var(--pg-text-muted)', fontFamily: 'Inter, sans-serif', textDecoration: 'none' }}
              onMouseEnter={e => ((e.currentTarget as HTMLAnchorElement).style.color = 'var(--pg-accent-text)')}
              onMouseLeave={e => ((e.currentTarget as HTMLAnchorElement).style.color = 'var(--pg-text-muted)')}
            >
              awsafakabir13@gmail.com
            </a>
          </motion.div>
        </motion.div>

        {/* Right: Profile image */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3, duration: 0.7 }}
          className="flex items-center justify-center"
        >
          <motion.div whileHover={{ scale: 1.04 }} transition={{ duration: 0.3 }} className="relative">
            <div
              className="w-72 h-72 md:w-80 md:h-80 lg:w-96 lg:h-96 rounded-full overflow-hidden"
              style={{
                border: '3px solid #B451FB',
                boxShadow: '0 0 40px rgba(180,81,251,0.25), 0 0 80px rgba(180,81,251,0.1)',
              }}
            >
              <img src={profileImage} alt="Awsaf Kabir" className="w-full h-full object-cover" />
            </div>
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
              className="absolute inset-0 rounded-full pointer-events-none"
              style={{
                border: '1px dashed rgba(180,81,251,0.2)',
                margin: '-12px',
                width: 'calc(100% + 24px)',
                height: 'calc(100% + 24px)',
              }}
            />
            <div
              className="absolute inset-0 rounded-full pointer-events-none"
              style={{
                background: 'radial-gradient(circle, var(--pg-glow) 0%, transparent 70%)',
                margin: '-24px',
                width: 'calc(100% + 48px)',
                height: 'calc(100% + 48px)',
              }}
            />
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          className="cursor-pointer"
          onClick={() => scrollTo('about')}
          style={{ color: 'var(--pg-text-muted)' }}
        >
          <ArrowDown size={20} />
        </motion.div>
      </motion.div>
    </section>
  );
}
