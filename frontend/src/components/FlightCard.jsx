import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Plane, Clock, Calendar } from 'lucide-react';
import Card from './Card.jsx';
import Button from './Button.jsx';

const FlightCard = ({ flight, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="h-full"
    >
      <Card variant="elevated" className="h-full flex flex-col p-0 overflow-hidden hover:-translate-y-1 group">
        <div className="p-5 sm:p-6 lg:p-8 flex flex-col flex-grow">
          <div className="flex justify-between items-center mb-6 sm:mb-8">
            <span className="text-xs sm:text-sm font-bold text-muted-foreground uppercase tracking-wider">{flight.airline}</span>
            <div className="bg-secondary/10 text-secondary px-3 sm:px-4 py-1 sm:py-1.5 rounded-full text-xs sm:text-sm font-bold">
              ${flight.price}
            </div>
          </div>
          
          <div className="flex items-center justify-between mb-6 sm:mb-8 relative">
            <div className="text-center z-10 bg-card pr-2 sm:pr-4">
              <p className="text-2xl sm:text-3xl font-bold text-foreground">{flight.from.substring(0,3).toUpperCase()}</p>
              <p className="text-xs sm:text-sm text-muted-foreground mt-1">{flight.from}</p>
            </div>
            
            <div className="flex-grow flex items-center justify-center relative px-2 sm:px-4">
              <div className="w-full border-t-2 border-dashed border-border absolute top-1/2 -translate-y-1/2"></div>
              <Plane className="w-5 h-5 sm:w-6 sm:h-6 text-primary relative z-10 bg-card px-1" />
            </div>
            
            <div className="text-center z-10 bg-card pl-2 sm:pl-4">
              <p className="text-2xl sm:text-3xl font-bold text-foreground">{flight.to.substring(0,3).toUpperCase()}</p>
              <p className="text-xs sm:text-sm text-muted-foreground mt-1">{flight.to}</p>
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-3 sm:gap-4 mb-6 sm:mb-8 bg-muted/50 p-3 sm:p-4 rounded-xl mt-auto">
            <div className="flex items-center space-x-2 sm:space-x-3 text-muted-foreground">
              <Calendar className="w-4 h-4 sm:w-5 sm:h-5 text-primary" />
              <span className="text-sm font-medium text-foreground">{new Date(flight.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</span>
            </div>
            <div className="flex items-center space-x-2 sm:space-x-3 text-muted-foreground">
              <Clock className="w-4 h-4 sm:w-5 sm:h-5 text-primary" />
              <span className="text-sm font-medium text-foreground">{flight.time}</span>
            </div>
          </div>
          
          <Link to={`/booking/${flight.id}`} className="block mt-auto w-full">
            <Button variant="outline" className="w-full group-hover:bg-primary group-hover:text-primary-foreground group-hover:border-primary transition-all">
              Select Flight
            </Button>
          </Link>
        </div>
      </Card>
    </motion.div>
  );
};

export default FlightCard;