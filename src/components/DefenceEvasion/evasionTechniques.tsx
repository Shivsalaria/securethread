import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Checkbox } from "@/components/ui/checkbox";
import { Switch } from "@/components/ui/switch";
import { Progress } from "@/components/ui/progress";
import evasionTechniquesData from './evasion-techniques-json.json';
import ScrollToTop from '../common/ScrollToTop';

interface Technique {
  id: string;
  name: string;
  description: string;
  category: string;
  effectiveness: string;
  compatibility: string[];
  requirements?: string[];
  configOptions?: string[];
  details?: string;
  implementation?: string;
  detectionRisk?: string;
}

interface Category {
  id: string;
  name: string;
  icon: string;
  description: string;
}

interface EffectivenessLevel {
  name: string;
  value: number;
  colorClass: string;
}

const evasionTechniques: React.FC = () => {
  const [detailsOpen, setDetailsOpen] = useState(false);
  const [selectedTechnique, setSelectedTechnique] = useState<string | null>(null);
  const [activeCategory, setActiveCategory] = useState("anti-virus");

  const { evasionTechniques, categories, effectivenessLevels } = evasionTechniquesData;
  
  // Helper functions using the JSON data
  const getCategoryIcon = (categoryId: string): string => {
    const category = categories.find((cat: Category) => cat.id === categoryId);
    return category ? category.icon : "fa-code";
  };

  const getCategoryName = (categoryId: string): string => {
    const category = categories.find((cat: Category) => cat.id === categoryId);
    return category ? category.name : categoryId;
  };

  const getEffectivenessColor = (effectivenessName: string): string => {
    const level = effectivenessLevels.find((lvl: EffectivenessLevel) => lvl.name === effectivenessName);
    return level ? level.colorClass : "bg-gray-100 text-gray-800";
  };

  const getEffectivenessValue = (effectivenessName: string): number => {
    const level = effectivenessLevels.find((lvl: EffectivenessLevel) => lvl.name === effectivenessName);
    return level ? level.value : 50;
  };

  const handleViewDetails = (id: string) => {
    setSelectedTechnique(id);
    setDetailsOpen(true);
  };

  const selectedTechniqueData = evasionTechniques.find((technique: Technique) => technique.id === selectedTechnique);

  const categoryTechniques = evasionTechniques.filter((technique: Technique) => technique.category === activeCategory);

  return (
    <div id="evasion-techniques" className="flex h-screen bg-white text-slate-900">
      <ScrollToTop targetId="evasion-techniques" />
      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="h-16 border-b border-slate-200 flex items-center justify-between px-6">
          <div className="flex items-center">
            <a
              href="/"
              data-readdy="true"
              className="mr-4 text-slate-500 hover:text-slate-700 cursor-pointer"
            >
              <i className="fas fa-arrow-left"></i>
            </a>
            <h1 className="text-xl font-semibold">Evasion Techniques</h1>
          </div>
        </header>
        <div className="flex-1 overflow-auto p-6">
          <div className="flex gap-6 h-full">
            <div className="w-full flex flex-col">
              <div className="flex flex-wrap gap-3 mb-6">
                {categories.map((category) => (
                  <div
                    key={category.id}
                    className={`px-4 py-3 rounded-lg cursor-pointer transition-colors ${
                      activeCategory === category.id ? 'bg-slate-800 text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                    onClick={() => setActiveCategory(category.id)}
                  >
                    <div className="flex items-center">
                      <i className={`fas ${category.icon} mr-2`}></i>
                      <span className="font-medium">{category.name}</span>
                    </div>
                  </div>
                ))}
              </div>
              {/* Techniques Grid */}
              <div className="grid grid-cols-1 gap-4 overflow-auto pb-6">
                {categoryTechniques.length > 0 ? (
                  categoryTechniques.map((technique) => (
                    <Card key={technique.id} className="overflow-hidden border border-slate-200 hover:border-slate-300 transition-colors">
                      <CardContent className="p-0">
                        <div className="flex items-stretch">
                          <div className="w-16 bg-slate-800 flex items-center justify-center">
                            <i className={`fas ${getCategoryIcon(technique.category)} text-2xl text-white`}></i>
                          </div>
                          <div className="flex-1 p-5">
                            <div className="flex justify-between items-start mb-2">
                              <h3 className="text-lg font-semibold">{technique.name}</h3>
                              <Badge variant="outline" className={`${getEffectivenessColor(technique.effectiveness)}`}>
                                {technique.effectiveness}
                              </Badge>
                            </div>
                            <p className="text-slate-600 mb-4">{technique.description}</p>
                            <div className="flex justify-between items-center">
                              <div className="flex items-center">
                                <span className="text-xs text-slate-500 mr-2">Compatible with:</span>
                                <div className="flex space-x-1">
                                  {technique.compatibility.slice(0, 3).map((product, idx) => (
                                    <Badge key={idx} variant="outline" className="bg-slate-50">
                                      {product}
                                    </Badge>
                                  ))}
                                  {technique.compatibility.length > 3 && (
                                    <Badge variant="outline" className="bg-slate-50">
                                      +{technique.compatibility.length - 3}
                                    </Badge>
                                  )}
                                </div>
                              </div>
                              <div className="flex space-x-2">
                                <Button
                                  variant="outline"
                                  size="sm"
                                  onClick={() => handleViewDetails(technique.id)}
                                  className="!rounded-button whitespace-nowrap"
                                >
                                  <i className="fas fa-info-circle mr-1"></i> Details
                                </Button>
                              </div>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))
                ) : (
                  <div className="flex flex-col items-center justify-center p-8 bg-slate-50 rounded-lg">
                    <i className="fas fa-search text-3xl text-slate-400 mb-3"></i>
                    <p className="text-slate-600 mb-2">No techniques found in this category</p>
                    <Button
                      variant="outline"
                      onClick={() => setActiveCategory("anti-virus")}
                      className="mt-2 !rounded-button whitespace-nowrap"
                    >
                      View Anti-Virus Techniques
                    </Button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Technique Details Dialog */}
      <Dialog open={detailsOpen} onOpenChange={setDetailsOpen}>
        <DialogContent className="max-w-4xl">
          <DialogHeader>
            <DialogTitle className="text-xl flex items-center">
              <i className={`fas ${selectedTechniqueData ? getCategoryIcon(selectedTechniqueData.category) : 'fa-code'} mr-2 text-slate-700`}></i>
              {selectedTechniqueData?.name}
            </DialogTitle>
            <DialogDescription className="text-base text-slate-900 font-medium mt-1">
              {selectedTechniqueData?.description}
            </DialogDescription>
          </DialogHeader>
          <div className="grid grid-cols-3 gap-4 mb-4">
            <div className="flex flex-col">
              <span className="text-sm text-slate-500 mb-1">Effectiveness</span>
              <div className="flex items-center">
                <Progress value={selectedTechniqueData ? getEffectivenessValue(selectedTechniqueData.effectiveness) : 0} className="h-2 mr-2 flex-1" />
                <Badge variant="outline" className={`${selectedTechniqueData ? getEffectivenessColor(selectedTechniqueData.effectiveness) : ""} w-fit`}>
                  {selectedTechniqueData?.effectiveness}
                </Badge>
              </div>
            </div>
            <div className="flex flex-col">
              <span className="text-sm text-slate-500 mb-1">Category</span>
              <span className="font-medium">{selectedTechniqueData ? getCategoryName(selectedTechniqueData.category) : ""}</span>
            </div>
            <div className="flex flex-col">
              <span className="text-sm text-slate-500 mb-1">Detection Risk</span>
              <span className="font-medium">{selectedTechniqueData?.detectionRisk}</span>
            </div>
          </div>
          <Tabs defaultValue="details">
            <TabsList className="mb-4">
              <TabsTrigger value="details" className="!rounded-button whitespace-nowrap">Details</TabsTrigger>
              <TabsTrigger value="implementation" className="!rounded-button whitespace-nowrap">Implementation</TabsTrigger>
              <TabsTrigger value="configuration" className="!rounded-button whitespace-nowrap">Configuration</TabsTrigger>
              <TabsTrigger value="compatibility" className="!rounded-button whitespace-nowrap">Compatibility</TabsTrigger>
            </TabsList>
            <TabsContent value="details">
              <div className="space-y-4">
                <div>
                  <h3 className="text-sm font-medium mb-2">Detailed Description</h3>
                  <p className="text-slate-700">{selectedTechniqueData?.details}</p>
                </div>
                <div>
                  <h3 className="text-sm font-medium mb-2">Requirements</h3>
                  <ul className="list-disc pl-5 space-y-1">
                    {selectedTechniqueData?.requirements.map((req, index) => (
                      <li key={index} className="text-slate-700">{req}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </TabsContent>
            <TabsContent value="implementation">
              <div className="space-y-4">
                <div className="bg-slate-900 text-slate-100 p-4 rounded-md font-mono text-sm overflow-auto max-h-80">
                  <pre>{selectedTechniqueData?.implementation}</pre>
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
                    {selectedTechniqueData?.configOptions.map((option, index) => (
                      <div key={index} className="flex items-center p-3 border rounded-md hover:bg-slate-50 cursor-pointer">
                        <Checkbox id={`option-${index}`} className="mr-2" />
                        <label htmlFor={`option-${index}`} className="text-sm font-medium cursor-pointer">{option}</label>
                      </div>
                    ))}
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
            <TabsContent value="compatibility">
              <div className="space-y-4">
                <div>
                  <h3 className="text-sm font-medium mb-2">Compatible Security Products</h3>
                  <div className="grid grid-cols-2 gap-4">
                    {selectedTechniqueData?.compatibility.map((product, index) => (
                      <div key={index} className="flex items-center p-3 border rounded-md bg-green-50 border-green-100">
                        <i className="fas fa-check-circle text-green-500 mr-2"></i>
                        <span className="text-sm font-medium">{product}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div>
                  <h3 className="text-sm font-medium mb-2">Compatibility Notes</h3>
                  <p className="text-slate-700">
                    This technique has been tested against the listed security products in their latest versions as of May 2025.
                    Effectiveness may vary based on specific configurations and updates to the security products.
                    Always test in a controlled environment before deployment.
                  </p>
                </div>
              </div>
            </TabsContent>
          </Tabs>
          <DialogFooter className="flex justify-end space-x-2 mt-4">
            <Button variant="outline" onClick={() => setDetailsOpen(false)} className="!rounded-button whitespace-nowrap">
              Close
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default evasionTechniques;