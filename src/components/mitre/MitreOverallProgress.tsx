import React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { MoreHorizontal } from "lucide-react";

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
  // Mimicking the "Sales Pipeline Overview" - "Revenue" style card
  // It spans full width or 2 cols usually, but here it's full width of its container
  <Card className="bg-[#1d1d26] border-0 shadow-lg mb-8">
    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
      <div>
        <CardTitle className="text-sm font-medium text-gray-400 mb-1">Overall Campaign Progress</CardTitle>
        <div className="flex items-baseline gap-2">
          <h2 className="text-3xl font-bold text-white">
            {overallStats.completed}
            <span className="text-gray-500 text-lg mx-1">/</span>
            <span className="text-xl text-gray-400">{overallStats.total}</span>
          </h2>
          {/* Percentage Badge */}
          <span className="text-emerald-500 text-[10px] bg-emerald-500/10 px-1.5 py-0.5 rounded font-medium flex items-center">
            +{overallStats.progress}% Completed
          </span>
        </div>
      </div>
      <MoreHorizontal className="h-4 w-4 text-gray-500" />
    </CardHeader>
    <CardContent>
      {/* Progress Bar looking like the "Tasks Overview" gradient bar or "Revenue" chart vibes? 
            Let's do the "Tasks Overview" gradient bar style from Teams.tsx 
        */}
      <div className="h-2 w-full bg-gray-800 rounded-full mb-2 overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-blue-600 to-purple-600 shadow-[0_0_10px_rgba(99,102,241,0.5)] transition-all duration-1000"
          style={{ width: `${overallStats.progress}%` }}
        ></div>
      </div>
      <p className="text-xs text-gray-500 mt-2">
        {overallStats.progress}% of total techniques implemented.
      </p>
    </CardContent>
  </Card>
);

export default MitreOverallProgress;

