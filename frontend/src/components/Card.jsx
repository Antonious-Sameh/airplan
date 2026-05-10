import React from 'react';
import { cn } from '@/lib/utils.js';

const Card = React.forwardRef(({ className, variant = 'elevated', children, ...props }, ref) => {
  return (
    <div
      ref={ref}
      className={cn(
        variant === 'elevated' && 'card-elevated',
        variant === 'subtle' && 'card-subtle',
        variant === 'outline' && 'bg-transparent border border-border rounded-xl p-5 sm:p-6 lg:p-8',
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
});

Card.displayName = 'Card';

export default Card;