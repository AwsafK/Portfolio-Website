import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Mail, Github, Linkedin, Send, MessageSquare } from 'lucide-react';

export function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 4000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const socials = [
    { icon: Mail, label: 'Email', value: 'awsafakabir13@gmail.com', href: 'mailto:awsafakabir13@gmail.com' },
    { icon: Linkedin, label: 'LinkedIn', value: 'linkedin.com/in/awsaf-kabir', href: 'https://www.linkedin.com/in/awsaf-kabir-99981b289/' },
    { icon: Github, label: 'GitHub', value: 'github.com/AwsafK', href: 'https://github.com/AwsafK' },
  ];

  const baseInputStyle: React.CSSProperties = {
    width: '100%',
    padding: '12px 14px',
    borderRadius: '10px',
    background: 'var(--pg-input-bg)',
    border: '1px solid var(--pg-input-border)',
    color: 'var(--pg-text)',
    fontSize: '14px',
    fontFamily: 'Inter, sans-serif',
    outline: 'none',
    transition: 'border-color 0.2s',
  };

  return (
    <section id="contact" className="py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-sm font-semibold uppercase tracking-widest mb-3" style={{ color: '#B451FB', fontFamily: 'Inter, sans-serif' }}>
            Contact
          </p>
          <h2 className="text-4xl md:text-5xl font-bold" style={{ color: 'var(--pg-text)', fontFamily: 'Inter, sans-serif' }}>
            {"Let's Connect"}
          </h2>
          <p className="mt-4 text-base max-w-md mx-auto" style={{ color: 'var(--pg-text-muted)', fontFamily: 'Inter, sans-serif' }}>
            Interested in collaborating on AI/ML projects or discussing software engineering? Reach out.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-10 items-start">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="rounded-xl p-8"
            style={{
              background: 'var(--pg-card-bg)',
              border: '1px solid var(--pg-card-border)',
              backdropFilter: 'blur(12px)',
            }}
          >
            <div className="flex items-center gap-2 mb-6">
              <MessageSquare size={18} style={{ color: '#B451FB' }} />
              <h3 className="text-base font-semibold" style={{ color: 'var(--pg-text)', fontFamily: 'Inter, sans-serif' }}>
                Send a Message
              </h3>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                value={formData.name}
                onChange={handleChange}
                required
                style={baseInputStyle}
                onFocus={e => (e.currentTarget.style.borderColor = '#B451FB')}
                onBlur={e => (e.currentTarget.style.borderColor = 'var(--pg-input-border)')}
              />
              <input
                type="email"
                name="email"
                placeholder="Your Email"
                value={formData.email}
                onChange={handleChange}
                required
                style={baseInputStyle}
                onFocus={e => (e.currentTarget.style.borderColor = '#B451FB')}
                onBlur={e => (e.currentTarget.style.borderColor = 'var(--pg-input-border)')}
              />
              <textarea
                name="message"
                placeholder="Your Message"
                value={formData.message}
                onChange={handleChange}
                rows={5}
                required
                style={{ ...baseInputStyle, resize: 'none' }}
                onFocus={e => (e.currentTarget.style.borderColor = '#B451FB')}
                onBlur={e => (e.currentTarget.style.borderColor = 'var(--pg-input-border)')}
              />
              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-semibold text-white transition-all duration-200"
                style={{ background: sent ? '#751EAB' : '#B451FB', fontFamily: 'Inter, sans-serif' }}
                onMouseEnter={e => { if (!sent) (e.currentTarget as HTMLButtonElement).style.background = '#A02EEF'; }}
                onMouseLeave={e => { if (!sent) (e.currentTarget as HTMLButtonElement).style.background = '#B451FB'; }}
              >
                <Send size={15} />
                {sent ? 'Message Sent!' : 'Send Message'}
              </button>
            </form>
          </motion.div>

          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            viewport={{ once: true }}
            className="space-y-4"
          >
            <h3 className="text-base font-semibold mb-6" style={{ color: 'var(--pg-text)', fontFamily: 'Inter, sans-serif' }}>
              Find me on
            </h3>
            {socials.map((social, index) => (
              <motion.a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                whileHover={{ x: 6 }}
                viewport={{ once: true }}
                className="flex items-center gap-4 p-4 rounded-xl transition-all duration-200"
                style={{
                  background: 'var(--pg-card-bg)',
                  border: '1px solid var(--pg-card-border)',
                  backdropFilter: 'blur(8px)',
                  textDecoration: 'none',
                }}
                onMouseEnter={e => {
                  (e.currentTarget as HTMLAnchorElement).style.borderColor = 'var(--pg-card-border-hover)';
                }}
                onMouseLeave={e => {
                  (e.currentTarget as HTMLAnchorElement).style.borderColor = 'var(--pg-card-border)';
                }}
              >
                <div className="p-2.5 rounded-lg flex-shrink-0" style={{ background: 'var(--pg-icon-bg)' }}>
                  <social.icon size={18} style={{ color: 'var(--pg-icon-color)' }} />
                </div>
                <div>
                  <p className="text-xs font-medium uppercase tracking-wider mb-0.5" style={{ color: 'var(--pg-text-muted)', fontFamily: 'Inter, sans-serif' }}>
                    {social.label}
                  </p>
                  <p className="text-sm font-medium" style={{ color: 'var(--pg-text)', fontFamily: 'Inter, sans-serif' }}>
                    {social.value}
                  </p>
                </div>
              </motion.a>
            ))}
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.7 }}
          viewport={{ once: true }}
          className="text-center mt-16 pt-8"
          style={{ borderTop: '1px solid var(--pg-footer-border)' }}
        >
          <p className="text-sm" style={{ color: 'var(--pg-text-muted)', fontFamily: 'Inter, sans-serif' }}>
            © 2025 Awsaf Kabir. Engineering the future with AI.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
