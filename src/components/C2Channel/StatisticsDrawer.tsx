import React from 'react';
import {
  Drawer,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
} from '@/components/ui/drawer';
import { C2Statistics, C2Framework } from '@/redux/types/C2Framework';
import { Network, Monitor, Server, BarChart3 } from 'lucide-react';
import { FontAwesomeIcon } from './FontAwesomeIcon';

interface StatisticsDrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  statistics: C2Statistics | null;
  frameworks: C2Framework[];
}

const getOSIcon = (os: string) => {
  const icons: Record<string, string> = {
    Windows: '🪟',
    Linux: '🐧',
    macOS: '🍎',
  };
  return icons[os] || '💻';
};

export const StatisticsDrawer: React.FC<StatisticsDrawerProps> = ({
  open,
  onOpenChange,
  statistics,
  frameworks,
}) => {
  if (!statistics) return null;

  const avgDepth = statistics.totalNodes > 0
    ? (statistics.totalNodes / Math.max(statistics.origins, 1)).toFixed(1)
    : '0';

  const osColors: Record<string, string> = {
    Windows: '#0078d4',
    Linux: '#fcc624',
    macOS: '#000000',
    Other: '#64748b',
  };

  return (
    <Drawer open={open} onOpenChange={onOpenChange} modal={false}>
      <DrawerContent 
        overlay={false}
        defaultSize={25}
        minSize={25}
        maxSize={50}
        className="p-0"
        closeOnInteractOutside={false}
      >
        <div className="h-full w-full flex flex-col bg-[#0f172a] border-l border-cyan-500/30 text-slate-100">
          <DrawerHeader className="border-b border-cyan-500/20 pb-4 px-6 pt-4 flex-shrink-0">
            <DrawerTitle className="text-cyan-400 flex items-center gap-2 text-lg font-semibold">
              <BarChart3 className="h-5 w-5 flex-shrink-0" />
              <span className="truncate">Infrastructure Statistics</span>
            </DrawerTitle>
          </DrawerHeader>
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
          <div className="bg-cyan-500/5 border border-cyan-500/20 rounded-xl p-4">
            <h3 className="text-sm text-cyan-400 uppercase tracking-wider mb-3 flex items-center gap-2">
              <Network className="h-4 w-4" />
              Overview
            </h3>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <div className="text-xs text-slate-500 mb-1">Total Nodes</div>
                <div className="text-2xl font-bold text-cyan-400">{statistics.totalNodes}</div>
              </div>
              <div>
                <div className="text-xs text-slate-500 mb-1">Origins</div>
                <div className="text-2xl font-bold text-cyan-400">{statistics.origins}</div>
              </div>
              <div>
                <div className="text-xs text-slate-500 mb-1">Max Depth</div>
                <div className="text-2xl font-bold text-cyan-400">{statistics.maxDepth}</div>
              </div>
              <div>
                <div className="text-xs text-slate-500 mb-1">Avg Depth</div>
                <div className="text-2xl font-bold text-cyan-400">{avgDepth}</div>
              </div>
            </div>
          </div>

          <div className="bg-cyan-500/5 border border-cyan-500/20 rounded-xl p-4">
            <h3 className="text-sm text-cyan-400 uppercase tracking-wider mb-3 flex items-center gap-2">
              <Monitor className="h-4 w-4" />
              Operating Systems
            </h3>
            {Object.keys(statistics.byOS).length === 0 ? (
              <p className="text-xs text-slate-500 text-center py-4">No data</p>
            ) : (
              <div className="space-y-3">
                {Object.entries(statistics.byOS).map(([os, count]) => {
                  const percentage = ((count / statistics.totalNodes) * 100).toFixed(1);
                  const color = osColors[os] || '#64748b';
                  return (
                    <div key={os}>
                      <div className="flex justify-between mb-1">
                        <span className="text-sm text-slate-200">
                          {getOSIcon(os)} {os}
                        </span>
                        <span className="text-sm text-cyan-400 font-semibold">
                          {count} ({percentage}%)
                        </span>
                      </div>
                      <div className="h-1.5 bg-cyan-500/10 rounded-full overflow-hidden">
                        <div
                          className="h-full rounded-full transition-all"
                          style={{ width: `${percentage}%`, backgroundColor: color }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          <div className="bg-cyan-500/5 border border-cyan-500/20 rounded-xl p-4">
            <h3 className="text-sm text-cyan-400 uppercase tracking-wider mb-3 flex items-center gap-2">
              <Server className="h-4 w-4" />
              By Framework
            </h3>
            {Object.keys(statistics.byFramework).length === 0 ? (
              <p className="text-xs text-slate-500 text-center py-4">No data</p>
            ) : (
              <div className="space-y-3">
                {Object.entries(statistics.byFramework).map(([frameworkId, count]) => {
                  const fw = frameworks.find((f) => f._id === frameworkId);
                  const fwName = fw ? fw.name : 'Unknown';
                  const fwIcon = fw ? fw.icon : '';
                  const percentage = ((count / statistics.totalNodes) * 100).toFixed(1);
                  return (
                    <div key={frameworkId}>
                      <div className="flex justify-between mb-1">
                        <span className="text-sm text-slate-200 flex items-center gap-2">
                          <FontAwesomeIcon icon={fwIcon} className="text-cyan-400" />
                          {fwName}
                        </span>
                        <span className="text-sm text-cyan-400 font-semibold">
                          {count} ({percentage}%)
                        </span>
                      </div>
                      <div className="h-1.5 bg-cyan-500/10 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full transition-all"
                          style={{ width: `${percentage}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
          </div>
        </div>
      </DrawerContent>
    </Drawer>
  );
};

