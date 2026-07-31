import { motion } from 'framer-motion';

export default function SectionTitle({
  subtitle, title, description, align = 'center', className,
}) {
  const alignClasses = {
    center: 'text-center',
    left: 'text-left',
  };

  return (
    <div className={cn('mb-16 max-w-3xl', alignClasses[align], className)}>
      {subtitle && (
        <motion.p
          className="text-brand-mint font-bold uppercase tracking-widest mb-2 text-sm"
          initial={{ opacity: 0, y: -10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
        >
          {subtitle}
        </motion.p>
      )}
      {title && (
        <motion.h2
          className="text-3xl md:text-4xl font-extrabold text-brand-blue-dark leading-tight"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          {title}
        </motion.h2>
      )}
      {description && (
        <motion.p
          className="text-gray-600 mt-4 text-lg"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          {description}
        </motion.p>
      )}
    </div>
  );
}

function cn(...classes) {
  return classes.filter(Boolean).join(' ');
}
