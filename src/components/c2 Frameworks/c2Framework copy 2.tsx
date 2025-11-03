import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { Panel, PanelGroup, PanelResizeHandle } from "react-resizable-panels";
import c2FrameworkJson from './c2-framework-json.json';
import Markdown from "../common/markdown";
import WebTerminal from "../Kali-terminal/WebTerminal";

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
  const [activeTab, setActiveTab] = useState("Command Center -1");
  const [showFileTransfer, setShowFileTransfer] = useState<boolean>(false);
  const [showPayloadGenerator, setShowPayloadGenerator] = useState<boolean>(false);
  
  const c2Data = c2FrameworkJson as C2Data;
  const loading = false;
  const error = null;


  const getFrameworkName = (framework: string) => {
    if (!c2Data.c2Frameworks || !c2Data.c2Frameworks[framework]) return framework.charAt(0).toUpperCase() + framework.slice(1);
    return c2Data.c2Frameworks[framework].name;
  };

  const getPayloadTypes = () => {
    return c2Data.payloadTypes || [];
  };

  const getC2Profiles = () => {
    return c2Data.c2Profiles || [];
  };


  const tabNames = [
    "Command Center -1",
    "Command Center -2",
    "Command Center -3",
    "Command Center -4"
  ];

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
    <div className="flex h-full bg-slate-50 text-slate-900 overflow-hidden">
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
        </header>
        {/* Custom Tabs */}
        <div className="bg-white border-b border-slate-200">
          <div className="px-6">
            <div className="flex items-center">
              {tabNames.map((name) => (
                <button
                  key={name}
                  className={`h-12 px-6 rounded-t-md font-semibold ${
                    activeTab === name ? "bg-slate-100 text-blue-600" : "text-slate-600"
                  }`}
                  onClick={() => setActiveTab(name)}
                >
                  {name}
                </button>
              ))}
            </div>
          </div>
        </div>
        {/* Main Content Area with Resizable Panels */}
        <div className="flex-1 flex bg-slate-50">
          <PanelGroup direction="horizontal">
            <Panel defaultSize={25} minSize={20}>
              <div className=" bg-white border-r border-slate-200 p-4">
                <h2 className="text-xl font-semibold mb-4">Control Panel</h2>
                <div className="space-y-4">
                  <Markdown />
                </div>
              </div>
            </Panel>

            <PanelResizeHandle className="w-1 bg-slate-200 hover:bg-slate-300 transition-colors" />
            <Panel defaultSize={75}>
              <div className="h-full p-0">
                <PanelGroup direction="vertical">
                  <Panel defaultSize={80}>
                    <div className="grid grid-cols-2 gap-4 h-full">
                      {activeTab === "Command Center -1" && (
                        <>
                          <div className="bg-white rounded-lg shadow-sm">
                            <WebTerminal />
                          </div>
                          <div className="bg-white rounded-lg shadow-sm">
                            {/* <WebTerminal /> */}
                          </div>
                        </>
                      )}
                      {activeTab === "Command Center -2" && (
                        <>
                          <div className="bg-white rounded-lg shadow-sm">
                            <WebTerminal />
                          </div>
                          <div className="bg-white rounded-lg shadow-sm">
                            <WebTerminal />
                          </div>
                        </>
                      )}
                      {activeTab === "Command Center -3" && (
                        <>
                          <div className="bg-white rounded-lg shadow-sm">
                            <WebTerminal />
                          </div>
                          <div className="bg-white rounded-lg shadow-sm">
                            <WebTerminal />
                          </div>
                        </>
                      )}
                      {activeTab === "Command Center -4" && (
                        <>
                          <div className="bg-white rounded-lg shadow-sm">
                            <WebTerminal />
                          </div>
                          <div className="bg-white rounded-lg shadow-sm">
                            <WebTerminal />
                          </div>
                        </>
                      )}
                    </div>
                  </Panel>
                  <PanelResizeHandle className="h-1 bg-slate-200 hover:bg-slate-300 transition-colors" />
                  <Panel defaultSize={100}>
                    <div className="bg-white rounded-lg shadow-sm h-full">
                      {activeTab === "Command Center -1" && <WebTerminal />}
                      {activeTab === "Command Center -2" && <WebTerminal />}
                      {activeTab === "Command Center -3" && <WebTerminal />}
                      {activeTab === "Command Center -4" && <WebTerminal />}
                    </div>
                  </Panel>
                </PanelGroup>
              </div>
            </Panel>
          </PanelGroup>
        </div>
      </div>
      {/* Payload Generator Dialog */}
      <Dialog open={showPayloadGenerator} onOpenChange={setShowPayloadGenerator}>
        <DialogContent className="sm:max-w-[600px]">
          <DialogHeader>
            <DialogTitle>Generate Payload</DialogTitle>
            <DialogDescription>
              Create a custom payload for the {getFrameworkName(activeTab)} framework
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