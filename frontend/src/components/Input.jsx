import React from 'react';
import { cn } from '@/lib/utils.js';

const Input = React.forwardRef(({ 
  className, 
  label, 
  error, 
  id,
  type = 'text',
  ...props 
}, ref) => {
  const inputId = id || props.name;

  return (
    <div className="w-full space-y-1.5 sm:space-y-2">
      {label && (
        <label 
          htmlFor={inputId} 
          className="block text-sm sm:text-base font-medium text-foreground"
        >
          {label}
        </label>
      )}
      <input
        ref={ref}
        id={inputId}
        type={type}
        className={cn(
          "w-full rounded-xl border border-input bg-background px-3 sm:px-4 py-2.5 sm:py-3 text-sm sm:text-base text-foreground placeholder:text-muted-foreground input-focus transition-colors",
          error && "border-destructive focus-visible:ring-destructive",
          className
        )}
        {...props}
      />
      {error && (
        <p className="text-xs sm:text-sm text-destructive mt-1 font-medium">{error}</p>
      )}
    </div>
  );
});

Input.displayName = 'Input';

export default Input;