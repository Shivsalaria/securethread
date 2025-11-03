// import React, { useState, useEffect } from 'react';
// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
// import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
// import { Badge } from "@/components/ui/badge";
// import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select";
// import { Switch } from "@/components/ui/switch";
// import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
// import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";
// import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
// import { Progress } from "@/components/ui/progress";
// import credentialAccessJson from './credentialAccess.json';

// interface Technique {
//   id: string;
//   name: string;
//   description: string;
//   difficulty: string;
//   risk: string;
//   details: string;
//   requirements: string;
//   mitigation: string;
// }

// interface Category {
//   id: string;
//   name: string;
//   description: string;
//   difficulty: string;
//   risk: string;
//   details: string;
//   techniques: Technique[];
// }

// interface Tool {
//   id: string;
//   name: string;
//   description: string;
//   platforms: string[];
//   commands?: Array<{
//     id: string;
//     name: string;
//     description: string;
//   }>;
// }

// interface CredentialAccessData {
//   credentialAccessTechniques: {
//     windows: Category[];
//     linux: Category[];
//     macos: Category[];
//   };
//   tools?: {
//     memoryDumping: Tool[];
//   };
// }

// const credentialAccess: React.FC = () => {
//   const [activeOS, setActiveOS] = useState<string>("windows");
//   const [selectedTechnique, setSelectedTechnique] = useState<string>("");
//   const [selectedTool, setSelectedTool] = useState<string>("");
//   const [configDialogOpen, setConfigDialogOpen] = useState<boolean>(false);
//   const [searchQuery] = useState<string>("");
//   const [difficultyFilter] = useState<string>("all");
//   const [riskFilter] = useState<string>("all");
  
//   const credentialAccessData = credentialAccessJson as CredentialAccessData;
  
//   useEffect(() => {
//     if (credentialAccessData.credentialAccessTechniques.windows.length > 0 && 
//         credentialAccessData.credentialAccessTechniques.windows[0].techniques.length > 0) {
//       setSelectedTechnique(credentialAccessData.credentialAccessTechniques.windows[0].techniques[0].id);
//     }
//   }, []);

//   const getTechniquesByOS = (os: string): Category[] => {
//     if (!credentialAccessData.credentialAccessTechniques) return [];
    
//     switch (os) {
//       case "windows":
//         return credentialAccessData.credentialAccessTechniques.windows || [];
//       case "linux":
//         return credentialAccessData.credentialAccessTechniques.linux || [];
//       case "macos":
//         return credentialAccessData.credentialAccessTechniques.macos || [];
//       default:
//         return credentialAccessData.credentialAccessTechniques.windows || [];
//     }
//   };

//   const allTechniques = getTechniquesByOS(activeOS).flatMap(category =>
//     category.techniques.map(technique => ({
//       ...technique,
//       category: category.name
//     }))
//   );

//   const filteredTechniques = allTechniques.filter(technique => {
//     const matchesSearch = searchQuery === "" ||
//       technique.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
//       technique.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
//       technique.category.toLowerCase().includes(searchQuery.toLowerCase());
    
//     const matchesDifficulty = difficultyFilter === "all" ||
//       technique.difficulty.toLowerCase() === difficultyFilter.toLowerCase();
    
//     const matchesRisk = riskFilter === "all" ||
//       technique.risk.toLowerCase() === riskFilter.toLowerCase();
    
//     return matchesSearch && matchesDifficulty && matchesRisk;
//   });

//   const selectedTechniqueData = selectedTechnique ?
//     allTechniques.find(technique => technique.id === selectedTechnique) : undefined;

//   const selectedToolData = selectedTool && credentialAccessData.tools ?
//     credentialAccessData.tools.memoryDumping.find(tool => tool.id === selectedTool) : null;

//   const getRiskBadgeColor = (risk: string) => {
//     switch (risk) {
//       case "Very High":
//         return "bg-red-100 text-red-800";
//       case "High":
//         return "bg-orange-100 text-orange-800";
//       case "Medium":
//         return "bg-yellow-100 text-yellow-800";
//       case "Low":
//         return "bg-green-100 text-green-800";
//       default:
//         return "bg-slate-100 text-slate-800";
//     }
//   };

//   const getDifficultyBadgeColor = (difficulty: string) => {
//     switch (difficulty) {
//       case "Hard":
//         return "bg-purple-100 text-purple-800";
//       case "Medium":
//         return "bg-blue-100 text-blue-800";
//       case "Easy":
//         return "bg-green-100 text-green-800";
//       default:
//         return "bg-slate-100 text-slate-800";
//     }
//   };

//   const handleTechniqueSelect = (techniqueId: string) => {
//     setSelectedTechnique(techniqueId);
//     setSelectedTool("");
//   };

//   const handleToolSelect = (toolId: string) => {
//     setSelectedTool(toolId);
//     setSelectedTechnique("");
//   };

//   const handleConfigureTechnique = () => {
//     setConfigDialogOpen(true);
//   };

