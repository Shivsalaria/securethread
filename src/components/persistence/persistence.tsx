import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Checkbox } from "@/components/ui/checkbox";
import { Switch } from "@/components/ui/switch";
import persistenceMethodsData from './persistence-methods-json.json';
import ScrollToTop from '../common/ScrollToTop';


interface PersistenceMethod {
  id: string;
  name: string;
  description: string;
  privileges: string;
  risk: string;
  details?: string;
  implementation?: string;
  configOptions?: Array<{
    name: string;
    type: string;
    default?: string | boolean;
    options?: string[];
  }>;
}

interface PersistenceMethodsData {
  persistenceMethods: {
    windows: PersistenceMethod[];
    linux: PersistenceMethod[];
    macos: PersistenceMethod[];
  };
  metadata: {
    version: string;
    created: string;
    author: string;
    description: string;
  };
}

const typedPersistenceData = persistenceMethodsData as PersistenceMethodsData;

const App: React.FC = () => {
  const [activeOS, setActiveOS] = useState<string>("windows");
  const [selectedMethod, setSelectedMethod] = useState<string>("");
  const [configDialogOpen, setConfigDialogOpen] = useState<boolean>(false);
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [privilegeFilter, setPrivilegeFilter] = useState<string>("all");
  const [riskFilter, setRiskFilter] = useState<string>("all");

  // Set default selected method if available
  if (typedPersistenceData.persistenceMethods.windows.length > 0 && !selectedMethod) {
    setSelectedMethod(typedPersistenceData.persistenceMethods.windows[0].id);
  }

  const getMethodsByOS = (os: string): PersistenceMethod[] => {
    switch (os) {
      case "windows":
        return typedPersistenceData.persistenceMethods.windows;
      case "linux":
        return typedPersistenceData.persistenceMethods.linux;
      case "macos":
        return typedPersistenceData.persistenceMethods.macos;
      default:
        return typedPersistenceData.persistenceMethods.windows;
    }
  };

  const filteredMethods = getMethodsByOS(activeOS).filter((method: PersistenceMethod) => {
    const matchesSearch = searchQuery === "" ||
      method.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      method.description.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesPrivilege = privilegeFilter === "all" ||
      method.privileges.toLowerCase().includes(privilegeFilter.toLowerCase());

    const matchesRisk = riskFilter === "all" ||
      method.risk.toLowerCase().includes(riskFilter.toLowerCase());

    return matchesSearch && matchesPrivilege && matchesRisk;
  });

  const selectedMethodData = getMethodsByOS(activeOS).find(method => method.id === selectedMethod);

  const getRiskBadgeColor = (risk: string) => {
    switch (risk) {
      case "Very High":
        return "bg-red-100 text-red-800";
      case "High":
        return "bg-orange-100 text-orange-800";
      case "Medium":
        return "bg-yellow-100 text-yellow-800";
      case "Low":
        return "bg-green-100 text-green-800";
      default:
        return "bg-slate-100 text-slate-800";
    }
  };

  const getPrivilegeBadgeColor = (privilege: string) => {
    if (privilege.includes("Admin") || privilege.includes("Root")) {
      return "bg-purple-100 text-purple-800";
    }
    return "bg-blue-100 text-blue-800";
  };

  const handleMethodSelect = (methodId: string) => {
    setSelectedMethod(methodId);
  };

  const handleConfigureMethod = () => {
    setConfigDialogOpen(true);
  };

  const getMethodIcon = (methodId: string) => {
    if (methodId.includes("registry")) return "cog";
    if (methodId.includes("scheduled") || methodId.includes("cron")) return "clock";
    if (methodId.includes("service")) return "server";
    if (methodId.includes("startup")) return "play";
    if (methodId.includes("wmi")) return "bolt";
    if (methodId.includes("dll") || methodId.includes("dylib")) return "file-code";
    if (methodId.includes("kernel")) return "microchip";
    if (methodId.includes("ssh")) return "key";
    if (methodId.includes("bash")) return "terminal";
    if (methodId.includes("launch")) return "rocket";
    return "sync";
  };

  return (
    <div id="persistence-methods" className="flex h-screen bg-slate-50 text-slate-900">
      <ScrollToTop targetId="persistence-methods" />
      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="h-16 border-b border-slate-200 flex items-center justify-between px-6">
          <div className="flex items-center">
            <a
              href="/"
              data-readdy="true"
              className="mr-4 text-slate-500 hover:text-slate-700 cursor-pointer"
            >
              <i className="fas fa-arrow-left"></i>
            </a>
            <h1 className="text-xl font-semibold">Persistence Methods</h1>
          </div>
        </header>
        {/* Content */}
        <div className="flex-1 overflow-auto p-6">
          {/* OS Selection Tabs */}
          <Tabs defaultValue="windows" value={activeOS} onValueChange={setActiveOS} className="mb-6">
            <TabsList className="grid grid-cols-3 w-[400px]">
              <TabsTrigger value="windows" className="!rounded-button whitespace-nowrap">
                <i className="fab fa-windows mr-2"></i>
                Windows
              </TabsTrigger>
              <TabsTrigger value="linux" className="!rounded-button whitespace-nowrap">
                <i className="fab fa-linux mr-2"></i>
                Linux
              </TabsTrigger>
              <TabsTrigger value="macos" className="!rounded-button whitespace-nowrap">
                <i className="fab fa-apple mr-2"></i>
                macOS
              </TabsTrigger>
            </TabsList>
          </Tabs>
          <div className="flex gap-6 h-full">
            {/* Left Panel - Methods List */}
            <div className="w-3/5 flex flex-col">
              {/* Search and Filters */}
              <Card className="mb-6">
                <CardContent className="p-4">
                  <div className="flex flex-col space-y-4">
                    <div className="flex items-center space-x-4">
                      <div className="relative flex-1">
                        <Input
                          placeholder="Search persistence methods..."
                          className="pl-10"
                          value={searchQuery}
                          onChange={(e) => setSearchQuery(e.target.value)}
                        />
                        <i className="fas fa-search absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400"></i>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium mb-2">Required Privileges</label>
                        <Select value={privilegeFilter} onValueChange={setPrivilegeFilter}>
                          <SelectTrigger>
                            <SelectValue placeholder="All Privileges" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="all">All Privileges</SelectItem>
                            <SelectItem value="user">User Privileges</SelectItem>
                            <SelectItem value="admin">Admin Privileges</SelectItem>
                            <SelectItem value="root">Root Privileges</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-2">Detection Risk</label>
                        <Select value={riskFilter} onValueChange={setRiskFilter}>
                          <SelectTrigger>
                            <SelectValue placeholder="All Risks" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="all">All Risks</SelectItem>
                            <SelectItem value="low">Low Risk</SelectItem>
                            <SelectItem value="medium">Medium Risk</SelectItem>
                            <SelectItem value="high">High Risk</SelectItem>
                            <SelectItem value="very high">Very High Risk</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
              {/* Methods List */}
              <div className="grid grid-cols-1 gap-4 overflow-auto pb-6">
                {filteredMethods.length > 0 ? (
                  filteredMethods.map((method) => (
                    <Card
                      key={method.id}
                      className={`overflow-hidden border ${selectedMethod === method.id ? 'border-blue-400 ring-2 ring-blue-200' : 'border-slate-200'} hover:border-slate-300 transition-colors cursor-pointer h-[150px]`}
                      onClick={() => handleMethodSelect(method.id)}
                    >
                      <CardContent className="p-0">
                        <div className="flex items-stretch">
                          <div className="w-16 bg-slate-800 flex items-center justify-center">
                            <i className={`fas fa-${getMethodIcon(method.id)} text-2xl text-white`}></i>
                          </div>
                          <div className="flex-1 p-5">
                            <div className="flex justify-between items-start mb-2">
                              <h3 className="text-lg font-semibold">{method.name}</h3>
                              <div className="flex space-x-2">
                                <Badge variant="outline" className={getPrivilegeBadgeColor(method.privileges)}>
                                  {method.privileges} Privileges
                                </Badge>
                                <Badge variant="outline" className={getRiskBadgeColor(method.risk)}>
                                  {method.risk} Risk
                                </Badge>
                              </div>
                            </div>
                            <p className="text-slate-600 mb-4">{method.description}</p>
                            <div className="flex justify-end">
                              <Button
                                size="sm"
                                className="!rounded-button whitespace-nowrap"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleMethodSelect(method.id);
                                  handleConfigureMethod();
                                }}
                              >
                                <i className="fas fa-cog mr-1"></i> Use Method
                              </Button>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))
                ) : (
                  <div className="flex flex-col items-center justify-center p-8 bg-slate-50 rounded-lg">
                    <i className="fas fa-search text-3xl text-slate-400 mb-3"></i>
                    <p className="text-slate-600 mb-2">No persistence methods found</p>
                    <Button
                      variant="outline"
                      onClick={() => {
                        setSearchQuery("");
                        setPrivilegeFilter("all");
                        setRiskFilter("all");
                      }}
                      className="mt-2 !rounded-button whitespace-nowrap"
                    >
                      Clear Filters
                    </Button>
                  </div>
                )}
              </div>
            </div>
            {/* Right Panel - Configuration */}
            <div className="w-2/5">
              <Card className="sticky top-6">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <i className={`fas fa-${selectedMethodData ? getMethodIcon(selectedMethodData.id) : 'sync'} mr-2 text-slate-700`}></i>
                    Configuration: {selectedMethodData?.name || "Select a Method"}
                  </CardTitle>
                  <CardDescription>
                    {selectedMethodData?.description || "Choose a persistence method from the list to configure it"}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  {selectedMethodData ? (
                    <div className="space-y-6">
                      <div>
                        <label className="block text-sm font-medium mb-2">Method Details</label>
                        <p className="text-sm text-slate-600 bg-slate-50 p-3 rounded-md">
                          {selectedMethodData.details}
                        </p>
                      </div>
                      <Separator />
                      <div>
                        <label className="block text-sm font-medium mb-2">Implementation Preview</label>
                        <div className="bg-slate-900 text-slate-100 p-4 rounded-md font-mono text-sm overflow-auto max-h-40">
                          <pre>{selectedMethodData.implementation}</pre>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="flex flex-col items-center justify-center py-12 text-slate-500">
                      <i className="fas fa-sync fa-2x mb-4"></i>
                      <p>Select a persistence method from the list to configure it</p>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
      {/* Configuration Dialog */}
      <Dialog open={configDialogOpen} onOpenChange={setConfigDialogOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle className="text-xl flex items-center">
              <i className={`fas fa-${selectedMethodData ? getMethodIcon(selectedMethodData.id) : 'sync'} mr-2 text-slate-700`}></i>
              Configure {selectedMethodData?.name}
            </DialogTitle>
            <DialogDescription className="text-base text-slate-600 mt-1">
              Customize the settings for this persistence method
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-6 my-4">
            {selectedMethodData?.configOptions?.map((option, index) => (
              <div key={index}>
                <label className="block text-sm font-medium mb-2">{option.name}</label>
                {option.type === "text" && (
                  <Input defaultValue={option.default?.toString()} />
                )}
                {option.type === "select" && (
                  <Select defaultValue={option.options?.[0]}>
                    <SelectTrigger>
                      <SelectValue placeholder={`Select ${option.name}`} />
                    </SelectTrigger>
                    <SelectContent>
                      {option.options?.map((opt, idx) => (
                        <SelectItem key={idx} value={opt}>{opt}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                )}
                {option.type === "checkbox" && (
                  <div className="flex items-center space-x-2">
                    <Checkbox id={`dialog-option-${index}`} defaultChecked={option.default as boolean} />
                    <label htmlFor={`dialog-option-${index}`} className="text-sm text-slate-600 cursor-pointer">
                      Enable {option.name}
                    </label>
                  </div>
                )}
              </div>
            ))}
            <div>
              <label className="block text-sm font-medium mb-2">Advanced Options</label>
              <Card>
                <CardContent className="p-4">
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <div>
                        <p className="text-sm font-medium">Execution Delay</p>
                        <p className="text-xs text-slate-500">Add random delay before execution</p>
                      </div>
                      <Switch />
                    </div>
                    <Separator />
                    <div className="flex justify-between items-center">
                      <div>
                        <p className="text-sm font-medium">Self-Deletion</p>
                        <p className="text-xs text-slate-500">Remove installation artifacts after setup</p>
                      </div>
                      <Switch defaultChecked />
                    </div>
                    <Separator />
                    <div className="flex justify-between items-center">
                      <div>
                        <p className="text-sm font-medium">Backup Original</p>
                        <p className="text-xs text-slate-500">Create backup of modified files</p>
                      </div>
                      <Switch defaultChecked />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
          <DialogFooter className="flex justify-between items-center">
            <Button variant="outline" className="!rounded-button whitespace-nowrap">
              <i className="fas fa-code mr-2"></i> Preview Script
            </Button>
            <div className="flex space-x-2">
              <Button variant="outline" onClick={() => setConfigDialogOpen(false)} className="!rounded-button whitespace-nowrap">
                Cancel
              </Button>
              <Button onClick={() => setConfigDialogOpen(false)} className="!rounded-button whitespace-nowrap">
                <i className="fas fa-check mr-2"></i> Apply Configuration
              </Button>
            </div>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default App;