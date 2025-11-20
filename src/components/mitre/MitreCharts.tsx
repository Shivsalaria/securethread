import React from 'react';

interface MitreChartsProps {
  tacticsCanvasRef: React.RefObject<HTMLCanvasElement | null>;
  coverageCanvasRef: React.RefObject<HTMLCanvasElement | null>;
  topTacticsCanvasRef: React.RefObject<HTMLCanvasElement | null>;
}

const MitreCharts: React.FC<MitreChartsProps> = ({
  tacticsCanvasRef,
  coverageCanvasRef,
  topTacticsCanvasRef,
}) => (
  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8 h-[350px]">
    <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
      <h3 className="text-lg font-semibold mb-4 text-blue-400">Tactics Completion</h3>
      <div className="relative h-60">
        <canvas ref={tacticsCanvasRef} />
      </div>
    </div>
    <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
      <h3 className="text-lg font-semibold mb-4 text-blue-400">Coverage Distribution</h3>
      <div className="relative h-60">
        <canvas ref={coverageCanvasRef} />
      </div>
    </div>
    <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
      <h3 className="text-lg font-semibold mb-4 text-blue-400">Top 5 Tactics Progress</h3>
      <div className="relative h-60">
        <canvas ref={topTacticsCanvasRef} />
      </div>
    </div>
  </div>
);

export default MitreCharts;

