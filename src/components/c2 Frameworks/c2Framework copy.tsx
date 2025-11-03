import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter, DialogTrigger } from "@/components/ui/dialog";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { Progress } from "@/components/ui/progress";
import c2FrameworkJson from './c2-framework-json.json';

interface Agent {
  id: string;
  name: string;
  os: string;
  ip: string;
  user: string;
  privilege: string;
  status: string;
  lastSeen: string;
  beacon: string;
}

interface C2Framework {
  id: string;
  name: string;
  description: string;
  icon: string;
  color: string;
  version: string;
  agentType: string;
  capabilities: string[];
  agents: Agent[];
}

interface C2Data {
  c2Frameworks: {
    [key: string]: C2Framework;
  };
  commonCommands: Array<{
    command: string;
    outputExample: string;
  }>;
  payloadTypes: Array<{
    id: string;
    name: string;
    extension: string;
  }>;
  c2Profiles: Array<{
    id: string;
    name: string;
    port: number | string;
    description: string;
    stealth: string;
    reliability: string;
  }>;
  networkMap: {
    nodes: any[];
    links: any[];
  };
  metadata: {
    version: string;
    created: string;
    author: string;
    description: string;
  };
}

const C2Framework: React.FC = () => {
  const [activeC2, setActiveC2] = useState<string>("empire");
  const [selectedAgent, setSelectedAgent] = useState<string | null>(null);
  const [commandInput, setCommandInput] = useState<string>("");
  const [commandHistory, setCommandHistory] = useState<Array<{command: string, output: string, timestamp: string}>>([]);
  const [showFileTransfer, setShowFileTransfer] = useState<boolean>(false);
  const [showPayloadGenerator, setShowPayloadGenerator] = useState<boolean>(false);
  const [networkMapVisible, setNetworkMapVisible] = useState<boolean>(false);
  const [showAgentDetails, setShowAgentDetails] = useState<boolean>(true);
  const [searchQuery, setSearchQuery] = useState<string>("");
  
  const c2Data = c2FrameworkJson as C2Data;
  const loading = false;
  const error = null;

  const handleCommandSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (commandInput.trim() === "") return;
    
    const now = new Date();
    const timestamp = now.toLocaleTimeString();
    let output = "";
    
    const matchedCommand = c2Data.commonCommands?.find(cmd => 
      commandInput.toLowerCase().includes(cmd.command.toLowerCase())
    );
    
    if (matchedCommand) {
      output = matchedCommand.outputExample;
    } else {
      output = `Command executed successfully at ${timestamp}`;
    }
    
    setCommandHistory([...commandHistory, { command: commandInput, output, timestamp }]);
    setCommandInput("");
    
    setTimeout(() => {
      const outputElement = document.getElementById('command-output');
      if (outputElement) {
        outputElement.scrollTop = outputElement.scrollHeight;
      }
    }, 100);
  };

  const getAgentStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'bg-green-500';
      case 'idle':
        return 'bg-amber-500';
      default:
        return 'bg-red-500';
    }
  };

  const getFrameworkColor = (framework: string) => {
    if (!c2Data.c2Frameworks || !c2Data.c2Frameworks[framework]) return 'bg-slate-600';
    return `bg-${c2Data.c2Frameworks[framework].color}`;
  };

  const getFrameworkTextColor = (framework: string) => {
    if (!c2Data.c2Frameworks || !c2Data.c2Frameworks[framework]) return 'text-slate-600';
    return `text-${c2Data.c2Frameworks[framework].color}`;
  };

  const getFrameworkBorderColor = (framework: string) => {
    if (!c2Data.c2Frameworks || !c2Data.c2Frameworks[framework]) return 'border-slate-600';
    return `border-${c2Data.c2Frameworks[framework].color}`;
  };

  const getFrameworkIcon = (framework: string) => {
    if (!c2Data.c2Frameworks || !c2Data.c2Frameworks[framework]) return 'fa-server';
    return c2Data.c2Frameworks[framework].icon;
  };

  const getAgentTypeLabel = (framework: string) => {
    if (!c2Data.c2Frameworks || !c2Data.c2Frameworks[framework]) return 'Agent';
    return c2Data.c2Frameworks[framework].agentType;
  };

  const getFrameworkAgents = () => {
    if (!c2Data.c2Frameworks || !c2Data.c2Frameworks[activeC2]) return [];
    return c2Data.c2Frameworks[activeC2].agents || [];
  };

  const getFrameworkDescription = (framework: string) => {
    if (!c2Data.c2Frameworks || !c2Data.c2Frameworks[framework]) return '';
    return c2Data.c2Frameworks[framework].description;
  };

  const getFrameworkName = (framework: string) => {
    if (!c2Data.c2Frameworks || !c2Data.c2Frameworks[framework]) return framework.charAt(0).toUpperCase() + framework.slice(1);
    return c2Data.c2Frameworks[framework].name;
  };

  const getSelectedAgent = () => {
    if (!selectedAgent) return null;
    return getFrameworkAgents().find(agent => agent.id === selectedAgent) || null;
  };

  const getPayloadTypes = () => {
    return c2Data.payloadTypes || [];
  };

  const getC2Profiles = () => {
    return c2Data.c2Profiles || [];
  };

  const getFilteredAgents = () => {
    const agents = getFrameworkAgents();
    if (!searchQuery.trim()) return agents;
    
    const query = searchQuery.toLowerCase();
    return agents.filter(agent => 
      agent.name.toLowerCase().includes(query) ||
      agent.ip.toLowerCase().includes(query) ||
      agent.os.toLowerCase().includes(query) ||
      agent.user.toLowerCase().includes(query) ||
      agent.privilege.toLowerCase().includes(query)
    );
  };

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center bg-slate-50">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-slate-300 border-t-slate-600 rounded-full animate-spin mx-auto mb-4"></div>
          <h2 className="text-xl font-semibold text-slate-700 mb-2">Loading C2 Framework</h2>
          <p className="text-slate-500">Please wait while we initialize the command and control center...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex h-screen items-center justify-center bg-slate-50">
        <div className="text-center max-w-md">
          <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <i className="fas fa-exclamation-triangle text-red-500 text-2xl"></i>
          </div>
          <h2 className="text-xl font-semibold text-slate-700 mb-2">Error Loading Data</h2>
          <p className="text-slate-500 mb-4">{error}</p>
          <Button onClick={() => window.location.reload()}>Retry</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-slate-50 text-slate-900 overflow-hidden">
      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-6">
          <div className="flex items-center">
            <a
              href="/"
              data-readdy="true"
              className="mr-4 text-slate-500 hover:text-slate-700 cursor-pointer"
            >
              <i className="fas fa-arrow-left"></i>
            </a>
            <h1 className="text-xl font-semibold">Command & Control Center</h1>
          </div>
          <div className="flex items-center space-x-4">
            <Button variant="outline" className="!rounded-button whitespace-nowrap" onClick={() => setNetworkMapVisible(!networkMapVisible)}>
              <i className="fas fa-project-diagram mr-2"></i>
              Network Map
            </Button>
            <Dialog>
              <DialogTrigger asChild>
                <Button variant="outline" className="!rounded-button whitespace-nowrap">
                  <i className="fas fa-cog mr-2"></i>
                  Settings
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[525px]">
                <DialogHeader>
                  <DialogTitle>C2 Framework Settings</DialogTitle>
                  <DialogDescription>
                    Configure your command and control framework settings
                  </DialogDescription>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                  <div className="grid grid-cols-4 items-center gap-4">
                    <label htmlFor="listener-host" className="text-right">Listener Host</label>
                    <Input id="listener-host" value="0.0.0.0" className="col-span-3" />
                  </div>
                  <div className="grid grid-cols-4 items-center gap-4">
                    <label htmlFor="listener-port" className="text-right">Listener Port</label>
                    <Input id="listener-port" value="443" className="col-span-3" />
                  </div>
                  <div className="grid grid-cols-4 items-center gap-4">
                    <label htmlFor="user-agent" className="text-right">User Agent</label>
                    <Input id="user-agent" value="Mozilla/5.0 (Windows NT 10.0; Win64; x64)" className="col-span-3" />
                  </div>
                  <div className="grid grid-cols-4 items-center gap-4">
                    <label htmlFor="killdate" className="text-right">Kill Date</label>
                    <Input id="killdate" type="date" value="2025-08-01" className="col-span-3" />
                  </div>
                  <div className="grid grid-cols-4 items-center gap-4">
                    <label htmlFor="encryption" className="text-right">Encryption</label>
                    <Select defaultValue="aes256">
                      <SelectTrigger className="col-span-3">
                        <SelectValue placeholder="Select encryption" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="aes256">AES-256</SelectItem>
                        <SelectItem value="aes128">AES-128</SelectItem>
                        <SelectItem value="rc4">RC4</SelectItem>
                        <SelectItem value="none">None</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="grid grid-cols-4 items-center gap-4">
                    <label className="text-right">Sleep Jitter</label>
                    <div className="col-span-3 flex items-center space-x-2">
                      <Input type="number" value="10" className="w-20" />
                      <span>%</span>
                    </div>
                  </div>
                  <Separator />
                  <div className="grid grid-cols-4 items-center gap-4">
                    <label className="text-right">Auto Delete</label>
                    <div className="flex items-center space-x-2 col-span-3">
                      <Switch id="auto-delete" defaultChecked />
                      <label htmlFor="auto-delete">Delete agents after disconnect</label>
                    </div>
                  </div>
                </div>
                <DialogFooter>
                  <Button type="submit" className="!rounded-button whitespace-nowrap">Save Changes</Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" className="!rounded-button whitespace-nowrap">
                  <i className="fas fa-plus mr-2"></i>
                  New Connection
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem onClick={() => setShowPayloadGenerator(true)}>
                  <i className="fas fa-file-code mr-2"></i>
                  Generate Payload
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <i className="fas fa-satellite-dish mr-2"></i>
                  Add Listener
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <i className="fas fa-plug mr-2"></i>
                  Connect to Agent
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </header>
        {/* C2 Framework Tabs */}
        <div className="bg-white border-b border-slate-200">
          <div className="px-6">
            <Tabs defaultValue="empire" value={activeC2} onValueChange={setActiveC2} className="w-full">
              <div className="flex items-center justify-between">
                <TabsList className="h-12">
                  {Object.keys(c2Data.c2Frameworks || {}).map((frameworkId) => (
                    <TabsTrigger
                      key={frameworkId}
                      value={frameworkId}
                      className={`h-12 px-6 !rounded-button whitespace-nowrap ${activeC2 === frameworkId ? getFrameworkTextColor(frameworkId) : ""}`}
                    >
                      <i className={`fab ${activeC2 === frameworkId ? getFrameworkIcon(frameworkId) : getFrameworkIcon(frameworkId)} mr-2`}></i>
                      {getFrameworkName(frameworkId)}
                      <span className={`ml-2 w-2 h-2 rounded-full ${getAgentStatusColor("active")}`}></span>
                    </TabsTrigger>
                  ))}
                  <Button variant="ghost" size="icon" className="h-12 w-12 !rounded-button cursor-pointer">
                    <i className="fas fa-plus"></i>
                  </Button>
                </TabsList>
                <div className="flex items-center space-x-2 text-sm text-slate-500">
                  <div className="flex items-center">
                    <span className="w-2 h-2 rounded-full bg-green-500 mr-1"></span>
                    <span>{getFrameworkAgents().filter(a => a.status === 'active').length} Active</span>
                  </div>
                  <div className="flex items-center">
                    <span className="w-2 h-2 rounded-full bg-amber-500 mr-1"></span>
                    <span>{getFrameworkAgents().filter(a => a.status === 'idle').length} Idle</span>
                  </div>
                  <div className="flex items-center">
                    <span className="w-2 h-2 rounded-full bg-red-500 mr-1"></span>
                    <span>0 Offline</span>
                  </div>
                </div>
              </div>
            </Tabs>
          </div>
        </div>
        <div className="flex-1 flex overflow-hidden">
          <div className="w-[300px] border-r border-slate-200 bg-white flex flex-col">
            <div className="p-4 border-b border-slate-200">
              <div className="relative">
                <Input
                  placeholder="Search agents..."
                  className="pl-10"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
                <i className="fas fa-search absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400"></i>
              </div>
            </div>
            <ScrollArea className="flex-1">
              <div className="p-2 space-y-2">
                {getFilteredAgents().length > 0 ? (
                  getFilteredAgents().map((agent) => (
                    <div
                      key={agent.id}
                      className={`p-3 rounded-md cursor-pointer transition-colors ${
                        selectedAgent === agent.id
                          ? `bg-slate-100 border-l-4 ${getFrameworkBorderColor(activeC2)}`
                          : 'hover:bg-slate-50'
                      }`}
                      onClick={() => setSelectedAgent(agent.id)}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center">
                          <span className={`w-2 h-2 rounded-full ${getAgentStatusColor(agent.status)} mr-2`}></span>
                          <span className="font-medium">{agent.name}</span>
                        </div>
                        <Badge variant="outline" className="text-xs">
                          {getAgentTypeLabel(activeC2)}
                        </Badge>
                      </div>
                      <div className="flex items-center text-xs text-slate-500 mb-1">
                        <i className="fas fa-desktop mr-1"></i>
                        <span>{agent.os}</span>
                      </div>
                      <div className="flex items-center text-xs text-slate-500 mb-1">
                        <i className="fas fa-network-wired mr-1"></i>
                        <span>{agent.ip}</span>
                      </div>
                      <div className="flex items-center justify-between text-xs text-slate-500">
                        <div className="flex items-center">
                          <i className="fas fa-user mr-1"></i>
                          <span>{agent.user}</span>
                        </div>
                        <div>
                          <span>{agent.lastSeen}</span>
                        </div>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="flex flex-col items-center justify-center p-8 text-slate-400">
                    <i className="fas fa-satellite-dish text-3xl mb-2"></i>
                    <p className="text-center">No active agents found for this framework</p>
                    <Button variant="outline" size="sm" className="mt-4 !rounded-button whitespace-nowrap">
                      <i className="fas fa-plus mr-2"></i>
                      Deploy Agent
                    </Button>
                  </div>
                )}
              </div>
            </ScrollArea>
            <div className="p-4 border-t border-slate-200">
              <div className="flex justify-between">
                <Button variant="outline" size="sm" className="!rounded-button whitespace-nowrap">
                  <i className="fas fa-sync-alt mr-2"></i>
                  Refresh
                </Button>
                <Button variant="outline" size="sm" className="!rounded-button whitespace-nowrap">
                  <i className="fas fa-cog mr-2"></i>
                  Options
                </Button>
              </div>
            </div>
          </div>
          {/* Main Content - Command Interface */}
          <div className="flex-1 flex flex-col overflow-hidden">
            {networkMapVisible ? (
              <div className="flex-1 p-6 bg-white overflow-hidden">
                <Card className="h-full">
                  <CardHeader className="pb-2">
                    <div className="flex justify-between items-center">
                      <CardTitle>Network Visualization</CardTitle>
                      <Button variant="ghost" size="sm" onClick={() => setNetworkMapVisible(false)} className="!rounded-button whitespace-nowrap">
                        <i className="fas fa-times"></i>
                      </Button>
                    </div>
                    <CardDescription>Interactive map of compromised systems and connections</CardDescription>
                  </CardHeader>
                  <CardContent className="h-[calc(100%-80px)]">
                    <div id="network-map" className="w-full h-full"></div>
                  </CardContent>
                </Card>
              </div>
            ) : selectedAgent ? (
              <div className="flex-1 flex flex-col overflow-hidden">
                {/* Agent Info Header */}
                <div className={`p-4 ${getFrameworkColor(activeC2)} text-white flex justify-between items-center`}>
                  <div className="flex items-center">
                    <i className={`fas fa-${
                      getSelectedAgent()?.os.toLowerCase().includes('windows') ? 'windows' :
                      getSelectedAgent()?.os.toLowerCase().includes('mac') ? 'apple' :
                      'linux'
                    } text-xl mr-3`}></i>
                    <div>
                      <div className="flex items-center">
                        <h2 className="text-lg font-semibold">{getSelectedAgent()?.name}</h2>
                        <Badge variant="outline" className="ml-2 text-white border-white">
                          {getSelectedAgent()?.privilege}
                        </Badge>
                      </div>
                      <div className="flex items-center text-sm opacity-90">
                        <span>{getSelectedAgent()?.ip}</span>
                        <span className="mx-2">•</span>
                        <span>{getSelectedAgent()?.os}</span>
                        <span className="mx-2">•</span>
                        <span>Beacon: {getSelectedAgent()?.beacon}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Button variant="ghost" size="sm" className="text-white hover:bg-white/20 !rounded-button whitespace-nowrap">
                      <i className="fas fa-sync-alt mr-2"></i>
                      Check In
                    </Button>
                    <Button variant="ghost" size="sm" className="text-white hover:bg-white/20 !rounded-button whitespace-nowrap">
                      <i className="fas fa-terminal mr-2"></i>
                      Shell
                    </Button>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="sm" className="text-white hover:bg-white/20 !rounded-button whitespace-nowrap">
                          <i className="fas fa-ellipsis-h"></i>
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem>
                          <i className="fas fa-camera mr-2"></i>
                          Screenshot
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                          <i className="fas fa-microphone mr-2"></i>
                          Record Audio
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                          <i className="fas fa-key mr-2"></i>
                          Keylogger
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                          <i className="fas fa-file-export mr-2"></i>
                          Data Exfiltration
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                          <i className="fas fa-trash-alt mr-2 text-red-500"></i>
                          <span className="text-red-500">Remove Agent</span>
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                </div>
                {/* Command Interface */}
                <div className="flex-1 flex overflow-hidden">
                  <div className="flex-1 flex flex-col overflow-hidden">
                    {/* Command Output */}
                    <ScrollArea className="flex-1 p-4 bg-slate-900 text-slate-100 font-mono text-sm" id="command-output">
                      <div className="space-y-4">
                        {commandHistory.length > 0 ? (
                          commandHistory.map((item, index) => (
                            <div key={index}>
                              <div className="flex items-center text-slate-400 mb-1">
                                <span className="text-green-400">{getSelectedAgent()?.user}@{getSelectedAgent()?.name}</span>
                                <span className="mx-1">:</span>
                                <span className="text-blue-400">~</span>
                                <span className="mx-1">$</span>
                                <span className="text-slate-100">{item.command}</span>
                                <span className="ml-auto text-xs">{item.timestamp}</span>
                              </div>
                              <pre className="whitespace-pre-wrap">{item.output}</pre>
                            </div>
                          ))
                        ) : (
                          <div className="text-slate-400 italic">
                            # Session established with {getSelectedAgent()?.name} ({getSelectedAgent()?.ip})<br/>
                            # Type commands to interact with the remote system<br/>
                            # Type 'help' to see available commands
                          </div>
                        )}
                      </div>
                    </ScrollArea>
                    {/* Command Input */}
                    <div className="p-4 bg-slate-800 border-t border-slate-700">
                      <form onSubmit={handleCommandSubmit} className="flex items-center">
                        <div className="text-green-400 mr-2 font-mono">
                          {getSelectedAgent()?.user}@{getSelectedAgent()?.name}:~$
                        </div>
                        <Input
                          type="text"
                          value={commandInput}
                          onChange={(e) => setCommandInput(e.target.value)}
                          className="flex-1 bg-transparent border-none text-white font-mono focus-visible:ring-0 focus-visible:ring-offset-0"
                          placeholder="Enter command..."
                          autoFocus
                        />
                        <Button type="submit" variant="ghost" size="sm" className="ml-2 text-slate-300 hover:text-white !rounded-button whitespace-nowrap">
                          <i className="fas fa-paper-plane"></i>
                        </Button>
                      </form>
                    </div>
                  </div>
                  {/* Right Sidebar - Agent Details */}
                  {showAgentDetails && (
                    <div className="w-[300px] border-l border-slate-200 bg-white flex flex-col">
                      <div className="p-4 border-b border-slate-200 flex justify-between items-center">
                        <h3 className="font-medium">Agent Details</h3>
                        <Button variant="ghost" size="sm" onClick={() => setShowAgentDetails(false)} className="!rounded-button whitespace-nowrap">
                          <i className="fas fa-times"></i>
                        </Button>
                      </div>
                      <ScrollArea className="flex-1">
                        <div className="p-4 space-y-6">
                          <div>
                            <h4 className="text-sm font-medium text-slate-500 mb-2">System Information</h4>
                            <Card>
                              <CardContent className="p-4 space-y-3">
                                <div className="flex justify-between">
                                  <span className="text-sm text-slate-500">Hostname</span>
                                  <span className="text-sm font-medium">{getSelectedAgent()?.name}</span>
                                </div>
                                <div className="flex justify-between">
                                  <span className="text-sm text-slate-500">Operating System</span>
                                  <span className="text-sm font-medium">{getSelectedAgent()?.os}</span>
                                </div>
                                <div className="flex justify-between">
                                  <span className="text-sm text-slate-500">IP Address</span>
                                  <span className="text-sm font-medium">{getSelectedAgent()?.ip}</span>
                                </div>
                                <div className="flex justify-between">
                                  <span className="text-sm text-slate-500">User</span>
                                  <span className="text-sm font-medium">{getSelectedAgent()?.user}</span>
                                </div>
                                <div className="flex justify-between">
                                  <span className="text-sm text-slate-500">Privileges</span>
                                  <Badge variant="outline">{getSelectedAgent()?.privilege}</Badge>
                                </div>
                              </CardContent>
                            </Card>
                          </div>
                          <div>
                            <h4 className="text-sm font-medium text-slate-500 mb-2">Connection</h4>
                            <Card>
                              <CardContent className="p-4 space-y-3">
                                <div className="flex justify-between">
                                  <span className="text-sm text-slate-500">Status</span>
                                  <div className="flex items-center">
                                    <span className={`w-2 h-2 rounded-full ${getAgentStatusColor(getSelectedAgent()?.status || 'active')} mr-1`}></span>
                                    <span className="text-sm font-medium capitalize">{getSelectedAgent()?.status}</span>
                                  </div>
                                </div>
                                <div className="flex justify-between">
                                  <span className="text-sm text-slate-500">Last Seen</span>
                                  <span className="text-sm font-medium">{getSelectedAgent()?.lastSeen}</span>
                                </div>
                                <div className="flex justify-between">
                                  <span className="text-sm text-slate-500">Beacon Interval</span>
                                  <span className="text-sm font-medium">{getSelectedAgent()?.beacon}</span>
                                </div>
                                <div className="flex justify-between">
                                  <span className="text-sm text-slate-500">Encryption</span>
                                  <span className="text-sm font-medium">AES-256</span>
                                </div>
                                <div className="flex justify-between">
                                  <span className="text-sm text-slate-500">Connection Health</span>
                                  <div className="w-20">
                                    <Progress value={92} className="h-2" />
                                  </div>
                                </div>
                              </CardContent>
                            </Card>
                          </div>
                          <div>
                            <h4 className="text-sm font-medium text-slate-500 mb-2">Quick Actions</h4>
                            <div className="grid grid-cols-2 gap-2">
                              <Button variant="outline" size="sm" className="!rounded-button whitespace-nowrap">
                                <i className="fas fa-file mr-2"></i>
                                Files
                              </Button>
                              <Button variant="outline" size="sm" className="!rounded-button whitespace-nowrap">
                                <i className="fas fa-tasks mr-2"></i>
                                Processes
                              </Button>
                              <Button variant="outline" size="sm" className="!rounded-button whitespace-nowrap">
                                <i className="fas fa-network-wired mr-2"></i>
                                Network
                              </Button>
                              <Button variant="outline" size="sm" className="!rounded-button whitespace-nowrap">
                                <i className="fas fa-camera mr-2"></i>
                                Screenshot
                              </Button>
                              <Button variant="outline" size="sm" className="!rounded-button whitespace-nowrap">
                                <i className="fas fa-key mr-2"></i>
                                Credentials
                              </Button>
                              <Button variant="outline" size="sm" className="!rounded-button whitespace-nowrap">
                                <i className="fas fa-shield-alt mr-2"></i>
                                Elevate
                              </Button>
                            </div>
                          </div>
                          <div>
                            <h4 className="text-sm font-medium text-slate-500 mb-2">File Transfer</h4>
                            <Card>
                              <CardContent className="p-4">
                                <div className="space-y-3">
                                  <div className="grid grid-cols-2 gap-2">
                                    <Button variant="outline" size="sm" className="!rounded-button whitespace-nowrap">
                                      <i className="fas fa-upload mr-2"></i>
                                      Upload
                                    </Button>
                                    <Button variant="outline" size="sm" className="!rounded-button whitespace-nowrap">
                                      <i className="fas fa-download mr-2"></i>
                                      Download
                                    </Button>
                                  </div>
                                  <Input placeholder="Remote file path" className="text-sm" />
                                </div>
                              </CardContent>
                            </Card>
                          </div>
                        </div>
                      </ScrollArea>
                    </div>
                  )}
                </div>
              </div>
            ) : (
              <div className="flex-1 flex items-center justify-center bg-white">
                <div className="text-center max-w-md p-8">
                  <div className={`w-16 h-16 rounded-full ${getFrameworkColor(activeC2)} flex items-center justify-center text-white mx-auto mb-4`}>
                    <i className={`fab ${getFrameworkIcon(activeC2)} text-2xl`}></i>
                  </div>
                  <h2 className="text-2xl font-bold mb-2">{getFrameworkName(activeC2)}</h2>
                  <p className="text-slate-500 mb-6">
                    {getFrameworkDescription(activeC2)}
                  </p>
                  <div className="flex flex-col space-y-2">
                    <Button className={`!rounded-button whitespace-nowrap ${getFrameworkBorderColor(activeC2)}`}>
                      <i className="fas fa-satellite-dish mr-2"></i>
                      Create Listener
                    </Button>
                    <Button variant="outline" className="!rounded-button whitespace-nowrap">
                      <i className="fas fa-code mr-2"></i>
                      Generate Payload
                    </Button>
                    <Button variant="outline" className="!rounded-button whitespace-nowrap">
                      <i className="fas fa-plug mr-2"></i>
                      Connect to Existing Agent
                    </Button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
        {/* Status Bar */}
        <div className="h-8 bg-slate-800 text-slate-300 flex items-center px-4 text-xs">
          <div className="flex items-center">
            <i className={`fab ${getFrameworkIcon(activeC2)} mr-2`}></i>
            <span className="font-medium">{getFrameworkName(activeC2)}</span>
            <span className="mx-2">•</span>
            <span>Version {c2Data.c2Frameworks?.[activeC2]?.version || "4.2.1"}</span>
          </div>
          <div className="ml-auto flex items-center space-x-4">
            <div className="flex items-center">
              <i className="fas fa-server mr-1"></i>
              <span>{getFrameworkAgents().length} Agents</span>
            </div>
            <div className="flex items-center">
              <i className="fas fa-globe mr-1"></i>
              <span>3 Listeners</span>
            </div>
            <div className="flex items-center">
              <i className="fas fa-clock mr-1"></i>
              <span>Uptime: 3d 12h</span>
            </div>
            <div className="flex items-center">
              <span className="w-2 h-2 rounded-full bg-green-500 mr-1"></span>
              <span>Connected</span>
            </div>
          </div>
        </div>
      </div>
      {/* Payload Generator Dialog */}
      <Dialog open={showPayloadGenerator} onOpenChange={setShowPayloadGenerator}>
        <DialogContent className="sm:max-w-[600px]">
          <DialogHeader>
            <DialogTitle>Generate Payload</DialogTitle>
            <DialogDescription>
              Create a custom payload for the {getFrameworkName(activeC2)} framework
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
              <label htmlFor="payload-type" className="text-right">Payload Type</label>
              <Select defaultValue="exe">
                <SelectTrigger className="col-span-3">
                  <SelectValue placeholder="Select payload type" />
                </SelectTrigger>
                <SelectContent>
                  {getPayloadTypes().map((payloadType) => (
                    <SelectItem key={payloadType.id} value={payloadType.id}>
                      {payloadType.name} ({payloadType.extension})
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <label htmlFor="c2-profile" className="text-right">C2 Profile</label>
              <Select defaultValue="https">
                <SelectTrigger className="col-span-3">
                  <SelectValue placeholder="Select C2 profile" />
                </SelectTrigger>
                <SelectContent>
                  {getC2Profiles().map((profile) => (
                    <SelectItem key={profile.id} value={profile.id}>
                      {profile.name} ({profile.port})
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <label htmlFor="listener" className="text-right">Listener</label>
              <Select defaultValue="https_443">
                <SelectTrigger className="col-span-3">
                  <SelectValue placeholder="Select listener" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="https_443">HTTPS (443)</SelectItem>
                  <SelectItem value="http_80">HTTP (80)</SelectItem>
                  <SelectItem value="dns_53">DNS (53)</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <label htmlFor="architecture" className="text-right">Architecture</label>
              <Select defaultValue="x64">
                <SelectTrigger className="col-span-3">
                  <SelectValue placeholder="Select architecture" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="x64">x64</SelectItem>
                  <SelectItem value="x86">x86</SelectItem>
                  <SelectItem value="arm64">ARM64</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <Separator />
            <div className="grid grid-cols-4 items-start gap-4">
              <label htmlFor="options" className="text-right">Options</label>
              <div className="col-span-3 space-y-2">
                <div className="flex items-center space-x-2">
                  <Switch id="option-1" defaultChecked />
                  <label htmlFor="option-1">Staged payload</label>
                </div>
                <div className="flex items-center space-x-2">
                  <Switch id="option-2" defaultChecked />
                  <label htmlFor="option-2">Encrypt communication</label>
                </div>
                <div className="flex items-center space-x-2">
                  <Switch id="option-3" />
                  <label htmlFor="option-3">Process injection</label>
                </div>
                <div className="flex items-center space-x-2">
                  <Switch id="option-4" />
                  <label htmlFor="option-4">Bypass AMSI</label>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-4 items-start gap-4">
              <label htmlFor="advanced" className="text-right">Advanced</label>
              <div className="col-span-3">
                <Textarea placeholder="Custom configuration options" className="h-20" />
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowPayloadGenerator(false)} className="!rounded-button whitespace-nowrap">
              Cancel
            </Button>
            <Button type="submit" className="!rounded-button whitespace-nowrap">
              <i className="fas fa-code mr-2"></i>
              Generate
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      {/* File Transfer Dialog */}
      <Dialog open={showFileTransfer} onOpenChange={setShowFileTransfer}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>File Transfer</DialogTitle>
            <DialogDescription>
              Transfer files to or from the compromised host
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <Tabs defaultValue="upload">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="upload" className="!rounded-button whitespace-nowrap">
                  <i className="fas fa-upload mr-2"></i>
                  Upload to Target
                </TabsTrigger>
                <TabsTrigger value="download" className="!rounded-button whitespace-nowrap">
                  <i className="fas fa-download mr-2"></i>
                  Download from Target
                </TabsTrigger>
              </TabsList>
              <TabsContent value="upload" className="space-y-4 pt-4">
                <div className="grid grid-cols-4 items-center gap-4">
                  <label htmlFor="local-file" className="text-right">Local File</label>
                  <div className="col-span-3 flex">
                    <Input id="local-file" placeholder="Select file..." className="rounded-r-none" />
                    <Button variant="secondary" className="rounded-l-none !rounded-button whitespace-nowrap">Browse</Button>
                  </div>
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                  <label htmlFor="remote-path" className="text-right">Remote Path</label>
                  <Input id="remote-path" placeholder="/path/to/destination" className="col-span-3" />
                </div>
              </TabsContent>
              <TabsContent value="download" className="space-y-4 pt-4">
                <div className="grid grid-cols-4 items-center gap-4">
                  <label htmlFor="remote-file" className="text-right">Remote File</label>
                  <Input id="remote-file" placeholder="/path/to/file" className="col-span-3" />
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                  <label htmlFor="local-path" className="text-right">Local Path</label>
                  <div className="col-span-3 flex">
                    <Input id="local-path" placeholder="Select destination..." className="rounded-r-none" />
                    <Button variant="secondary" className="rounded-l-none !rounded-button whitespace-nowrap">Browse</Button>
                  </div>
                </div>
              </TabsContent>
            </Tabs>
            <div className="grid grid-cols-4 items-center gap-4">
              <label className="text-right">Options</label>
              <div className="col-span-3 space-y-2">
                <div className="flex items-center space-x-2">
                  <Switch id="compress" defaultChecked />
                  <label htmlFor="compress">Compress file</label>
                </div>
                <div className="flex items-center space-x-2">
                  <Switch id="encrypt" defaultChecked />
                  <label htmlFor="encrypt">Encrypt transfer</label>
                </div>
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowFileTransfer(false)} className="!rounded-button whitespace-nowrap">
              Cancel
            </Button>
            <Button type="submit" className="!rounded-button whitespace-nowrap">
              <i className="fas fa-exchange-alt mr-2"></i>
              Transfer
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default C2Framework;