//   const getCompatibleTools = (techniqueCategory: string) => {
//     if (techniqueCategory === "Memory Dumping" && credentialAccessData.tools) {
//       return credentialAccessData.tools.memoryDumping.filter(tool => tool.platforms.includes(activeOS)) || [];
//     }
//     return [];
//   };

//   const getCategoryIcon = (categoryId: string) => {
//     switch(categoryId) {
//       case "memory-dumping": return "memory";
//       case "keylogging": return "keyboard";
//       case "browser-credentials": return "globe";
//       case "network-sniffing": return "wifi";
//       case "credential-files": return "file-alt";
//       case "ntlm-attacks": return "shield-alt";
//       case "kerberos-attacks": return "ticket-alt";
//       case "keychain-access": return "key";
//       default: return "lock";
//     }
//   };

//   return (
//     <div className="flex h-screen bg-white text-slate-900">
//       <div className="flex-1 flex flex-col overflow-hidden">
//         <header className="h-16 border-b border-slate-200 flex items-center justify-between px-6">
//           <div className="flex items-center">
//             <a href="/" data-readdy="true" className="mr-4 text-slate-500 hover:text-slate-700 cursor-pointer">
//               <i className="fas fa-arrow-left"></i>
//             </a>
//             <h1 className="text-xl font-semibold">Credential Access Techniques</h1>
//           </div>
//         </header>
//         <div className="flex-1 overflow-auto p-6">
//           <div className="flex gap-6 h-full">
//             <div className="w-full flex flex-col">
//               {/* OS Selection Tabs */}
//               <div className="flex flex-wrap gap-3 mb-6">
//                 <div
//                   className={`px-4 py-3 rounded-lg cursor-pointer transition-colors ${
//                     activeOS === "windows" ? 'bg-slate-800 text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
//                   }`}
//                   onClick={() => setActiveOS("windows")}
//                 >
//                   <div className="flex items-center">
//                     <i className="fab fa-windows mr-2"></i>
//                     <span className="font-medium">Windows</span>
//                     <Badge variant="secondary" className="ml-2 bg-slate-100">
//                       {getTechniquesByOS("windows").reduce((acc, cat) => acc + cat.techniques.length, 0)}
//                     </Badge>
//                   </div>
//                 </div>
//                 <div
//                   className={`px-4 py-3 rounded-lg cursor-pointer transition-colors ${
//                     activeOS === "linux" ? 'bg-slate-800 text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
//                   }`}
//                   onClick={() => setActiveOS("linux")}
//                 >
//                   <div className="flex items-center">
//                     <i className="fab fa-linux mr-2"></i>
//                     <span className="font-medium">Linux</span>
//                     <Badge variant="secondary" className="ml-2 bg-slate-100">
//                       {getTechniquesByOS("linux").reduce((acc, cat) => acc + cat.techniques.length, 0)}
//                     </Badge>
//                   </div>
//                 </div>
//                 <div
//                   className={`px-4 py-3 rounded-lg cursor-pointer transition-colors ${
//                     activeOS === "macos" ? 'bg-slate-800 text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
//                   }`}
//                   onClick={() => setActiveOS("macos")}
//                 >
//                   <div className="flex items-center">
//                     <i className="fab fa-apple mr-2"></i>
//                     <span className="font-medium">macOS</span>
//                     <Badge variant="secondary" className="ml-2 bg-slate-100">
//                       {getTechniquesByOS("macos").reduce((acc, cat) => acc + cat.techniques.length, 0)}
//                     </Badge>
//                   </div>
//                 </div>
//               </div>

