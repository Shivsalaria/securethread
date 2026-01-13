import React from 'react';

const AtlasHome: React.FC = () => {
  return (
    <div className=" p-2 md:p-2 lg:p-2 text-slate-100 font-sans">
      <div className="overflow-x-hidden">
        <div className="mb-6">
          <h1 className="text-4xl font-bold text-white mb-2">Welcome to MITRE ATLAS</h1>
          <p className="text-slate-400 text-lg">
            Adversarial Threat Landscape for AI Systems
          </p>
        </div>
        
        <div className="bg-slate-800/50 rounded-lg p-6 border border-slate-700/50">
          <h2 className="text-2xl font-semibold text-white mb-4">About MITRE ATLAS</h2>
          <p className="text-slate-300 mb-4">
            MITRE ATLAS (Adversarial Threat Landscape for AI Systems) is a knowledge base of adversary tactics and techniques 
            based on real-world observations of attacks on AI systems.
          </p>
          <p className="text-slate-300">
            Use the sidebar to navigate through different tactics and techniques to explore the ATLAS framework.
          </p>
        </div>
      </div>
    </div>
  );
};

export default AtlasHome;

