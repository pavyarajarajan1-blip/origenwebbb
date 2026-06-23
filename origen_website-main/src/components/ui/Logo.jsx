import React from 'react';

/**
 * Premium ORIGEN Logo component using typography and CSS
 * for perfect transparency and responsiveness.
 */
export const Logo = ({ className = "", size = "normal" }) => {
  const sizeClasses = {
    small: "text-xl",
    header: "text-2xl md:text-3xl",
    hero: "text-6xl md:text-7xl lg:text-8xl",
  };

  return (
    <div className={`inline-flex items-center select-none ${className}`}>
      <span 
        className={`font-heading font-bold tracking-tighter text-origen-fg ${sizeClasses[size] || sizeClasses.normal}`}
        style={{
          letterSpacing: '-0.02em',
          display: 'inline-block'
        }}
      >
        <span className="inline-flex items-center">
          <span className="relative inline-block mr-[0.05em]">
            O
          </span>
          <span>RIGEN</span>
        </span>
      </span>
    </div>
  );
};