//               {/* Techniques Grid */}
//               <div className="grid grid-cols-1 gap-4 overflow-auto pb-6">
//                 {getTechniquesByOS(activeOS).map((category) => (
//                   <Card key={category.id} className="overflow-hidden border border-slate-200 hover:border-slate-300 transition-colors h-[200px]">
//                     <CardContent className="p-0">
//                       <div className="flex items-stretch">
//                         <div className="w-16 bg-slate-800 flex items-center justify-center">
//                           <i className={`fas fa-${getCategoryIcon(category.id)} text-2xl text-white`}></i>
//                         </div>
//                         <div className="flex-1 p-5">
//                           <div className="flex justify-between items-start mb-2">
//                             <h3 className="text-lg font-semibold">{category.name}</h3>
//                             <div className="flex space-x-2">
//                               <Badge variant="outline" className={getDifficultyBadgeColor(
//                                 category.techniques.reduce((acc, tech) => {
//                                   const difficultyValues = { "Easy": 1, "Medium": 2, "Hard": 3 };
//                                   return Math.max(acc, difficultyValues[tech.difficulty as keyof typeof difficultyValues] || 0);
//                                 }, 0) === 3 ? "Hard" :
//                                 category.techniques.reduce((acc, tech) => {
//                                   const difficultyValues = { "Easy": 1, "Medium": 2, "Hard": 3 };
//                                   return Math.max(acc, difficultyValues[tech.difficulty as keyof typeof difficultyValues] || 0);
//                                 }, 0) === 2 ? "Medium" : "Easy"
//                               )}>
//                                 {category.techniques.reduce((acc, tech) => {
//                                   const difficultyValues = { "Easy": 1, "Medium": 2, "Hard": 3 };
//                                   return Math.max(acc, difficultyValues[tech.difficulty as keyof typeof difficultyValues] || 0);
//                                 }, 0) === 3 ? "Hard" :
//                                 category.techniques.reduce((acc, tech) => {
//                                   const difficultyValues = { "Easy": 1, "Medium": 2, "Hard": 3 };
//                                   return Math.max(acc, difficultyValues[tech.difficulty as keyof typeof difficultyValues] || 0);
//                                 }, 0) === 2 ? "Medium" : "Easy"}
//                               </Badge>
//                               <Badge variant="outline" className={getRiskBadgeColor(
//                                 category.techniques.reduce((acc, tech) => {
//                                   const riskValues = { "Low": 1, "Medium": 2, "High": 3, "Very High": 4 };
//                                   return Math.max(acc, riskValues[tech.risk as keyof typeof riskValues] || 0);
//                                 }, 0) === 4 ? "Very High" :
//                                 category.techniques.reduce((acc, tech) => {
//                                   const riskValues = { "Low": 1, "Medium": 2, "High": 3, "Very High": 4 };
//                                   return Math.max(acc, riskValues[tech.risk as keyof typeof riskValues] || 0);
//                                 }, 0) === 3 ? "High" :
//                                 category.techniques.reduce((acc, tech) => {
//                                   const riskValues = { "Low": 1, "Medium": 2, "High": 3, "Very High": 4 };
//                                   return Math.max(acc, riskValues[tech.risk as keyof typeof riskValues] || 0);
//                                 }, 0) === 2 ? "Medium" : "Low"
//                               )}>
//                                 {category.techniques.reduce((acc, tech) => {
//                                   const riskValues = { "Low": 1, "Medium": 2, "High": 3, "Very High": 4 };
//                                   return Math.max(acc, riskValues[tech.risk as keyof typeof riskValues] || 0);
//                                 }, 0) === 4 ? "Very High" :
//                                 category.techniques.reduce((acc, tech) => {
//                                   const riskValues = { "Low": 1, "Medium": 2, "High": 3, "Very High": 4 };
//                                   return Math.max(acc, riskValues[tech.risk as keyof typeof riskValues] || 0);
//                                 }, 0) === 3 ? "High" :
//                                 category.techniques.reduce((acc, tech) => {
//                                   const riskValues = { "Low": 1, "Medium": 2, "High": 3, "Very High": 4 };
//                                   return Math.max(acc, riskValues[tech.risk as keyof typeof riskValues] || 0);
//                                 }, 0) === 2 ? "Medium" : "Low"}
//                               </Badge>
//                             </div>
//                           </div>
//                           <p className="text-slate-600 mb-4">{category.description}</p>
//                           <div className="flex justify-between items-center">
//                             <div className="flex items-center">
//                               <span className="text-xs text-slate-500 mr-2">Techniques:</span>
//                               <Badge variant="outline" className="bg-slate-50">
//                                 {category.techniques.length}
//                               </Badge>
//                             </div>
//                             <div className="flex space-x-2">
//                               <Button
//                                 variant="outline"
//                                 size="sm"
//                                 onClick={() => handleTechniqueSelect(category.techniques[0].id)}
//                                 className="!rounded-button whitespace-nowrap"
//                               >
//                                 <i className="fas fa-info-circle mr-1"></i> View Techniques
//                               </Button>
//                             </div>
//                           </div>
//                         </div>
//                       </div>
//                     </CardContent>
//                   </Card>
//                 ))}
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Technique Details Dialog */}
//       <Dialog open={configDialogOpen} onOpenChange={setConfigDialogOpen}>
//         <DialogContent className="max-w-4xl">
//           <DialogHeader>
//             <DialogTitle className="text-xl flex items-center">
//               <i className={`fas fa-${selectedTechniqueData ? getCategoryIcon(selectedTechniqueData.category) : 'fa-code'} mr-2 text-slate-700`}></i>
//               {selectedTechniqueData?.name}
//             </DialogTitle>
//             <DialogDescription className="text-base text-slate-900 font-medium mt-1">
//               {selectedTechniqueData?.description}
//             </DialogDescription>
//           </DialogHeader>
//           <div className="grid grid-cols-3 gap-4 mb-4">
//             <div className="flex flex-col">
//               <span className="text-sm text-slate-500 mb-1">Difficulty</span>
//               <div className="flex items-center">
//                 <Progress value={selectedTechniqueData ? 
//                   selectedTechniqueData.difficulty === "Hard" ? 100 :
//                   selectedTechniqueData.difficulty === "Medium" ? 66 :
//                   33 : 0} 
//                   className="h-2 mr-2 flex-1" 
//                 />
//                 <Badge variant="outline" className={`${selectedTechniqueData ? getDifficultyBadgeColor(selectedTechniqueData.difficulty) : ""} w-fit`}>
//                   {selectedTechniqueData?.difficulty}
//                 </Badge>
//               </div>
//             </div>
//             <div className="flex flex-col">
//               <span className="text-sm text-slate-500 mb-1">Category</span>
//               <span className="font-medium">{selectedTechniqueData?.category}</span>
//             </div>
//             <div className="flex flex-col">
//               <span className="text-sm text-slate-500 mb-1">Risk Level</span>
//               <span className="font-medium">{selectedTechniqueData?.risk}</span>
//             </div>
//           </div>
//           <Tabs defaultValue="details">
//             <TabsList className="mb-4">
//               <TabsTrigger value="details" className="!rounded-button whitespace-nowrap">Details</TabsTrigger>
//               <TabsTrigger value="implementation" className="!rounded-button whitespace-nowrap">Implementation</TabsTrigger>
//               <TabsTrigger value="configuration" className="!rounded-button whitespace-nowrap">Configuration</TabsTrigger>
//               <TabsTrigger value="tools" className="!rounded-button whitespace-nowrap">Tools</TabsTrigger>
//             </TabsList>
//             <TabsContent value="details">
//               <div className="space-y-4">
//                 <div>
//                   <h3 className="text-sm font-medium mb-2">Detailed Description</h3>
//                   <p className="text-slate-700">{selectedTechniqueData?.details}</p>
//                 </div>
//                 <div>
//                   <h3 className="text-sm font-medium mb-2">Requirements</h3>
//                   <p className="text-slate-700">{selectedTechniqueData?.requirements}</p>
//                 </div>
//                 <div>
//                   <h3 className="text-sm font-medium mb-2">Mitigation</h3>
//                   <p className="text-slate-700">{selectedTechniqueData?.mitigation}</p>
//                 </div>
//               </div>
//             </TabsContent>
//             <TabsContent value="implementation">
//               <div className="space-y-4">
//                 <div className="bg-slate-900 text-slate-100 p-4 rounded-md font-mono text-sm overflow-auto max-h-80">
//                   <pre>Implementation details will be added here.</pre>
//                 </div>
//                 <div className="flex justify-between">
//                   <Button variant="outline" className="!rounded-button whitespace-nowrap">
//                     <i className="fas fa-copy mr-2"></i> Copy Code
//                   </Button>
//                   <Button className="!rounded-button whitespace-nowrap">
//                     <i className="fas fa-download mr-2"></i> Download Implementation
//                   </Button>
//                 </div>
//               </div>
//             </TabsContent>
//             <TabsContent value="configuration">
//               <div className="space-y-4">
//                 <div>
//                   <h3 className="text-sm font-medium mb-2">Configuration Options</h3>
//                   <div className="grid grid-cols-2 gap-4">
//                     <div className="flex items-center p-3 border rounded-md hover:bg-slate-50 cursor-pointer">
//                       <Switch id="option-1" className="mr-2" />
//                       <label htmlFor="option-1" className="text-sm font-medium cursor-pointer">Enable Debug Mode</label>
//                     </div>
//                     <div className="flex items-center p-3 border rounded-md hover:bg-slate-50 cursor-pointer">
//                       <Switch id="option-2" className="mr-2" />
//                       <label htmlFor="option-2" className="text-sm font-medium cursor-pointer">Enable Logging</label>
//                     </div>
//                   </div>
//                 </div>
//                 <div>
//                   <h3 className="text-sm font-medium mb-2">Advanced Settings</h3>
//                   <Card>
//                     <CardContent className="p-4">
//                       <div className="space-y-4">
//                         <div className="flex justify-between items-center">
//                           <label className="text-sm font-medium">Enable Debug Mode</label>
//                           <Switch />
//                         </div>
//                         <div className="flex justify-between items-center">
//                           <label className="text-sm font-medium">Self-Destruct After Execution</label>
//                           <Switch />
//                         </div>
//                         <div className="flex justify-between items-center">
//                           <label className="text-sm font-medium">Delay Execution</label>
//                           <Switch />
//                         </div>
//                       </div>
//                     </CardContent>
//                   </Card>
//                 </div>
//               </div>
//             </TabsContent>
//             <TabsContent value="tools">
//               <div className="space-y-4">
//                 <div>
//                   <h3 className="text-sm font-medium mb-2">Compatible Tools</h3>
//                   <div className="grid grid-cols-2 gap-4">
//                     {getCompatibleTools(selectedTechniqueData?.category || "").map((tool) => (
//                       <div key={tool.id} className="flex items-center p-3 border rounded-md bg-green-50 border-green-100">
//                         <i className="fas fa-tools text-green-500 mr-2"></i>
//                         <span className="text-sm font-medium">{tool.name}</span>
//                       </div>
//                     ))}
//                   </div>
//                 </div>
//               </div>
//             </TabsContent>
//           </Tabs>
//           <DialogFooter className="flex justify-end space-x-2 mt-4">
//             <Button variant="outline" onClick={() => setConfigDialogOpen(false)} className="!rounded-button whitespace-nowrap">
//               Close
//             </Button>
//             <Button onClick={() => setConfigDialogOpen(false)} className="!rounded-button whitespace-nowrap">
//               Apply Configuration
//             </Button>
//           </DialogFooter>
//         </DialogContent>
//       </Dialog>
//     </div>
//   );
// };

