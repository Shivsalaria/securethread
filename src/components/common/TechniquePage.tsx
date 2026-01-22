import React from 'react';
import Dashboard from '../dashboard/home/Dashboard';

interface TechniquePageProps {
  categoryId?: string;
  techniqueName?: string;
  subtechniqueName?: string;
}

/**
 * Generic component for rendering technique pages.
 * This component can be used for all standard MITRE ATT&CK techniques
 * that don't require custom implementations.
 */
const TechniquePage: React.FC<TechniquePageProps> = () => {
  return (
    <div className="w-full">
      <Dashboard />
    </div>
  );
};

export default TechniquePage;

