import React from 'react';
import { cn } from '@/lib/utils.js';

const Button = React.forwardRef(({ 
  className, 
  variant = 'primary', 
  size = 'md', 
  isLoading,
  children, 
  ...props 
}, ref) => {
  const variants = {
    primary: 'bg-primary text-primary-foreground hover:bg-primary/90 hover:shadow-md border border-transparent',
    secondary: 'bg-secondary text-secondary-foreground hover:bg-secondary/90 hover:shadow-md border border-transparent',
    outline: 'bg-transparent text-foreground border border-border hover:bg-muted',
    ghost: 'bg-transparent text-foreground hover:bg-muted border border-transparent',
    subtle: 'bg-muted text-foreground hover:bg-muted/80 border border-transparent',
    destructive: 'bg-destructive text-destructive-foreground hover:bg-destructive/90 border border-transparent'
  };

  const sizes = {
    sm: 'h-9 px-3 sm:px-4 text-xs sm:text-sm',
    md: 'h-10 sm:h-11 px-4 sm:px-6 text-sm sm:text-base',
    lg: 'h-12 sm:h-14 px-6 sm:px-8 text-base sm:text-lg',
    icon: 'h-10 w-10 sm:h-11 sm:w-11 p-2'
  };

  return (
    <button
      ref={ref}
      disabled={isLoading || props.disabled}
      className={cn(
        'inline-flex items-center justify-center rounded-xl font-medium btn-transition focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none whitespace-nowrap',
        variants[variant],
        sizes[size],
        isLoading && 'opacity-70 cursor-wait',
        className
      )}
      {...props}
    >
      {isLoading ? (
        <span className="flex items-center space-x-2">
          <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-current" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
          Loading...
        </span>
      ) : (
        children
      )}
    </button>
  );
});

Button.displayName = 'Button';

export default Button;