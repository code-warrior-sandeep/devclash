import { useState } from 'react';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import { HiUser, HiMail, HiChat, HiPaperAirplane, HiLocationMarker, HiPhone } from 'react-icons/hi';
import { submitContact } from '../services/api';
import GlowCard from '../components/GlowCard';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  const validate = () => {
    const errs = {};
    if (!form.name.trim()) errs.name = 'Name is required';
    if (!form.email.trim()) errs.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errs.email = 'Enter a valid email';
    if (!form.message.trim()) errs.message = 'Message is required';
    else if (form.message.trim().length < 10) errs.message = 'Message must be at least 10 characters';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    try {
      const res = await submitContact(form);
      if (res.success) {
        toast.success('Message sent successfully! 🎉');
        setSent(true);
        setForm({ name: '', email: '', message: '' });
      }
    } catch (error) {
      const msg = error.response?.data?.message || 'Failed to send message. Please try again.';
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  const contactInfo = [
    { icon: HiMail, label: 'Email', value: 'devclash@college.edu' },
    { icon: HiPhone, label: 'Phone', value: '+91 XXXXX XXXXX' },
    { icon: HiLocationMarker, label: 'Location', value: 'Department of Computer Application' },
  ];

  return (
    <div className="min-h-screen pt-24 pb-10 px-4" id="contact-page">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-14"
        >
          <h1 className="text-4xl md:text-5xl font-black gradient-text mb-4"
              style={{ fontFamily: 'var(--font-family-heading)' }}>
            Get in Touch
          </h1>
          <p className="text-gray-400 max-w-md mx-auto">
            Have questions about DEVCLASH? We'd love to hear from you.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          {/* Contact Info */}
          <div className="lg:col-span-2 space-y-4">
            {contactInfo.map((info, i) => (
              <GlowCard key={i} delay={i * 0.1} id={`contact-info-${i}`}>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center bg-neon-blue/10 border border-neon-blue/20 shrink-0">
                    <info.icon size={18} className="text-neon-blue" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 uppercase tracking-wider mb-1"
                       style={{ fontFamily: 'var(--font-family-heading)' }}>
                      {info.label}
                    </p>
                    <p className="text-sm text-gray-300">{info.value}</p>
                  </div>
                </div>
              </GlowCard>
            ))}

            {/* Quick Info */}
            <GlowCard delay={0.3} className="mt-4">
              <p className="text-xs text-gray-500 uppercase tracking-wider mb-2"
                 style={{ fontFamily: 'var(--font-family-heading)' }}>
                Response Time
              </p>
              <p className="text-sm text-gray-400">
                We typically respond within 24 hours. For urgent queries, please reach out via phone.
              </p>
            </GlowCard>
          </div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="lg:col-span-3"
          >
            {sent ? (
              <div className="glass-card p-10 text-center" id="contact-success">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', stiffness: 200 }}
                >
                  <div className="w-20 h-20 rounded-full bg-neon-cyan/10 border border-neon-cyan/30 flex items-center justify-center mx-auto mb-6">
                    <HiPaperAirplane size={32} className="text-neon-cyan rotate-45" />
                  </div>
                </motion.div>
                <h3 className="text-2xl font-bold text-white mb-2">Message Sent!</h3>
                <p className="text-gray-400 mb-6">Thank you for reaching out. We'll get back to you shortly.</p>
                <button
                  onClick={() => setSent(false)}
                  className="btn-neon"
                >
                  <span>Send Another Message</span>
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="glass-card p-6 md:p-8" id="contact-form">
                <div className="space-y-5">
                  {/* Name */}
                  <div>
                    <label className="flex items-center gap-2 text-sm font-medium text-gray-300 mb-2">
                      <HiUser className="text-neon-blue" size={16} />
                      Name <span className="text-red-400">*</span>
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Your name"
                      className={`input-neon ${errors.name ? 'border-red-400/50' : ''}`}
                      id="contact-name"
                    />
                    {errors.name && <p className="mt-1 text-xs text-red-400">⚠ {errors.name}</p>}
                  </div>

                  {/* Email */}
                  <div>
                    <label className="flex items-center gap-2 text-sm font-medium text-gray-300 mb-2">
                      <HiMail className="text-neon-blue" size={16} />
                      Email <span className="text-red-400">*</span>
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="your@email.com"
                      className={`input-neon ${errors.email ? 'border-red-400/50' : ''}`}
                      id="contact-email"
                    />
                    {errors.email && <p className="mt-1 text-xs text-red-400">⚠ {errors.email}</p>}
                  </div>

                  {/* Message */}
                  <div>
                    <label className="flex items-center gap-2 text-sm font-medium text-gray-300 mb-2">
                      <HiChat className="text-neon-blue" size={16} />
                      Message <span className="text-red-400">*</span>
                    </label>
                    <textarea
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      placeholder="Type your message here..."
                      rows={5}
                      className={`input-neon resize-none ${errors.message ? 'border-red-400/50' : ''}`}
                      id="contact-message"
                    />
                    {errors.message && <p className="mt-1 text-xs text-red-400">⚠ {errors.message}</p>}
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="btn-neon w-full mt-6 disabled:opacity-50"
                  id="submit-contact"
                >
                  <span className="flex items-center justify-center gap-2">
                    {loading ? 'Sending...' : (
                      <>
                        <HiPaperAirplane className="text-lg" />
                        Send Message
                      </>
                    )}
                  </span>
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
}
