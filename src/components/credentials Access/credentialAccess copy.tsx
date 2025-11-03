import React, { useState, useEffect } from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Progress } from "@/components/ui/progress";
import credentialAccessJson from './credentialAccess.json';

interface Technique {
  id: string;
  name: string;
  description: string;
  difficulty: string;
  risk: string;
  details: string;
  requirements: string;
  mitigation: string;
}

interface Category {
  id: string;
  name: string;
  description: string;
  difficulty: string;
  risk: string;
  details: string;
  techniques: Technique[];
}

interface Tool {
  id: string;
  name: string;
  description: string;
  platforms: string[];
  commands?: Array<{
    id: string;
    name: string;
    description: string;
  }>;
}

interface CredentialAccessData {
  credentialAccessTechniques: {
    windows: Category[];
    linux: Category[];
    macos: Category[];
  };
  tools?: {
    memoryDumping: Tool[];
  };
}

const credentialAccess: React.FC = () => {
  const [activeOS, setActiveOS] = useState<string>("windows");
  const [selectedTechnique, setSelectedTechnique] = useState<string>("");
  const [selectedTool, setSelectedTool] = useState<string>("");
  const [configDialogOpen, setConfigDialogOpen] = useState<boolean>(false);
  const [searchQuery] = useState<string>("");
  const [difficultyFilter] = useState<string>("all");
  const [riskFilter] = useState<string>("all");
  
  const credentialAccessData = credentialAccessJson as CredentialAccessData;
  
  useEffect(() => {
    if (credentialAccessData.credentialAccessTechniques.windows.length > 0 && 
        credentialAccessData.credentialAccessTechniques.windows[0].techniques.length > 0) {
      setSelectedTechnique(credentialAccessData.credentialAccessTechniques.windows[0].techniques[0].id);
    }
  }, []);

  const getTechniquesByOS = (os: string): Category[] => {
    if (!credentialAccessData.credentialAccessTechniques) return [];
    
    switch (os) {
      case "windows":
        return credentialAccessData.credentialAccessTechniques.windows || [];
      case "linux":
        return credentialAccessData.credentialAccessTechniques.linux || [];
      case "macos":
        return credentialAccessData.credentialAccessTechniques.macos || [];
      default:
        return credentialAccessData.credentialAccessTechniques.windows || [];
    }
  };

  const allTechniques = getTechniquesByOS(activeOS).flatMap(category =>
    category.techniques.map(technique => ({
      ...technique,
      category: category.name
    }))
  );

  const filteredTechniques = allTechniques.filter(technique => {
    const matchesSearch = searchQuery === "" ||
      technique.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      technique.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      technique.category.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesDifficulty = difficultyFilter === "all" ||
      technique.difficulty.toLowerCase() === difficultyFilter.toLowerCase();
    
    const matchesRisk = riskFilter === "all" ||
      technique.risk.toLowerCase() === riskFilter.toLowerCase();
    
    return matchesSearch && matchesDifficulty && matchesRisk;
  });

  const selectedTechniqueData = selectedTechnique ?
    allTechniques.find(technique => technique.id === selectedTechnique) : undefined;

  const selectedToolData = selectedTool && credentialAccessData.tools ?
    credentialAccessData.tools.memoryDumping.find(tool => tool.id === selectedTool) : null;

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

  const getDifficultyBadgeColor = (difficulty: string) => {
    switch (difficulty) {
      case "Hard":
        return "bg-purple-100 text-purple-800";
      case "Medium":
        return "bg-blue-100 text-blue-800";
      case "Easy":
        return "bg-green-100 text-green-800";
      default:
        return "bg-slate-100 text-slate-800";
    }
  };

  const handleTechniqueSelect = (techniqueId: string) => {
    setSelectedTechnique(techniqueId);
    setSelectedTool("");
  };

  const handleToolSelect = (toolId: string) => {
    setSelectedTool(toolId);
    setSelectedTechnique("");
  };

  const handleConfigureTechnique = () => {
    setConfigDialogOpen(true);
  };

  const getCompatibleTools = (techniqueCategory: string) => {
    if (techniqueCategory === "Memory Dumping" && credentialAccessData.tools) {
      return credentialAccessData.tools.memoryDumping.filter(tool => tool.platforms.includes(activeOS)) || [];
    }
    return [];
  };

  const getCategoryIcon = (categoryId: string) => {
    switch(categoryId) {
      case "memory-dumping": return "memory";
      case "keylogging": return "keyboard";
      case "browser-credentials": return "globe";
      case "network-sniffing": return "wifi";
      case "credential-files": return "file-alt";
      case "ntlm-attacks": return "shield-alt";
      case "kerberos-attacks": return "ticket-alt";
      case "keychain-access": return "key";
      default: return "lock";
    }
  };

  return (
    <div className="flex h-screen bg-white text-slate-900">
      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="h-16 border-b border-slate-200 flex items-center justify-between px-6">
          <div className="flex items-center">
            <a href="/" data-readdy="true" className="mr-4 text-slate-500 hover:text-slate-700 cursor-pointer">
              <i className="fas fa-arrow-left"></i>
            </a>
            <h1 className="text-xl font-semibold">Credential Access Techniques</h1>
          </div>
        </header>
        <div className="flex-1 overflow-auto p-6">
          <div className="flex gap-6 h-full">
            <div className="w-full flex flex-col">
              {/* OS Selection Tabs */}
              <div className="flex flex-wrap gap-3 mb-6">
                <div
                  className={`px-4 py-3 rounded-lg cursor-pointer transition-colors ${
                    activeOS === "windows" ? 'bg-slate-800 text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                  onClick={() => setActiveOS("windows")}
                >
                  <div className="flex items-center">
                    <i className="fab fa-windows mr-2"></i>
                    <span className="font-medium">Windows</span>
                    <Badge variant="secondary" className="ml-2 bg-slate-100">
                      {getTechniquesByOS("windows").reduce((acc, cat) => acc + cat.techniques.length, 0)}
                    </Badge>
                  </div>
                </div>
                <div
                  className={`px-4 py-3 rounded-lg cursor-pointer transition-colors ${
                    activeOS === "linux" ? 'bg-slate-800 text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                  onClick={() => setActiveOS("linux")}
                >
                  <div className="flex items-center">
                    <i className="fab fa-linux mr-2"></i>
                    <span className="font-medium">Linux</span>
                    <Badge variant="secondary" className="ml-2 bg-slate-100">
                      {getTechniquesByOS("linux").reduce((acc, cat) => acc + cat.techniques.length, 0)}
                    </Badge>
                  </div>
                </div>
                <div
                  className={`px-4 py-3 rounded-lg cursor-pointer transition-colors ${
                    activeOS === "macos" ? 'bg-slate-800 text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                  onClick={() => setActiveOS("macos")}
                >
                  <div className="flex items-center">
                    <i className="fab fa-apple mr-2"></i>
                    <span className="font-medium">macOS</span>
                    <Badge variant="secondary" className="ml-2 bg-slate-100">
                      {getTechniquesByOS("macos").reduce((acc, cat) => acc + cat.techniques.length, 0)}
                    </Badge>
                  </div>
                </div>
              </div>

              {/* Techniques Grid */}
              <div className="grid grid-cols-1 gap-4 overflow-auto pb-6">
                {getTechniquesByOS(activeOS).map((category) => (
                  <Card key={category.id} className="overflow-hidden border border-slate-200 hover:border-slate-300 transition-colors">
                    <CardContent className="p-0">
                      <div className="flex items-stretch">
                        <div className="w-16 bg-slate-800 flex items-center justify-center">
                          <i className={`fas fa-${getCategoryIcon(category.id)} text-2xl text-white`}></i>
                        </div>
                        <div className="flex-1 p-5">
                          <div className="flex justify-between items-start mb-2">
                            <h3 className="text-lg font-semibold">{category.name}</h3>
                            <div className="flex space-x-2">
                              <Badge variant="outline" className={getDifficultyBadgeColor(
                                category.techniques.reduce((acc, tech) => {
                                  const difficultyValues = { "Easy": 1, "Medium": 2, "Hard": 3 };
                                  return Math.max(acc, difficultyValues[tech.difficulty as keyof typeof difficultyValues] || 0);
                                }, 0) === 3 ? "Hard" :
                                category.techniques.reduce((acc, tech) => {
                                  const difficultyValues = { "Easy": 1, "Medium": 2, "Hard": 3 };
                                  return Math.max(acc, difficultyValues[tech.difficulty as keyof typeof difficultyValues] || 0);
                                }, 0) === 2 ? "Medium" : "Easy"
                              )}>
                                {category.techniques.reduce((acc, tech) => {
                                  const difficultyValues = { "Easy": 1, "Medium": 2, "Hard": 3 };
                                  return Math.max(acc, difficultyValues[tech.difficulty as keyof typeof difficultyValues] || 0);
                                }, 0) === 3 ? "Hard" :
                                category.techniques.reduce((acc, tech) => {
                                  const difficultyValues = { "Easy": 1, "Medium": 2, "Hard": 3 };
                                  return Math.max(acc, difficultyValues[tech.difficulty as keyof typeof difficultyValues] || 0);
                                }, 0) === 2 ? "Medium" : "Easy"}
                              </Badge>
                              <Badge variant="outline" className={getRiskBadgeColor(
                                category.techniques.reduce((acc, tech) => {
                                  const riskValues = { "Low": 1, "Medium": 2, "High": 3, "Very High": 4 };
                                  return Math.max(acc, riskValues[tech.risk as keyof typeof riskValues] || 0);
                                }, 0) === 4 ? "Very High" :
                                category.techniques.reduce((acc, tech) => {
                                  const riskValues = { "Low": 1, "Medium": 2, "High": 3, "Very High": 4 };
                                  return Math.max(acc, riskValues[tech.risk as keyof typeof riskValues] || 0);
                                }, 0) === 3 ? "High" :
                                category.techniques.reduce((acc, tech) => {
                                  const riskValues = { "Low": 1, "Medium": 2, "High": 3, "Very High": 4 };
                                  return Math.max(acc, riskValues[tech.risk as keyof typeof riskValues] || 0);
                                }, 0) === 2 ? "Medium" : "Low"
                              )}>
                                {category.techniques.reduce((acc, tech) => {
                                  const riskValues = { "Low": 1, "Medium": 2, "High": 3, "Very High": 4 };
                                  return Math.max(acc, riskValues[tech.risk as keyof typeof riskValues] || 0);
                                }, 0) === 4 ? "Very High" :
                                category.techniques.reduce((acc, tech) => {
                                  const riskValues = { "Low": 1, "Medium": 2, "High": 3, "Very High": 4 };
                                  return Math.max(acc, riskValues[tech.risk as keyof typeof riskValues] || 0);
                                }, 0) === 3 ? "High" :
                                category.techniques.reduce((acc, tech) => {
                                  const riskValues = { "Low": 1, "Medium": 2, "High": 3, "Very High": 4 };
                                  return Math.max(acc, riskValues[tech.risk as keyof typeof riskValues] || 0);
                                }, 0) === 2 ? "Medium" : "Low"}
                              </Badge>
                            </div>
                          </div>
                          <p className="text-slate-600 mb-4">{category.description}</p>
                          <div className="flex justify-between items-center">
                            <div className="flex items-center">
                              <span className="text-xs text-slate-500 mr-2">Techniques:</span>
                              <Badge variant="outline" className="bg-slate-50">
                                {category.techniques.length}
                              </Badge>
                            </div>
                            <div className="flex space-x-2">
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => handleTechniqueSelect(category.techniques[0].id)}
                                className="!rounded-button whitespace-nowrap"
                              >
                                <i className="fas fa-info-circle mr-1"></i> View Techniques
                              </Button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Technique Details Dialog */}
      <Dialog open={configDialogOpen} onOpenChange={setConfigDialogOpen}>
        <DialogContent className="max-w-4xl">
          <DialogHeader>
            <DialogTitle className="text-xl flex items-center">
              <i className={`fas fa-${selectedTechniqueData ? getCategoryIcon(selectedTechniqueData.category) : 'fa-code'} mr-2 text-slate-700`}></i>
              {selectedTechniqueData?.name}
            </DialogTitle>
            <DialogDescription className="text-base text-slate-900 font-medium mt-1">
              {selectedTechniqueData?.description}
            </DialogDescription>
          </DialogHeader>
          <div className="grid grid-cols-3 gap-4 mb-4">
            <div className="flex flex-col">
              <span className="text-sm text-slate-500 mb-1">Difficulty</span>
              <div className="flex items-center">
                <Progress value={selectedTechniqueData ? 
                  selectedTechniqueData.difficulty === "Hard" ? 100 :
                  selectedTechniqueData.difficulty === "Medium" ? 66 :
                  33 : 0} 
                  className="h-2 mr-2 flex-1" 
                />
                <Badge variant="outline" className={`${selectedTechniqueData ? getDifficultyBadgeColor(selectedTechniqueData.difficulty) : ""} w-fit`}>
                  {selectedTechniqueData?.difficulty}
                </Badge>
              </div>
            </div>
            <div className="flex flex-col">
              <span className="text-sm text-slate-500 mb-1">Category</span>
              <span className="font-medium">{selectedTechniqueData?.category}</span>
            </div>
            <div className="flex flex-col">
              <span className="text-sm text-slate-500 mb-1">Risk Level</span>
              <span className="font-medium">{selectedTechniqueData?.risk}</span>
            </div>
          </div>
          <Tabs defaultValue="details">
            <TabsList className="mb-4">
              <TabsTrigger value="details" className="!rounded-button whitespace-nowrap">Details</TabsTrigger>
              <TabsTrigger value="implementation" className="!rounded-button whitespace-nowrap">Implementation</TabsTrigger>
              <TabsTrigger value="configuration" className="!rounded-button whitespace-nowrap">Configuration</TabsTrigger>
              <TabsTrigger value="tools" className="!rounded-button whitespace-nowrap">Tools</TabsTrigger>
            </TabsList>
            <TabsContent value="details">
              <div className="space-y-4">
                <div>
                  <h3 className="text-sm font-medium mb-2">Detailed Description</h3>
                  <p className="text-slate-700">{selectedTechniqueData?.details}</p>
                </div>
                <div>
                  <h3 className="text-sm font-medium mb-2">Requirements</h3>
                  <p className="text-slate-700">{selectedTechniqueData?.requirements}</p>
                </div>
                <div>
                  <h3 className="text-sm font-medium mb-2">Mitigation</h3>
                  <p className="text-slate-700">{selectedTechniqueData?.mitigation}</p>
                </div>
              </div>
            </TabsContent>
            <TabsContent value="implementation">
              <div className="space-y-4">
                <div className="bg-slate-900 text-slate-100 p-4 rounded-md font-mono text-sm overflow-auto max-h-80">
                  <pre>Implementation details will be added here.</pre>
                </div>
                <div className="flex justify-between">
                  <Button variant="outline" className="!rounded-button whitespace-nowrap">
                    <i className="fas fa-copy mr-2"></i> Copy Code
                  </Button>
                  <Button className="!rounded-button whitespace-nowrap">
                    <i className="fas fa-download mr-2"></i> Download Implementation
                  </Button>
                </div>
              </div>
            </TabsContent>
            <TabsContent value="configuration">
              <div className="space-y-4">
                <div>
                  <h3 className="text-sm font-medium mb-2">Configuration Options</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="flex items-center p-3 border rounded-md hover:bg-slate-50 cursor-pointer">
                      <Switch id="option-1" className="mr-2" />
                      <label htmlFor="option-1" className="text-sm font-medium cursor-pointer">Enable Debug Mode</label>
                    </div>
                    <div className="flex items-center p-3 border rounded-md hover:bg-slate-50 cursor-pointer">
                      <Switch id="option-2" className="mr-2" />
                      <label htmlFor="option-2" className="text-sm font-medium cursor-pointer">Enable Logging</label>
                    </div>
                  </div>
                </div>
                <div>
                  <h3 className="text-sm font-medium mb-2">Advanced Settings</h3>
                  <Card>
                    <CardContent className="p-4">
                      <div className="space-y-4">
                        <div className="flex justify-between items-center">
                          <label className="text-sm font-medium">Enable Debug Mode</label>
                          <Switch />
                        </div>
                        <div className="flex justify-between items-center">
                          <label className="text-sm font-medium">Self-Destruct After Execution</label>
                          <Switch />
                        </div>
                        <div className="flex justify-between items-center">
                          <label className="text-sm font-medium">Delay Execution</label>
                          <Switch />
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </TabsContent>
            <TabsContent value="tools">
              <div className="space-y-4">
                <div>
                  <h3 className="text-sm font-medium mb-2">Compatible Tools</h3>
                  <div className="grid grid-cols-2 gap-4">
                    {getCompatibleTools(selectedTechniqueData?.category || "").map((tool) => (
                      <div key={tool.id} className="flex items-center p-3 border rounded-md bg-green-50 border-green-100">
                        <i className="fas fa-tools text-green-500 mr-2"></i>
                        <span className="text-sm font-medium">{tool.name}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </TabsContent>
          </Tabs>
          <DialogFooter className="flex justify-end space-x-2 mt-4">
            <Button variant="outline" onClick={() => setConfigDialogOpen(false)} className="!rounded-button whitespace-nowrap">
              Close
            </Button>
            <Button onClick={() => setConfigDialogOpen(false)} className="!rounded-button whitespace-nowrap">
              Apply Configuration
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default credentialAccess;