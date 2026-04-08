import { motion } from 'framer-motion';

export default function GlowCard({ children, className = '', delay = 0, id }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6, delay, ease: [0.4, 0, 0.2, 1] }}
      id={id}
      className={`glass-card p-6 ${className}`}
    >
      {children}
    </motion.div>
  );
}
