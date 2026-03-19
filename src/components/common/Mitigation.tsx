import { useMemo, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import {
  Drawer,
  DrawerContent,
  DrawerDescription,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger
} from '@/components/ui/drawer';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { getMitreAttackDetail } from '@/data/mitreAttackMatrix/detail';
import { Mitigation, Detection } from '@/types/mitreAttackDetail';

interface MitigationDrawerProps {
  disabled?: boolean;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}

interface PathInfo {
  tactic: string;
  technique: string;
  subTechnique: string;
  displayName: string;
}

const parsePathInfo = (pathname: string): PathInfo | null => {
  const match = pathname.match(/\/mitreAttack\/([^/]+)(?:\/([^/]+))?(?:\/([^/]+))?/);
  if (!match) return null;

  const [, tactic, technique, subTechnique] = match;
  
  const formatName = (str: string) => 
    str?.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ') || '';

  return {
    tactic: tactic || '',
    technique: technique || '',
    subTechnique: subTechnique || '',
    displayName: subTechnique 
      ? formatName(subTechnique)
      : technique 
      ? formatName(technique) 
      : formatName(tactic)
  };
};

const MitigationDrawer: React.FC<MitigationDrawerProps> = ({ disabled, open, onOpenChange }) => {
  const [internalOpen, setInternalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<'mitigation' | 'detection'>('mitigation');
  const location = useLocation();
  const isControlled = open !== undefined;
  const isOpen = isControlled ? open : internalOpen;
  const setIsOpen = (nextOpen: boolean) => {
    if (!isControlled) {
      setInternalOpen(nextOpen);
    }
    onOpenChange?.(nextOpen);
  };

  const pathInfo = useMemo(() => parsePathInfo(location.pathname), [location.pathname]);

  const { mitigations, detections } = useMemo(() => {
    if (!pathInfo || !pathInfo.tactic) {
      return { mitigations: [], detections: [] };
    }

    const tacticData = getMitreAttackDetail(pathInfo.tactic);
    if (!tacticData) {
      return { mitigations: [], detections: [] };
    }

    let mitigationList: Mitigation[] = [];
    let detectionList: Detection[] = [];

    for (const technique of tacticData.sub_tactics) {
      const techniqueNameMatches = technique.technique_name
        .toLowerCase()
        .replace(/\s+/g, '-') === pathInfo.technique;

      if (pathInfo.subTechnique && techniqueNameMatches) {
        const subTech = technique.sub_techniques.find(
          st => st.subtechnique_name.toLowerCase().replace(/\s+/g, '-') === pathInfo.subTechnique
        );
        if (subTech) {
          mitigationList = subTech.mitigation;
          detectionList = subTech.detection;
          break;
        }
      } else if (pathInfo.technique && techniqueNameMatches && !pathInfo.subTechnique) {
        mitigationList = technique.mitigation;
        detectionList = technique.detection;
        break;
      }
    }

    return { mitigations: mitigationList, detections: detectionList };
  }, [pathInfo]);

  if (disabled || !pathInfo || !pathInfo.tactic) {
    return null;
  }

  return (
    <Drawer open={isOpen} onOpenChange={setIsOpen} modal={false}>
      <DrawerTrigger asChild>
        <Button className="group flex items-center gap-2 rounded-sm border border-white/5 bg-emerald-500/10 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-500/20 hover:text-blue-300">
          Mitigation
        </Button>
      </DrawerTrigger>
      <DrawerContent 
        className="flex flex-col text-slate-100 border border-white/10 shadow-[0_40px_140px_rgba(1,6,22,0.9)]" 
        overlay={false}
        defaultSize={30}
        minSize={25}
        maxSize={70}
      >
        <div className="h-full w-full flex flex-col px-2">
          <DrawerHeader className="pb-3 text-slate-100 px-4 mt-2">
            <DrawerTitle className="text-2xl font-semibold text-white">
              {pathInfo.displayName}
            </DrawerTitle>
            <DrawerDescription className="text-slate-400">
              MITRE ATT&CK Framework - Mitigation and Detection strategies
            </DrawerDescription>
          </DrawerHeader>
          
          <Tabs value={activeTab} onValueChange={(val) => setActiveTab(val as 'mitigation' | 'detection')} className="flex-1 flex flex-col px-4">
            <TabsList className="grid w-full grid-cols-2 bg-[#0a1628] border border-white/10 mb-4">
              <TabsTrigger 
                value="mitigation" 
                className="data-[state=active]:bg-emerald-500/20 data-[state=active]:text-emerald-300 text-slate-400"
              >
                <span className="flex items-center gap-2">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                  Mitigation
                  {mitigations.length > 0 && (
                    <span className="ml-1 text-xs bg-emerald-500/30 px-1.5 py-0.5 rounded-full">
                      {mitigations.length}
                    </span>
                  )}
                </span>
              </TabsTrigger>
              <TabsTrigger 
                value="detection" 
                className="data-[state=active]:bg-cyan-500/20 data-[state=active]:text-cyan-300 text-slate-400"
              >
                <span className="flex items-center gap-2">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                  </svg>
                  Detection
                  {detections.length > 0 && (
                    <span className="ml-1 text-xs bg-cyan-500/30 px-1.5 py-0.5 rounded-full">
                      {detections.length}
                    </span>
                  )}
                </span>
              </TabsTrigger>
            </TabsList>

            <TabsContent value="mitigation" className="flex-1 overflow-y-auto mt-0 pr-2">
              {mitigations.length > 0 ? (
                <div className="space-y-4 pb-6">
                  {mitigations.map((mitigation, index) => (
                    <div 
                      key={mitigation.id || index}
                      className="rounded-xl border border-emerald-500/20 bg-gradient-to-br from-[#05122d]/90 via-[#030a18] to-[#010409] p-5 shadow-lg hover:shadow-emerald-500/10 transition-all"
                    >
                      <div className="flex items-start gap-3">
                        <div className="mt-1 p-2 rounded-lg bg-emerald-500/10 border border-emerald-500/20">
                          <svg className="w-5 h-5 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                          </svg>
                        </div>
                        <div className="flex-1 space-y-2">
                          <div className="flex items-center justify-between gap-2 flex-wrap">
                            <h3 className="text-base font-bold text-emerald-100">{mitigation.name}</h3>
                            {mitigation.id && (
                              <span className="px-2.5 py-1 rounded-md bg-emerald-500/10 border border-emerald-500/30 text-xs font-mono text-emerald-300">
                                {mitigation.id}
                              </span>
                            )}
                          </div>
                          <p className="text-sm text-slate-300 leading-relaxed">
                            {mitigation.description}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
                  <div className="p-4 rounded-full bg-slate-800/50 border border-white/10 mb-4">
                    <svg className="w-12 h-12 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
                    </svg>
                  </div>
                  <p className="text-base font-semibold text-slate-300 mb-2">No Mitigation Data Available</p>
                  <p className="text-sm text-slate-500">
                    There are no mitigation strategies available for this technique.
                  </p>
                </div>
              )}
            </TabsContent>

            <TabsContent value="detection" className="flex-1 overflow-y-auto mt-0 pr-2">
              {detections.length > 0 ? (
                <div className="space-y-4 pb-6">
                  {detections.map((detection, index) => (
                    <div 
                      key={detection.strategy_id || index}
                      className="rounded-xl border border-cyan-500/20 bg-gradient-to-br from-[#052d2d]/90 via-[#031818] to-[#010909] p-5 shadow-lg hover:shadow-cyan-500/10 transition-all"
                    >
                      <div className="flex items-start gap-3">
                        <div className="mt-1 p-2 rounded-lg bg-cyan-500/10 border border-cyan-500/20">
                          <svg className="w-5 h-5 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                          </svg>
                        </div>
                        <div className="flex-1 space-y-3">
                          <div className="flex items-center justify-between gap-2 flex-wrap">
                            <h3 className="text-base font-bold text-cyan-100">{detection.strategy_name}</h3>
                            {detection.strategy_id && (
                              <span className="px-2.5 py-1 rounded-md bg-cyan-500/10 border border-cyan-500/30 text-xs font-mono text-cyan-300">
                                {detection.strategy_id}
                              </span>
                            )}
                          </div>
                          <div className="space-y-2">
                            <div className="flex items-center gap-2">
                              <div className="w-1.5 h-1.5 rounded-full bg-cyan-400"></div>
                              <p className="text-xs font-semibold uppercase tracking-wide text-cyan-300">
                                Detection Method
                              </p>
                            </div>
                            <p className="text-sm text-slate-300 leading-relaxed pl-3.5 whitespace-pre-line">
                              {detection.analytic_description}
                            </p>
                          </div>
                          {detection.analytic_name && detection.analytic_name !== 'Analytic' && (
                            <div className="pt-2 mt-2 border-t border-cyan-500/10">
                              <p className="text-xs text-cyan-400/70">
                                <span className="font-semibold">Analytic:</span> {detection.analytic_name}
                              </p>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
                  <div className="p-4 rounded-full bg-slate-800/50 border border-white/10 mb-4">
                    <svg className="w-12 h-12 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <p className="text-base font-semibold text-slate-300 mb-2">No Detection Data Available</p>
                  <p className="text-sm text-slate-500">
                    There are no detection strategies available for this technique.
                  </p>
                </div>
              )}
            </TabsContent>
          </Tabs>
        </div>
      </DrawerContent>
    </Drawer>
  );
};

export default MitigationDrawer;
