import React, { useEffect, useState, useMemo } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { RootState, AppDispatch } from '@/redux/store/store';
import {
  fetchFrameworks,
  initializeFrameworks,
  createFramework,
  deleteFramework,
  fetchNodes,
  createNode,
  fetchOrigins,
  fetchStatistics,
} from '@/redux/asyncthunk/c2Framework';
import { setCurrentFramework } from '@/redux/slices/c2FrameworkSlice';
import { fetchMitreMatrix } from '@/redux/asyncthunk/mitre';
import { FrameworkSidebar } from './FrameworkSidebar';
import { NodeConfigurationPanel } from './NodeConfigurationPanel';
import { GraphView } from './GraphView';
import { AddFrameworkDialog } from './AddFrameworkDialog';
import { StatisticsDrawer } from './StatisticsDrawer';
import WebTerminal from '../Kali-terminal/WebTerminal';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Shield, BarChart3 } from 'lucide-react';
import { C2Framework, C2Origin } from '@/redux/types/C2Framework';
import { FontAwesomeIcon } from './FontAwesomeIcon';


interface C2ChannelProps {
  hideSessionTab?: boolean;
}

export const C2Channel: React.FC<C2ChannelProps> = ({ hideSessionTab = false }) => {
  const dispatch = useDispatch<AppDispatch>();
  const { profiles, activeProfile } = useSelector((state: RootState) => state.profile);
  const { dataset: mitreData } = useSelector((state: RootState) => state.mitre);
  const {
    frameworks,
    currentFramework,
    nodes,
    origins,
    statistics,
    loading,
    error,
    creatingNode,
    creatingFramework,
  } = useSelector((state: RootState) => state.c2Framework);

  const [mode, setMode] = useState<'origin' | 'extend'>('origin');
  const [selectedOrigin, setSelectedOrigin] = useState<string | null>(null);
  const [addFrameworkOpen, setAddFrameworkOpen] = useState(false);
  const [statsOpen, setStatsOpen] = useState(false);
  const [activeInnerTab, setActiveInnerTab] = useState<string>(hideSessionTab ? 'ip-display' : 'session');

  const profileRecord = useMemo(
    () => profiles.find((profile) => profile.name === activeProfile),
    [profiles, activeProfile]
  );

  const profileId = profileRecord?._id || localStorage.getItem('selectedProfileId') || '';
  const profileName = profileRecord?.name || '';
  const subprofileId = localStorage.getItem('selectedSubProfile') || '';

  // Filter MITRE data for C2 techniques
  const c2Techniques = useMemo(() => {
    if (!mitreData?.techniques) return [];
    const c2Tactic = mitreData.techniques.find(
      (t) =>
        t.tactic &&
        t.tactic.toLowerCase().includes('command') &&
        t.tactic.toLowerCase().includes('control')
    );
    return c2Tactic?.sub_tactics || [];
  }, [mitreData]);

  // Load frameworks on mount
  useEffect(() => {
    if (profileId) {
      dispatch(fetchFrameworks(profileId));
    }
  }, [dispatch, profileId]);

  // Load MITRE data on mount
  useEffect(() => {
    if (profileName) {
      dispatch(fetchMitreMatrix({ profileName }));
    }
  }, [dispatch, profileName]);

  // Load origins when framework changes
  useEffect(() => {
    if (currentFramework && profileId) {
      dispatch(fetchOrigins({ profileId, frameworkId: currentFramework._id }));
    }
  }, [dispatch, currentFramework, profileId]);

  // Load nodes for selected origin
  useEffect(() => {
    if (currentFramework && profileId && selectedOrigin) {
      dispatch(
        fetchNodes({
          profileId,
          frameworkId: currentFramework._id,
          originIp: selectedOrigin,
        })
      );
    } else if (currentFramework && profileId) {
      dispatch(fetchNodes({ profileId, frameworkId: currentFramework._id }));
    }
  }, [dispatch, currentFramework, profileId, selectedOrigin]);

  // Load statistics when framework changes
  useEffect(() => {
    if (currentFramework && profileId) {
      dispatch(fetchStatistics({ profileId, frameworkId: currentFramework._id }));
    }
  }, [dispatch, currentFramework, profileId, nodes.length]);

  const handleSelectFramework = (framework: C2Framework | null) => {
    dispatch(setCurrentFramework(framework));
    setSelectedOrigin(null);
    // Default to C2 Threat Map when selecting a framework so config is visible
    // If hideSessionTab is true, always use ip-display
    setActiveInnerTab(hideSessionTab ? 'ip-display' : 'ip-display');
  };

  const handleInitializeFrameworks = async () => {
    if (!profileId) {
      alert('Please select a profile first');
      return;
    }
    try {
      await dispatch(initializeFrameworks({ profileId })).unwrap();
    } catch (error) {
      console.error('Failed to initialize frameworks:', error);
    }
  };

  const handleAddFramework = async (data: {
    name: string;
    description: string;
    beaconName: string;
    icon: string;
    channels: string;
  }) => {
    if (!profileId) {
      alert('Please select a profile first');
      return;
    }

    const channels = data.channels.split(',').map((ch) => ({
      name: ch.trim(),
      icon: 'fas fa-network-wired',
    }));

    try {
      await dispatch(
        createFramework({
          name: data.name,
          description: data.description,
          beaconName: data.beaconName,
          icon: data.icon,
          channels,
          isCustom: true,
          profileId,
        })
      ).unwrap();
      setAddFrameworkOpen(false);
    } catch (error) {
      console.error('Failed to create framework:', error);
    }
  };

  const handleDeleteFramework = async (frameworkId: string) => {
    if (!profileId) {
      alert('Please select a profile first');
      return;
    }
    try {
      await dispatch(deleteFramework({ frameworkId, profileId, subprofileId: subprofileId || '' })).unwrap();
      // Reload frameworks after deletion
      if (profileId) {
        await dispatch(fetchFrameworks(profileId));
      }
    } catch (error) {
      console.error('Failed to delete framework:', error);
    }
  };

  const handleAddNode = async (data: {
    ip: string;
    os: 'Windows' | 'Linux' | 'macOS';
    channel: string;
    ttp: string;
    subttp?: string;
    parent?: string;
    isOrigin: boolean;
  }) => {
    if (!currentFramework || !profileId) {
      alert('Please select a framework first');
      return;
    }

    try {
      await dispatch(
        createNode({
          ip: data.ip,
          os: data.os,
          channel: data.channel,
          ttp: data.ttp,
          subttp: data.subttp,
          frameworkId: currentFramework._id,
          parent: data.parent,
          isOrigin: data.isOrigin,
          profileId,
        })
      ).unwrap();

      // Reload origins and nodes
      if (currentFramework && profileId) {
        await dispatch(fetchOrigins({ profileId, frameworkId: currentFramework._id }));
        if (selectedOrigin) {
          await dispatch(
            fetchNodes({
              profileId,
              frameworkId: currentFramework._id,
              originIp: selectedOrigin,
            })
          );
        } else {
          await dispatch(fetchNodes({ profileId, frameworkId: currentFramework._id }));
        }
        await dispatch(fetchStatistics({ profileId, frameworkId: currentFramework._id }));
      }
    } catch (error) {
      console.error('Failed to create node:', error);
    }
  };

  // Group origins by originIp for tabs
  const originsByIp = useMemo(() => {
    const grouped: Record<string, C2Origin> = {};
    origins.forEach((origin) => {
      if (!grouped[origin.originIp]) {
        grouped[origin.originIp] = origin;
      }
    });
    return grouped;
  }, [origins]);


  if (!profileId) {
    return (
      <div className="flex items-center justify-center h-full text-slate-400">
        <div className="text-center">
          <Shield className="h-16 w-16 mx-auto mb-4 opacity-50" />
          <p>Please select a profile first</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full bg-[#0a0f1e] text-slate-100">
      {/* Header */}
      <header className="px-2 py-2 bg-gradient-to-r from-cyan-500/5 via-blue-600/5 to-cyan-500/5 border-b border-cyan-500/20 backdrop-blur-sm flex items-center justify-between">
        <h1 className="text-xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent flex items-center gap-2">
          <Shield className="h-6 w-6" />
         Command and Control Infrastructure Graph
        </h1>
        <div className="flex items-center gap-5">
          {currentFramework && (
            <div className="flex items-center gap-2 px-4 py-2 bg-cyan-500/10 border border-cyan-500/30 rounded-lg">
              <FontAwesomeIcon icon={currentFramework.icon || ''} className="text-cyan-400" />
              <span className="text-cyan-400 font-semibold">{currentFramework.name}</span>
            </div>
          )}
          <Button
            onClick={() => setStatsOpen(true)}
            className="bg-cyan-500/20 border border-cyan-500/40 text-cyan-300 hover:bg-cyan-500/30"
            size="sm"
          >
            <BarChart3 className="h-4 w-4 mr-2" />
            Statistics
          </Button>
        </div>
      </header>

      {/* Main Content */}
      <div className="flex flex-1 overflow-hidden">
        {/* Framework Sidebar */}
        <FrameworkSidebar
          frameworks={frameworks}
          currentFramework={currentFramework}
          loading={loading}
          onSelectFramework={handleSelectFramework}
          onInitializeFrameworks={handleInitializeFrameworks}
          onAddFramework={() => setAddFrameworkOpen(true)}
          onDeleteFramework={handleDeleteFramework}
        />

        {/* Node Configuration Panel - show only when a framework is selected
            and user is on the C2 Threat Map tab, so Session tab gets full width terminal */}
        {currentFramework && (hideSessionTab || activeInnerTab === 'ip-display') && (
          <NodeConfigurationPanel
            currentFramework={currentFramework}
            nodes={nodes}
            mode={mode}
            onModeChange={setMode}
            onAddNode={handleAddNode}
            c2Techniques={c2Techniques}
            loading={creatingNode}
          />
        )}

        {/* Main Tabs - Always Visible */}
        <div className="flex-1 flex flex-col bg-[#0a0f1e] min-h-0 overflow-hidden">
          {/* Show empty state if hideSessionTab is true and no framework is selected */}
          {hideSessionTab && !currentFramework ? (
            <div className="flex-1 flex items-center justify-center">
              <div className="text-center text-slate-400">
                <Shield className="h-20 w-20 mx-auto mb-4 opacity-30" />
                <h3 className="text-lg font-semibold mb-2">No Framework Selected</h3>
                <p className="text-sm text-slate-500">Please select a C2 framework from the sidebar</p>
              </div>
            </div>
          ) : (
          <Tabs
            value={activeInnerTab}
            onValueChange={setActiveInnerTab}
            className="flex-1 flex flex-col min-h-0 overflow-hidden h-full"
          >
          {/* Main Content Tabs */}
            <TabsList className="bg-slate-800/80 border-b border-cyan-500/20 rounded-none h-auto p-0 flex-shrink-0">
              {!hideSessionTab && (
                <TabsTrigger
                  value="session"
                  className="px-6 py-3 data-[state=active]:bg-cyan-500/10 data-[state=active]:text-cyan-400 data-[state=active]:border-b-2 data-[state=active]:border-cyan-500 text-slate-400"
                >
                  Session
                </TabsTrigger>
              )}
              {currentFramework && origins.length > 0 && (
                <TabsTrigger
                  value="ip-display"
                  className="px-6 py-3 data-[state=active]:bg-cyan-500/10 data-[state=active]:text-cyan-400 data-[state=active]:border-b-2 data-[state=active]:border-cyan-500 text-slate-400"
                >
                  C2 Threat Map
                </TabsTrigger>
              )}
            </TabsList>

            {/* Tab Contents */}
            {!hideSessionTab && (
              <TabsContent
                value="session"
                forceMount
                className="flex flex-col m-0 p-0 overflow-hidden data-[state=active]:flex-1 data-[state=inactive]:hidden"
              >
                <div className="flex flex-1">
                  <WebTerminal />
                </div>
              </TabsContent>
            )}

            {currentFramework && origins.length > 0 && (
              <TabsContent
                value="ip-display"
                className="flex flex-col m-0 p-0 overflow-hidden data-[state=active]:flex-1 data-[state=inactive]:hidden"
              >
                {/* Origin Selection Bar - Inside IP Display Tab */}
                <div className="bg-slate-900/80 border-b border-cyan-500/20 px-4 py-3 flex-shrink-0">
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-slate-400 uppercase tracking-wider font-semibold">Origin IPs:</span>
                    <div className="flex items-center gap-2 flex-wrap">
                      {Object.values(originsByIp).map((origin) => (
                        <button
                          key={origin.originIp}
                          onClick={() => {
                            setSelectedOrigin(origin.originIp);
                            // Don't change activeInnerTab - keep current tab active
                          }}
                          className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                            selectedOrigin === origin.originIp
                              ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/40 shadow-lg shadow-cyan-500/10'
                              : 'bg-slate-800/60 text-slate-300 border border-slate-700 hover:bg-slate-800 hover:border-cyan-500/30'
                          }`}
                        >
                          <span className="mr-2">📡</span>
                          {origin.ip}
                          {origin.os && (
                            <span className="ml-2 text-xs opacity-70">({origin.os})</span>
                          )}
                        </button>
                      ))}
                      {origins.length > 1 && (
                        <button
                          onClick={() => {
                            setSelectedOrigin(null);
                          }}
                          className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                            selectedOrigin === null
                              ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/40'
                              : 'bg-slate-800/60 text-slate-300 border border-slate-700 hover:bg-slate-800 hover:border-cyan-500/30'
                          }`}
                        >
                          All Origins
                        </button>
                      )}
                    </div>
                  </div>
                </div>

                {/* Graph View Content */}
                <div className="flex-1 min-h-0 overflow-hidden">
                  {selectedOrigin ? (
                    <GraphView
                      origin={originsByIp[selectedOrigin]}
                      nodes={nodes.filter((n) => n.originIp === selectedOrigin)}
                      selectedOrigin={selectedOrigin}
                    />
                  ) : origins.length > 0 ? (
                    <GraphView
                      origin={originsByIp[Object.keys(originsByIp)[0]]}
                      nodes={nodes}
                      selectedOrigin={null}
                    />
                  ) : (
                    <div className="flex-1 flex items-center justify-center bg-[#0a0f1e] h-full">
                      <div className="text-center text-slate-500">
                        <Shield className="h-20 w-20 mx-auto mb-4 opacity-30" />
                        <h3 className="text-lg font-semibold mb-2 text-slate-400">
                          No nodes available
                        </h3>
                      </div>
                    </div>
                  )}
                </div>
              </TabsContent>
            )}
          </Tabs>
          )}
        </div>
      </div>

      {/* Dialogs and Drawers */}
      <AddFrameworkDialog
        open={addFrameworkOpen}
        onOpenChange={setAddFrameworkOpen}
        onSubmit={handleAddFramework}
        loading={creatingFramework}
      />

      <StatisticsDrawer
        open={statsOpen}
        onOpenChange={setStatsOpen}
        statistics={statistics}
        frameworks={frameworks}
      />

      {error && (
        <div className="fixed bottom-4 right-4 bg-red-500/20 border border-red-500/30 rounded-lg p-4 text-red-400 text-sm">
          {error}
        </div>
      )}
    </div>
  );
};
