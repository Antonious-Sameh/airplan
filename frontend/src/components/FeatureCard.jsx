import React from 'react';
import { motion } from 'framer-motion';

const FeatureCard = ({ number, title, description, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="flex flex-col sm:flex-row items-start space-y-4 sm:space-y-0 sm:space-x-6 lg:space-x-8 group"
    >
      <div className="text-5xl sm:text-6xl lg:text-7xl font-bold text-primary/10 transition-colors duration-300 group-hover:text-secondary/30 shrink-0">
        {number}
      </div>
      <div>
        <h4 className="text-xl sm:text-2xl font-bold text-foreground mb-2 sm:mb-3">{title}</h4>
        <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
          {description}
        </p>
      </div>
    </motion.div>
  );
};

export default FeatureCard;