// export default credentialAccess;


import React, { useState, useEffect } from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import credentialAccessJson from './credentialAccess.json';
import ScrollToTop from '../common/ScrollToTop';

const credentialAccess: React.FC = () => {
  const [activeOS, setActiveOS] = useState<string>("windows");
  const [selectedTechnique, setSelectedTechnique] = useState<string>("");
  const [selectedTool, setSelectedTool] = useState<string>("");
  const [configDialogOpen, setConfigDialogOpen] = useState<boolean>(false);
  const [searchQuery] = useState<string>("");
  const [difficultyFilter] = useState<string>("all");

  const [riskFilter] = useState<string>("all");
  
  // Use the imported JSON data directly
  const credentialAccessData = credentialAccessJson;
  
  // Set initial selected technique using useEffect
  useEffect(() => {
    if (credentialAccessData.credentialAccessTechniques.windows.length > 0 && 
        credentialAccessData.credentialAccessTechniques.windows[0].techniques.length > 0) {
      setSelectedTechnique(credentialAccessData.credentialAccessTechniques.windows[0].techniques[0].id);
    }
  }, []); // Empty dependency array means this runs once on mount

  const getTechniquesByOS = (os: string) => {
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
    allTechniques.find(technique => technique.id === selectedTechnique) : null;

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

  // Category icon mapping function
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
    <div id="credential-access" className="flex  bg-white text-slate-900">
      <ScrollToTop targetId="credential-access" />
      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="h-16 border-b border-slate-200 flex items-center justify-between px-6">
          <div className="flex items-center">
            <a href="/" data-readdy="true" className="mr-4 text-slate-500 hover:text-slate-700 cursor-pointer">
              <i className="fas fa-arrow-left"></i>
            </a>
            <h1 className="text-xl font-semibold">Credential Access Techniques</h1>
          </div>
          {/* <div className="flex items-center space-x-4">
            <div className="relative w-64">
              <Input
                placeholder="Search..."
                className="pr-8"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <i className="fas fa-search absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"></i>
            </div>
          </div> */}
        </header>
        {/* Main Content Area */}
        <div className="flex-1 overflow-hidden">
          {/* OS Selection Tabs */}
          <div className="border-b border-slate-200">
            <div className=" px-6">
              <Tabs value={activeOS} onValueChange={setActiveOS} className="w-full">
                <TabsList className="grid w-full grid-cols-3 max-w-md">
                  <TabsTrigger value="windows" className="data-[state=active]:bg-blue-50">
                    <i className="fab fa-windows mr-2"></i>
                    Windows
                    <Badge variant="secondary" className="ml-2 bg-slate-100">
                      {getTechniquesByOS("windows").reduce((acc, cat) => acc + cat.techniques.length, 0)}
                    </Badge>
                  </TabsTrigger>
                  <TabsTrigger value="linux" className="data-[state=active]:bg-blue-50">
                    <i className="fab fa-linux mr-2"></i>
                    Linux
                    <Badge variant="secondary" className="ml-2 bg-slate-100">
                      {getTechniquesByOS("linux").reduce((acc, cat) => acc + cat.techniques.length, 0)}
                    </Badge>
                  </TabsTrigger>
                  <TabsTrigger value="macos" className="data-[state=active]:bg-blue-50">
                    <i className="fab fa-apple mr-2"></i>
                    macOS
                    <Badge variant="secondary" className="ml-2 bg-slate-100">
                      {getTechniquesByOS("macos").reduce((acc, cat) => acc + cat.techniques.length, 0)}
                    </Badge>
                  </TabsTrigger>
                </TabsList>
              </Tabs>
            </div>
          </div>
          <div className=" px-6 py-8 flex flex-col h-full overflow-hidden">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              {getTechniquesByOS(activeOS).map((category) => (
                <Card key={category.id} className="overflow-hidden hover:shadow-md transition-shadow duration-200">
                  <CardHeader className="pb-2">
                    <div className="flex justify-between items-start">
                      <div>
                        <CardTitle className="text-xl flex items-center">
                          <i className={`fas fa-${getCategoryIcon(category.id)} mr-3 text-blue-500`}></i>
                          {category.name}
                        </CardTitle>
                        <CardDescription className="mt-1">{category.description}</CardDescription>
                      </div>
                      <div className="flex space-x-2">
                        <Badge variant="secondary" className={getDifficultyBadgeColor(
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
                        <Badge variant="secondary" className={getRiskBadgeColor(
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
                  </CardHeader>
                  <CardContent>
                    <Accordion type="single" collapsible className="w-full">
                      <AccordionItem value="techniques">
                        <AccordionTrigger className="text-sm font-medium">
                          Techniques ({category.techniques.length})
                        </AccordionTrigger>
                        <AccordionContent>
                          <div className="space-y-2 mt-2">
                            {filteredTechniques.map((technique) => (
                              <div
                                key={technique.id}
                                className="p-3 rounded-md border border-slate-200 hover:border-blue-300 hover:bg-blue-50 cursor-pointer transition-colors"
                                onClick={() => handleTechniqueSelect(technique.id)}
                              >
                                <div className="flex justify-between items-center">
                                  <span className="font-medium">{technique.name}</span>
                                  <div className="flex space-x-2">
                                    <Badge variant="secondary" className={getDifficultyBadgeColor(technique.difficulty)}>
                                      {technique.difficulty}
                                    </Badge>
                                    <Badge variant="secondary" className={getRiskBadgeColor(technique.risk)}>
                                      {technique.risk}
                                    </Badge>
                                  </div>
                                </div>
                                <p className="text-sm text-slate-500 mt-1">{technique.description}</p>
                              </div>
                            ))}
                          </div>
                        </AccordionContent>
                      </AccordionItem>
                    </Accordion>
                  </CardContent>
                </Card>
              ))}
            </div>
            {/* Tools Section */}
            {activeOS === "windows" && credentialAccessData.tools && credentialAccessData.tools.memoryDumping && (
              <div className="mb-8">
                <h2 className="text-2xl font-semibold mb-4">Memory Dumping Tools</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
                  {credentialAccessData.tools.memoryDumping
                    .filter(tool => tool.platforms.includes(activeOS))
                    .map((tool) => (
                      <Card
                        key={tool.id}
                        className={`overflow-hidden hover:shadow-md transition-shadow duration-200 cursor-pointer ${
                          selectedTool === tool.id ? 'border-blue-500 bg-blue-50' : 'border-slate-200'
                        }`}
                        onClick={() => handleToolSelect(tool.id)}
                      >
                        <CardHeader className="pb-2">
                          <CardTitle className="text-lg flex items-center">
                            <i className="fas fa-tools mr-2 text-blue-500"></i>
                            {tool.name}
                          </CardTitle>
                        </CardHeader>
                        <CardContent className="pb-2">
                          <p className="text-sm text-slate-600">{tool.description}</p>
                          <div className="mt-4">
                            <h4 className="text-sm font-medium mb-2">Supported Platforms:</h4>
                            <div className="flex space-x-2">
                              {tool.platforms.map((platform) => (
                                <Badge key={platform} variant="secondary" className="px-2 py-1">
                                  <i className={`fab fa-${platform} mr-1`}></i>
                                  {platform}
                                </Badge>
                              ))}
                            </div>
                          </div>
                        </CardContent>
                        <CardFooter className="flex justify-between items-center pt-2">
                          <div className="flex space-x-2">
                            {tool.commands && tool.commands.length > 0 && (
                              <Badge variant="outline" className="px-2 py-1">
                                {tool.commands.length} Commands
                              </Badge>
                            )}
                          </div>
                          <Button 
                            size="sm" 
                            className="!rounded-button whitespace-nowrap"
                            onClick={() => handleToolSelect(tool.id)}
                          >
                            Use Tool
                          </Button>
                        </CardFooter>
                      </Card>
                    ))}
                </div>
              </div>
            )}
            {/* Details Panel */}
            <div className="flex-1 overflow-hidden border rounded-lg">
              {selectedTechniqueData ? (
                <div className="h-full flex flex-col">
                  <div className="p-6 border-b border-slate-200">
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <h2 className="text-2xl font-semibold mb-1">{selectedTechniqueData.name}</h2>
                        <p className="text-slate-500">{selectedTechniqueData.description}</p>
                      </div>
                      <div className="flex space-x-2">
                        <Badge variant="secondary" className={getDifficultyBadgeColor(selectedTechniqueData.difficulty)}>
                          {selectedTechniqueData.difficulty}
                        </Badge>
                        <Badge variant="secondary" className={getRiskBadgeColor(selectedTechniqueData.risk)}>
                          {selectedTechniqueData.risk}
                        </Badge>
                      </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                      <Card>
                        <CardHeader className="pb-2">
                          <CardTitle className="text-sm">Category</CardTitle>
                        </CardHeader>
                        <CardContent>
                          <p className="font-medium">{selectedTechniqueData.category}</p>
                        </CardContent>
                      </Card>
                      <Card>
                        <CardHeader className="pb-2">
                          <CardTitle className="text-sm">Requirements</CardTitle>
                        </CardHeader>
                        <CardContent>
                          <p className="text-sm">{selectedTechniqueData.requirements}</p>
                        </CardContent>
                      </Card>
                      <Card>
                        <CardHeader className="pb-2">
                          <CardTitle className="text-sm">Mitigation</CardTitle>
                        </CardHeader>
                        <CardContent>
                          <p className="text-sm">{selectedTechniqueData.mitigation}</p>
                        </CardContent>
                      </Card>
                    </div>
                    <div className="flex justify-between">
                      <Button variant="outline" className="!rounded-button whitespace-nowrap">
                        <i className="fas fa-book mr-2"></i>
                        View Documentation
                      </Button>
                      <Button onClick={handleConfigureTechnique} className="!rounded-button whitespace-nowrap">
                        <i className="fas fa-cog mr-2"></i>
                        Configure Technique
                      </Button>
                    </div>
                  </div>
                  <div className="flex-1 overflow-auto p-6">
                    <h3 className="text-xl font-semibold mb-4">Technique Details</h3>
                    <p className="text-slate-600 mb-6">{selectedTechniqueData.details}</p>
                    <h3 className="text-xl font-semibold mb-4">Implementation Steps</h3>
                    <div className="space-y-4">
                      <Card>
                        <CardHeader>
                          <CardTitle className="text-lg">Step 1: Preparation</CardTitle>
                        </CardHeader>
                        <CardContent>
                          <p className="text-slate-600">Ensure you have the necessary prerequisites and tools installed. Verify access permissions and system requirements.</p>
                        </CardContent>
                      </Card>
                      <Card>
                        <CardHeader>
                          <CardTitle className="text-lg">Step 2: Execution</CardTitle>
                        </CardHeader>
                        <CardContent>
                          <p className="text-slate-600">Execute the technique using the appropriate tools and commands. Monitor for any errors or detection alerts.</p>
                          {selectedTechniqueData.category === "Memory Dumping" && (
                            <div className="mt-4">
                              <h4 className="font-medium mb-2">Recommended Tools:</h4>
                              <div className="grid grid-cols-2 gap-2">
                                {getCompatibleTools(selectedTechniqueData.category).map(tool => (
                                  <Button
                                    key={tool.id}
                                    variant="outline"
                                    size="sm"
                                    className="justify-start !rounded-button whitespace-nowrap"
                                    onClick={() => handleToolSelect(tool.id)}
                                  >
                                    <i className="fas fa-tools mr-2"></i>
                                    {tool.name}
                                  </Button>
                                ))}
                              </div>
                            </div>
                          )}
                        </CardContent>
                      </Card>
                      <Card>
                        <CardHeader>
                          <CardTitle className="text-lg">Step 3: Credential Extraction</CardTitle>
                        </CardHeader>
                        <CardContent>
                          <p className="text-slate-600">Process the collected data to extract credentials. This may involve parsing dumps, decrypting data, or analyzing captured traffic.</p>
                        </CardContent>
                      </Card>
                      <Card>
                        <CardHeader>
                          <CardTitle className="text-lg">Step 4: Cleanup</CardTitle>
                        </CardHeader>
                        <CardContent>
                          <p className="text-slate-600">Remove any artifacts created during the process. Clear logs and restore any modified settings to prevent detection.</p>
                        </CardContent>
                      </Card>
                    </div>
                  </div>
                </div>
              ) : selectedToolData ? (
                <div className="h-full flex">
                  <div className="w-2/3 p-6 border-r border-slate-200 overflow-auto">
                    <div className="mb-6">
                      <h2 className="text-2xl font-semibold mb-2">{selectedToolData.name}</h2>
                      <p className="text-slate-600">{selectedToolData.description}</p>
                    </div>
                    <div className="mb-6">
                      <h3 className="text-xl font-semibold mb-4">Supported Platforms</h3>
                      <div className="flex space-x-4">
                        {selectedToolData.platforms.map(platform => (
                          <Badge key={platform} variant="outline" className="px-3 py-1">
                            <i className={`fab fa-${platform} mr-2`}></i>
                            {platform.charAt(0).toUpperCase() + platform.slice(1)}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    <div className="mb-6">
                      <h3 className="text-xl font-semibold mb-4">Common Commands</h3>
                      <div className="space-y-3">
                        {selectedToolData.commands.map(command => (
                          <Card key={command.id} className="overflow-hidden">
                            <CardHeader className="pb-2">
                              <CardTitle className="text-lg font-mono">{command.name}</CardTitle>
                            </CardHeader>
                            <CardContent>
                              <p className="text-slate-600">{command.description}</p>
                            </CardContent>
                            <CardFooter className="bg-slate-50 flex justify-end">
                              <Button size="sm" variant="outline" className="!rounded-button whitespace-nowrap">
                                <i className="fas fa-copy mr-2"></i>
                                Copy Command
                              </Button>
                            </CardFooter>
                          </Card>
                        ))}
                      </div>
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold mb-4">Usage Examples</h3>
                      <Card>
                        <CardHeader>
                          <CardTitle>Basic Usage</CardTitle>
                        </CardHeader>
                        <CardContent>
                          <div className="bg-slate-900 text-slate-100 p-4 rounded-md font-mono text-sm overflow-x-auto">
                            {selectedToolData.id === "mimikatz" && `mimikatz.exe "privilege::debug" "sekurlsa::logonpasswords" "exit"`}
                            {selectedToolData.id === "lazagne" && `lazagne.exe all`}
                            {selectedToolData.id === "procdump" && `procdump.exe -ma lsass.exe lsass.dmp`}
                            {selectedToolData.id === "nanodump" && `nanodump.exe --write C:\\temp\\lsass.dmp`}
                          </div>
                        </CardContent>
                      </Card>
                    </div>
                  </div>
                  <div className="w-1/3 p-6 bg-slate-50">
                    <h3 className="text-xl font-semibold mb-4">Tool Configuration</h3>
                    <div className="space-y-4">
                      <div className="space-y-2">
                        <label className="text-sm font-medium">Command</label>
                        <Select defaultValue={selectedToolData.commands[0]?.id}>
                          <SelectTrigger>
                            <SelectValue placeholder="Select command" />
                          </SelectTrigger>
                          <SelectContent>
                            {selectedToolData.commands.map(command => (
                              <SelectItem key={command.id} value={command.id}>
                                {command.name}
                              </SelectItem>
                            ))}
                            <SelectItem value="custom">Custom Command</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-medium">Custom Command</label>
                        <Input placeholder="Enter custom command" />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-medium">Execution Method</label>
                        <Select defaultValue="in-memory">
                          <SelectTrigger>
                            <SelectValue placeholder="Select execution method" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="in-memory">In-Memory Execution</SelectItem>
                            <SelectItem value="disk">Disk-Based Execution</SelectItem>
                            <SelectItem value="remote">Remote Execution</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-medium">Advanced Options</label>
                        <div className="space-y-2">
                          <div className="flex items-center space-x-2">
                            <Switch id="obfuscate" />
                            <label htmlFor="obfuscate" className="text-sm">Obfuscate Execution</label>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Switch id="cleanup" />
                            <label htmlFor="cleanup" className="text-sm">Automatic Cleanup</label>
                          </div>
                        </div>
                      </div>
                      <div className="pt-4 flex space-x-2">
                        <Button className="flex-1 !rounded-button whitespace-nowrap">Execute</Button>
                        <Button variant="outline" className="flex-1 !rounded-button whitespace-nowrap">Generate Script</Button>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="h-full flex items-center justify-center">
                  <div className="text-center max-w-md p-6">
                    <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <i className="fas fa-key text-blue-500 text-2xl"></i>
                    </div>
                    <h3 className="text-xl font-semibold mb-2">Credential Access Techniques</h3>
                    <p className="text-slate-600 mb-6">
                      Select a technique or tool from the options above to view detailed information and implementation steps.
                    </p>
                    <div className="flex justify-center">
                      <Button variant="outline" className="!rounded-button whitespace-nowrap">
                        <i className="fas fa-book mr-2"></i>
                        View Documentation
                      </Button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
      {/* Configuration Dialog */}
      <Dialog open={configDialogOpen} onOpenChange={setConfigDialogOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Configure Technique</DialogTitle>
            <DialogDescription>
              Customize the execution parameters for {selectedTechniqueData?.name}
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Target Process</label>
              <Input placeholder="Enter process name or PID" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Execution Method</label>
              <Select defaultValue="automatic">
                <SelectTrigger>
                  <SelectValue placeholder="Select execution method" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="automatic">Automatic</SelectItem>
                  <SelectItem value="manual">Manual</SelectItem>
                  <SelectItem value="scheduled">Scheduled</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Advanced Options</label>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Switch id="cleanup-dialog" />
                    <label htmlFor="cleanup-dialog">Cleanup after execution</label>
                  </div>
                  <TooltipProvider>
                    <Tooltip>
                      <TooltipTrigger>
                        <i className="fas fa-info-circle text-slate-400"></i>
                      </TooltipTrigger>
                      <TooltipContent>
                        <p>Remove artifacts after technique execution</p>
                      </TooltipContent>
                    </Tooltip>
                  </TooltipProvider>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Switch id="logging" />
                    <label htmlFor="logging">Enable detailed logging</label>
                  </div>
                  <TooltipProvider>
                    <Tooltip>
                      <TooltipTrigger>
                        <i className="fas fa-info-circle text-slate-400"></i>
                      </TooltipTrigger>
                      <TooltipContent>
                        <p>Log all actions for analysis</p>
                      </TooltipContent>
                    </Tooltip>
                  </TooltipProvider>
                </div>
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setConfigDialogOpen(false)} className="!rounded-button whitespace-nowrap">
              Cancel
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