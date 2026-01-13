import React from 'react';

interface FontAwesomeIconProps {
  icon: string;
  className?: string;
  fallback?: React.ReactNode;
}

/**
 * Renders a Font Awesome icon from a class string like "fas fa-bug" or "fas fa-terminal"
 * Falls back to emoji if icon string is invalid or not a Font Awesome class
 */
export const FontAwesomeIcon: React.FC<FontAwesomeIconProps> = ({ 
  icon, 
  className = '', 
  fallback = '🛡️' 
}) => {
  if (!icon) {
    return <span className={className}>{fallback}</span>;
  }

  // Check if icon is a Font Awesome class (contains 'fa-' which is the pattern for FA icons)
  // Examples: "fas fa-bug", "fa fa-terminal", "far fa-user", etc.
  if (icon.includes('fa-')) {
    return <i className={`${icon} ${className}`.trim()} />;
  }
  
  // If it's an emoji or other non-FA string, return as is
  return <span className={className}>{icon}</span>;
};

