import React, { useEffect, useState } from 'react';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { C2Framework, C2Node } from '@/redux/types/C2Framework';
import { Settings, Network, Monitor, Layers, Target, List, Globe, ChevronLeft, ChevronRight } from 'lucide-react';
import { FontAwesomeIcon } from './FontAwesomeIcon';

const NODE_PANEL_COLLAPSED_KEY = 'nodeConfigurationPanelCollapsed';

interface NodeConfigurationPanelProps {
  currentFramework: C2Framework | null;
  nodes: C2Node[];
  mode: 'origin' | 'extend';
  onModeChange: (mode: 'origin' | 'extend') => void;
  onAddNode: (data: {
    ip: string;
    os: 'Windows' | 'Linux' | 'macOS';
    channel: string;
    ttp: string;
    subttp?: string;
    parent?: string;
    isOrigin: boolean;
  }) => void;
  c2Techniques: Array<{
    techniqueId?: string;
    technique_name: string;
    sub_techniques?: Array<{
      subtechniqueId?: string;
      subtechnique_name: string;
    }>;
  }>;
  loading?: boolean;
}

export const NodeConfigurationPanel: React.FC<NodeConfigurationPanelProps> = ({
  currentFramework,
  nodes,
  mode,
  onModeChange,
  onAddNode,
  c2Techniques,
  loading,
}) => {
  const [isCollapsed, setIsCollapsed] = useState<boolean>(() => {
    return localStorage.getItem(NODE_PANEL_COLLAPSED_KEY) === 'true';
  });
  const [isHovered, setIsHovered] = useState(false);
  const [ip, setIp] = useState('');
  const [selectedOS, setSelectedOS] = useState<'Windows' | 'Linux' | 'macOS' | null>(null);
  const [selectedChannel, setSelectedChannel] = useState<string | null>(null);
  const [ttp, setTtp] = useState('');
  const [subttp, setSubttp] = useState('');
  const [parent, setParent] = useState<string | undefined>(undefined);

  const isExpanded = !isCollapsed || isHovered;

  useEffect(() => {
    localStorage.setItem(NODE_PANEL_COLLAPSED_KEY, isCollapsed.toString());
  }, [isCollapsed]);

  const toggleCollapse = () => {
    setIsCollapsed(!isCollapsed);
  };

  const selectedTechnique = c2Techniques.find(
    (t) => (t.techniqueId && t.techniqueId === ttp) || t.technique_name === ttp
  );

  const handleSubmit = () => {
    if (!ip || !selectedOS || !selectedChannel || !ttp) {
      alert('Please fill in all required fields');
      return;
    }

    if (mode === 'extend' && !parent) {
      alert('Please select a parent node');
      return;
    }

    onAddNode({
      ip,
      os: selectedOS,
      channel: selectedChannel,
      ttp,
      subttp: subttp || undefined,
      parent: mode === 'extend' ? parent : undefined,
      isOrigin: mode === 'origin',
    });

    // Reset form
    setIp('');
    setSelectedOS(null);
    setSelectedChannel(null);
    setTtp('');
    setSubttp('');
    setParent(undefined);
  };

  useEffect(() => {
    setSubttp('');
    if (!ttp) {
      setParent(undefined);
    }
  }, [ttp]);

  return (
    <div
      className={`relative bg-[#0a0f1e] border-r border-cyan-500/20 transition-all duration-300 ease-in-out overflow-hidden ${
        isExpanded ? 'w-[350px]' : 'w-[150px]'
      }`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Toggle Button */}
      <button
        onClick={toggleCollapse}
        className="absolute top-4 right-2 z-10 p-2 rounded-lg bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 hover:bg-cyan-500/20 transition-all"
        title={isCollapsed ? 'Expand Panel' : 'Collapse Panel'}
      >
        {isExpanded ? (
          <ChevronRight className="h-4 w-4" />
        ) : (
          <ChevronLeft className="h-4 w-4" />
        )}
      </button>

      {/* Header - Always visible */}
      <div className={`p-6 ${isExpanded ? 'pb-0' : 'pb-6'}`}>
        <h2
          className={`text-base text-cyan-400 font-bold uppercase tracking-wider flex items-center gap-2 transition-opacity duration-300 ${
            isExpanded ? 'opacity-100 mb-5' : 'opacity-0 mb-0 h-0 overflow-hidden'
          }`}
        >
          <Settings className="h-4 w-4" />
          <span className={isExpanded ? 'block' : 'hidden'}>Node Configuration</span>
        </h2>
        
        {/* Collapsed view - show icon only */}
        {!isExpanded && (
          <div className="flex flex-col items-center justify-center gap-2 pt-8">
            <Settings className="h-6 w-6 text-cyan-400" />
            <span className="text-[10px] text-cyan-400/70 uppercase tracking-wider text-center">
              Node<br />Config
            </span>
          </div>
        )}
      </div>

      {/* Content */}
      <div
        className={`px-6 pb-6 overflow-y-auto transition-all duration-300 ${
          isExpanded ? 'opacity-100 max-h-[calc(100vh-120px)]' : 'opacity-0 h-0 overflow-hidden'
        }`}
      >
        <div className="space-y-4">
        <div className="space-y-2">
          <Label className="text-xs text-slate-400 uppercase tracking-wider flex items-center gap-2">
            <Layers className="h-3 w-3" />
            Mode
          </Label>
          <Select value={mode} onValueChange={(value: 'origin' | 'extend') => onModeChange(value)}>
            <SelectTrigger className="bg-slate-900/80 border-slate-700 text-slate-100">
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="bg-slate-900 border-slate-700">
              <SelectItem value="origin">Create New Origin</SelectItem>
              <SelectItem value="extend">Extend Existing Node</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {mode === 'extend' && (
          <div className="space-y-2">
            <Label className="text-xs text-slate-400 uppercase tracking-wider flex items-center gap-2">
              <Network className="h-3 w-3" />
              Extend From (Parent)
            </Label>
            <Select value={parent || undefined} onValueChange={setParent}>
              <SelectTrigger className="bg-slate-900/80 border-slate-700 text-slate-100">
                <SelectValue placeholder="— Select Node —" />
              </SelectTrigger>
              <SelectContent className="bg-slate-900 border-slate-700">
                {nodes.map((node) => (
                  <SelectItem key={node._id} value={node._id}>
                    {node.ip} ({node.originIp})
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        )}

        <div className="space-y-2">
          <Label className="text-xs text-slate-400 uppercase tracking-wider flex items-center gap-2">
            <Globe className="h-3 w-3" />
            IP / Host
          </Label>
          <Input
            placeholder="10.0.0.12"
            value={ip}
            onChange={(e) => setIp(e.target.value)}
            className="bg-slate-900/80 border-slate-700 text-slate-100 placeholder:text-slate-500"
          />
        </div>

        <div className="space-y-2">
          <Label className="text-xs text-slate-400 uppercase tracking-wider flex items-center gap-2">
            <Monitor className="h-3 w-3" />
            Operating System
          </Label>
          <div className="grid grid-cols-3 gap-2.5">
            {(['Windows', 'Linux', 'macOS'] as const).map((os) => {
              const getOSIcon = () => {
                if (os === 'Windows') return 'fab fa-windows';
                if (os === 'Linux') return 'fab fa-linux';
                if (os === 'macOS') return 'fab fa-apple';
                return '';
              };
              
              return (
                <button
                  key={os}
                  type="button"
                  onClick={() => setSelectedOS(os)}
                  className={`
                    p-3 rounded-lg border-2 transition-all text-center
                    ${
                      selectedOS === os
                        ? 'border-cyan-500 bg-cyan-500/10'
                        : 'border-slate-700 bg-slate-900/80 hover:border-cyan-500/50'
                    }
                  `}
                >
                  <div className="text-xl mb-1 flex justify-center">
                    <FontAwesomeIcon 
                      icon={getOSIcon()} 
                      className={selectedOS === os ? 'text-cyan-400' : 'text-slate-400'} 
                      fallback={os === 'Windows' ? '🪟' : os === 'Linux' ? '🐧' : '🍎'}
                    />
                  </div>
                  <div className="text-xs text-slate-300">{os}</div>
                </button>
              );
            })}
          </div>
        </div>

        {currentFramework && (
          <div className="space-y-2">
            <Label className="text-xs text-slate-400 uppercase tracking-wider flex items-center gap-2">
              <Network className="h-3 w-3" />
              Communication Channel
            </Label>
            <div className="grid grid-cols-2 gap-2.5">
              {currentFramework.channels.map((channel) => (
                <button
                  key={channel.name}
                  type="button"
                  onClick={() => setSelectedChannel(channel.name)}
                  className={`
                    p-2.5 rounded-lg border-2 transition-all text-center text-xs
                    ${
                      selectedChannel === channel.name
                        ? 'border-cyan-500 bg-cyan-500/10 text-cyan-300'
                        : 'border-slate-700 bg-slate-900/80 text-slate-300 hover:border-cyan-500/50'
                    }
                  `}
                >
                  <div className="mb-1 flex justify-center">
                    <FontAwesomeIcon icon={channel.icon || ''} className="text-base" fallback="📡" />
                  </div>
                  <div>{channel.name}</div>
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="space-y-2">
          <Label className="text-xs text-slate-400 uppercase tracking-wider flex items-center gap-2">
            <Target className="h-3 w-3" />
            MITRE ATT&CK Technique (C2)
          </Label>
          <Select value={ttp || undefined} onValueChange={setTtp}>
            <SelectTrigger className="bg-slate-900/80 border-slate-700 text-slate-100">
              <SelectValue placeholder="— Select Technique —" />
            </SelectTrigger>
            <SelectContent className="bg-slate-900 border-slate-700 max-h-[300px]">
              {c2Techniques.map((technique) => {
                const techniqueValue = technique.techniqueId || technique.technique_name;
                return (
                  <SelectItem
                    key={techniqueValue}
                    value={techniqueValue}
                  >
                    {technique.techniqueId || ''} - {technique.technique_name}
                  </SelectItem>
                );
              })}
            </SelectContent>
          </Select>
        </div>

        {selectedTechnique && selectedTechnique.sub_techniques && selectedTechnique.sub_techniques.length > 0 && (
          <div className="space-y-2">
            <Label className="text-xs text-slate-400 uppercase tracking-wider flex items-center gap-2">
              <List className="h-3 w-3" />
              Sub-Technique
            </Label>
            <Select value={subttp || undefined} onValueChange={setSubttp}>
              <SelectTrigger className="bg-slate-900/80 border-slate-700 text-slate-100">
                <SelectValue placeholder="— No Sub-Technique (Use Main) —" />
              </SelectTrigger>
              <SelectContent className="bg-slate-900 border-slate-700">
                {selectedTechnique.sub_techniques.map((subTech) => {
                  const subTechValue = subTech.subtechniqueId || subTech.subtechnique_name;
                  return (
                    <SelectItem
                      key={subTechValue}
                      value={subTechValue}
                    >
                      {subTech.subtechniqueId || ''} - {subTech.subtechnique_name}
                    </SelectItem>
                  );
                })}
              </SelectContent>
            </Select>
          </div>
        )}

          <Button
            onClick={handleSubmit}
            disabled={!currentFramework || loading}
            className="w-full mt-6 bg-gradient-to-r from-cyan-500 to-blue-600 text-white hover:from-cyan-600 hover:to-blue-700 font-bold uppercase tracking-wider h-12 shadow-lg"
          >
            Add Node
          </Button>
        </div>
      </div>
    </div>
  );
};

