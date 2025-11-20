import React from 'react';

interface OverallStats {
  total: number;
  completed: number;
  progress: number;
}

interface MitreOverallProgressProps {
  overallStats: OverallStats;
}

const MitreOverallProgress: React.FC<MitreOverallProgressProps> = ({
  overallStats,
}) => (
  <div className="bg-gray-800 rounded-lg p-6 mb-8 border border-gray-700">
    <h2 className="text-xl font-semibold mb-4">Overall Campaign Progress</h2>
    <div className="flex items-center gap-4">
      <div className="flex-1">
        <div className="h-4 bg-gray-700 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-blue-500 to-purple-500 transition-all duration-500"
            style={{ width: `${overallStats.progress}%` }}
          />
        </div>
      </div>
      <div className="text-2xl font-bold text-blue-400">{overallStats.progress}%</div>
    </div>
    <div className="mt-2 text-sm text-gray-400">
      <span>{overallStats.completed}</span> of <span>{overallStats.total}</span> techniques completed
    </div>
  </div>
);

export default MitreOverallProgress;

