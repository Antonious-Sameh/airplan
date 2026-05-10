import React from 'react';
import { motion } from 'framer-motion';
import { MapPin } from 'lucide-react';
import { cn } from '@/lib/utils.js';

const DestinationCard = ({ destination, index, reverse }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className={cn(
        "flex flex-col gap-6 sm:gap-8 lg:gap-12 items-center",
        reverse ? "lg:flex-row-reverse" : "lg:flex-row"
      )}
    >
      <div className="w-full lg:w-1/2 aspect-[4/3] sm:aspect-[16/9] lg:aspect-[4/3] rounded-2xl sm:rounded-3xl overflow-hidden relative shadow-xl shadow-primary/10">
        <img 
          src={destination.image} 
          alt={`Travel to ${destination.name}`} 
          className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />
      </div>
      
      <div className="w-full lg:w-1/2 flex flex-col justify-center px-2 sm:px-6 lg:px-0">
        <div className="inline-flex items-center space-x-2 bg-primary/10 text-primary px-3 py-1 sm:px-4 sm:py-1.5 rounded-full w-fit mb-4 sm:mb-6">
          <MapPin className="w-4 h-4 sm:w-5 sm:w-5" />
          <span className="text-xs sm:text-sm font-bold uppercase tracking-wider">{destination.country}</span>
        </div>
        
        <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground mb-3 sm:mb-4 tracking-tight">
          {destination.name}
        </h3>
        
        <p className="text-base sm:text-lg text-muted-foreground leading-relaxed mb-6 sm:mb-8">
          {destination.description}
        </p>
        
        <div className="grid grid-cols-2 gap-3 sm:gap-6 border-t border-border pt-6 sm:pt-8">
          <div>
            <p className="text-xs sm:text-sm text-muted-foreground mb-1">Flights starting from</p>
            <p className="text-xl sm:text-2xl font-bold text-primary">${destination.startingPrice}</p>
          </div>
          <div>
            <p className="text-xs sm:text-sm text-muted-foreground mb-1">Popular for</p>
            <p className="text-sm sm:text-base font-medium text-foreground">{destination.popularFor}</p>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default DestinationCard;