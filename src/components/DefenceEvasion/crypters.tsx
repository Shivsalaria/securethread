import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent,  } from "@/components/ui/card";
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Slider } from "@/components/ui/slider";
import { Checkbox } from "@/components/ui/checkbox";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import { Progress } from "@/components/ui/progress";
import cryptersData from './crypters-json.json';
import ScrollToTop from '../common/ScrollToTop';



const Crypters: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [detailsOpen, setDetailsOpen] = useState(false);
  const [selectedCrypter, setSelectedCrypter] = useState<string | null>(null);
  const [activeCategory, setActiveCategory] = useState(cryptersData.crypterTypes[0]?.id || "runtime");
  const [configOpen, setConfigOpen] = useState(false);
  const [loading] = useState(false);
  const [crypterData] = useState(cryptersData);

  const getCrypterTypeIcon = (type: string) => {
    const crypterType = crypterData.crypterTypes.find(t => t.id === type);
    return crypterType ? crypterType.icon : "fa-shield-alt";
  };

  const getCrypterTypeName = (type: string) => {
    const crypterType = crypterData.crypterTypes.find(t => t.id === type);
    return crypterType ? crypterType.name : type;
  };

  const getSuccessRateColor = (successRate: string) => {
    const rateInfo = crypterData.successRates.find(r => r.name === successRate);
    return rateInfo ? rateInfo.colorClass : "bg-gray-100 text-gray-800";
  };

  const getSuccessRateValue = (successRate: string) => {
    const rateInfo = crypterData.successRates.find(r => r.name === successRate);
    return rateInfo ? rateInfo.value : 50;
  };

  const handleViewDetails = (id: string) => {
    setSelectedCrypter(id);
    setDetailsOpen(true);
  };

  const selectedCrypterData = crypterData.crypters.find(crypter => crypter.id === selectedCrypter);

  const handleApplyCrypter = (id: string) => {
    setSelectedCrypter(id);
    setConfigOpen(true);
  };

  const categoryCrypters = crypterData.crypters
    .filter(crypter => crypter.type === activeCategory)
    .filter(crypter => {
      if (!searchQuery) return true;
      const searchLower = searchQuery.toLowerCase();
      return (
        crypter.name.toLowerCase().includes(searchLower) ||
        crypter.description.toLowerCase().includes(searchLower) ||
        crypter.compatibility.some(comp => comp.toLowerCase().includes(searchLower))
      );
    });

  return (
    <div id="crypters" className="flex h-screen bg-white text-slate-900">
      <ScrollToTop targetId="crypters" />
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
            <h1 className="text-xl font-semibold">Crypters</h1>
          </div>
        </header>
        {/* Content */}
        <div className="flex-1 overflow-auto p-6">
          {loading ? (
            <div className="flex items-center justify-center h-64 bg-slate-50 rounded-lg border border-dashed border-slate-200">
              <div className="text-center">
                <i className="fas fa-circle-notch fa-spin text-3xl text-slate-400 mb-2"></i>
                <p className="text-slate-500">Loading crypter data...</p>
              </div>
            </div>
          ) : (
            <div className="flex h-full">
              {/* Crypters Panel */}
              <div className="w-full flex flex-col">
                {/* Search and Filters */}
                <Card className="mb-6">
                  <CardContent className="p-6">
                    <div className="flex flex-col space-y-4">
                      <div className="flex items-center space-x-4">
                        <div className="relative flex-1">
                          <Input
                            placeholder="Search crypters by name or description..."
                            className="pl-10"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                          />
                          <i className="fas fa-search absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400"></i>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                {/* Category Navigation */}
                <div className="flex overflow-x-auto mb-6 pb-2">
                  {crypterData.crypterTypes.map((type) => (
                    <div
                      key={type.id}
                      className={`flex-shrink-0 px-4 py-3 mr-3 rounded-lg cursor-pointer transition-colors ${
                        activeCategory === type.id ? 'bg-slate-800 text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                      }`}
                      onClick={() => setActiveCategory(type.id)}
                    >
                      <div className="flex items-center">
                        <i className={`fas ${type.icon} mr-2`}></i>
                        <span className="font-medium">{type.name}</span>
                      </div>
                    </div>
                  ))}
                </div>
                {/* Crypters Display */}
                <div className="grid grid-cols-1 gap-4 overflow-auto pb-6">
                  {categoryCrypters.length > 0 ? (
                    categoryCrypters.map((crypter) => (
                      <Card key={crypter.id} className="overflow-hidden border border-slate-200 hover:border-slate-300 transition-colors">
                        <CardContent className="p-0">
                          <div className="flex items-stretch">
                            <div className="w-16 bg-slate-800 flex items-center justify-center">
                              <i className={`fas ${getCrypterTypeIcon(crypter.type)} text-2xl text-white`}></i>
                            </div>
                            <div className="flex-1 p-5">
                              <div className="flex justify-between items-start mb-2">
                                <h3 className="text-lg font-semibold">{crypter.name}</h3>
                                <Badge variant="outline" className={`${getSuccessRateColor(crypter.successRate)}`}>
                                  {crypter.successRate}
                                </Badge>
                              </div>
                              <p className="text-slate-600 mb-4">{crypter.description}</p>
                              <div className="flex justify-between items-center">
                                <div className="flex items-center">
                                  <span className="text-xs text-slate-500 mr-2">Compatible with:</span>
                                  <div className="flex space-x-1">
                                    {crypter.compatibility.slice(0, 3).map((product, idx) => (
                                      <Badge key={idx} variant="outline" className="bg-slate-50">
                                        {product}
                                      </Badge>
                                    ))}
                                    {crypter.compatibility.length > 3 && (
                                      <Badge variant="outline" className="bg-slate-50">
                                        +{crypter.compatibility.length - 3}
                                      </Badge>
                                    )}
                                  </div>
                                </div>
                                <div className="flex space-x-2">
                                  <Button
                                    variant="outline"
                                    size="sm"
                                    onClick={() => handleViewDetails(crypter.id)}
                                    className="!rounded-button whitespace-nowrap"
                                  >
                                    <i className="fas fa-info-circle mr-1"></i> Details
                                  </Button>
                                  <Button
                                    size="sm"
                                    onClick={() => handleApplyCrypter(crypter.id)}
                                    className="!rounded-button whitespace-nowrap"
                                  >
                                    <i className="fas fa-check-circle mr-1"></i> Apply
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
                      <p className="text-slate-600 mb-2">No crypters found in this category</p>
                      <Button
                        variant="outline"
                        onClick={() => setActiveCategory(crypterData.crypterTypes[0]?.id || "runtime")}
                        className="mt-2 !rounded-button whitespace-nowrap"
                      >
                        View {crypterData.crypterTypes[0]?.name || "Runtime"} Crypters
                      </Button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
      {/* Crypter Details Dialog */}
      <Dialog open={detailsOpen} onOpenChange={setDetailsOpen}>
        <DialogContent className="max-w-4xl">
          <DialogHeader>
            <DialogTitle className="text-xl flex items-center">
              <i className={`fas ${selectedCrypterData ? getCrypterTypeIcon(selectedCrypterData.type) : 'fa-shield-alt'} mr-2 text-slate-700`}></i>
              {selectedCrypterData?.name}
            </DialogTitle>
            <DialogDescription className="text-base text-slate-900 font-medium mt-1">
              {selectedCrypterData?.description}
            </DialogDescription>
          </DialogHeader>
          <div className="grid grid-cols-3 gap-4 mb-4">
            <div className="flex flex-col">
              <span className="text-sm text-slate-500 mb-1">Success Rate</span>
              <div className="flex items-center">
                <Progress value={selectedCrypterData ? getSuccessRateValue(selectedCrypterData.successRate) : 0} className="h-2 mr-2 flex-1" />
                <Badge variant="outline" className={`${selectedCrypterData ? getSuccessRateColor(selectedCrypterData.successRate) : ""} w-fit`}>
                  {selectedCrypterData?.successRate}
                </Badge>
              </div>
            </div>
            <div className="flex flex-col">
              <span className="text-sm text-slate-500 mb-1">Type</span>
              <span className="font-medium">{selectedCrypterData ? getCrypterTypeName(selectedCrypterData.type) : ""}</span>
            </div>
            <div className="flex flex-col">
              <span className="text-sm text-slate-500 mb-1">Detection Risk</span>
              <span className="font-medium">{selectedCrypterData?.detectionRisk}</span>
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
                  <p className="text-slate-700">{selectedCrypterData?.details}</p>
                </div>
                <div>
                  <h3 className="text-sm font-medium mb-2">Requirements</h3>
                  <ul className="list-disc pl-5 space-y-1">
                    {selectedCrypterData?.requirements.map((req, index) => (
                      <li key={index} className="text-slate-700">{req}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </TabsContent>
            <TabsContent value="implementation">
              <div className="space-y-4">
                <div className="bg-slate-900 text-slate-100 p-4 rounded-md font-mono text-sm overflow-auto max-h-80">
                  <pre>{selectedCrypterData?.implementation}</pre>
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
                    {selectedCrypterData?.configOptions.map((option, index) => (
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
                        {crypterData.configurationOptions.common.advancedOptions.map((option, index) => (
                          <div key={index} className="flex justify-between items-center">
                            <div>
                              <label className="text-sm font-medium">{option.name}</label>
                              <p className="text-xs text-slate-500">{option.description}</p>
                            </div>
                            <Switch defaultChecked={option.defaultEnabled} />
                          </div>
                        ))}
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
                    {selectedCrypterData?.compatibility.map((product, index) => (
                      <div key={index} className="flex items-center p-3 border rounded-md bg-green-50 border-green-100">
                        <i className="fas fa-check-circle text-green-500 mr-2"></i>
                        <span className="text-sm font-medium">{product}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div>
                  <h3 className="text-sm font-medium mb-2">Platform Support</h3>
                  <div className="grid grid-cols-3 gap-4">
                    {selectedCrypterData?.platforms.map((platform, index) => (
                      <div key={index} className="flex items-center p-3 border rounded-md bg-blue-50 border-blue-100">
                        <i className={`fas ${platform.includes('Windows') ? 'fa-windows' : platform.includes('Linux') ? 'fa-linux' : 'fa-apple'} text-blue-500 mr-2`}></i>
                        <span className="text-sm font-medium">{platform}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div>
                  <h3 className="text-sm font-medium mb-2">Compatibility Notes</h3>
                  <p className="text-slate-700">
                    This crypter has been tested against the listed security products in their latest versions as of {crypterData.metadata.lastUpdated || "May 2025"}.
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
            <Button onClick={() => {
              setDetailsOpen(false);
              handleApplyCrypter(selectedCrypter || "");
            }} className="!rounded-button whitespace-nowrap">
              <i className="fas fa-check-circle mr-2"></i> Apply Crypter
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      {/* Configuration Dialog */}
      <Dialog open={configOpen} onOpenChange={setConfigOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle className="text-xl flex items-center">
              <i className={`fas ${selectedCrypterData ? getCrypterTypeIcon(selectedCrypterData.type) : 'fa-shield-alt'} mr-2 text-slate-700`}></i>
              Configure {selectedCrypterData?.name}
            </DialogTitle>
            <DialogDescription className="text-base text-slate-600 mt-1">
              Customize the settings for this crypter
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-6">
            {selectedCrypterData?.type === "runtime" && (
              <>
                <div>
                  <label className="block text-sm font-medium mb-2">Encryption Algorithm</label>
                  <Select defaultValue={crypterData.configurationOptions.runtime.encryptionAlgorithms[0] || "aes"}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select algorithm" />
                    </SelectTrigger>
                    <SelectContent>
                      {crypterData.configurationOptions.runtime.encryptionAlgorithms.map((algo) => (
                        <SelectItem key={algo} value={algo.toLowerCase().replace(/\s+/g, '-')}>{algo}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Protection Level</label>
                  <div className="space-y-3">
                    <Slider defaultValue={[70]} max={100} step={1} />
                    <div className="flex justify-between text-xs text-slate-500">
                      <span>Light (Faster)</span>
                      <span>Medium</span>
                      <span>Heavy (More Secure)</span>
                    </div>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Anti-Analysis Features</label>
                  <div className="space-y-2">
                    {crypterData.configurationOptions.runtime.antiAnalysisFeatures.map((feature, index) => (
                      <div key={index} className="flex items-center">
                        <Checkbox id={`feature-${index}`} defaultChecked={index < 2} />
                        <label htmlFor={`feature-${index}`} className="ml-2 text-sm">{feature}</label>
                      </div>
                    ))}
                  </div>
                </div>
              </>
            )}
            {selectedCrypterData?.type === "metamorphic" && (
              <>
                <div>
                  <label className="block text-sm font-medium mb-2">Metamorphic Engine</label>
                  <Select defaultValue={crypterData.configurationOptions.metamorphic.engines[2] || "advanced"}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select engine" />
                    </SelectTrigger>
                    <SelectContent>
                      {crypterData.configurationOptions.metamorphic.engines.map((engine) => (
                        <SelectItem key={engine} value={engine.toLowerCase().replace(/\s+/g, '-')}>{engine}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Mutation Rate</label>
                  <div className="space-y-3">
                    <Slider defaultValue={[85]} max={100} step={1} />
                    <div className="flex justify-between text-xs text-slate-500">
                      <span>Low (Faster)</span>
                      <span>Medium</span>
                      <span>High (More Secure)</span>
                    </div>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Transformation Types</label>
                  <div className="space-y-2">
                    {crypterData.configurationOptions.metamorphic.transformationTypes.map((type, index) => (
                      <div key={index} className="flex items-center">
                        <Checkbox id={`transform-${index}`} defaultChecked />
                        <label htmlFor={`transform-${index}`} className="ml-2 text-sm">{type}</label>
                      </div>
                    ))}
                  </div>
                </div>
              </>
            )}
            {selectedCrypterData?.type !== "runtime" && selectedCrypterData?.type !== "metamorphic" && (
              <div className="flex items-center justify-center p-8 text-slate-500">
                <i className="fas fa-cog fa-spin mr-2"></i>
                <span>Loading configuration options for {getCrypterTypeName(selectedCrypterData?.type || "")}...</span>
              </div>
            )}
            <div>
              <label className="block text-sm font-medium mb-2">Advanced Options</label>
              <Card>
                <CardContent className="p-4">
                  <div className="space-y-3">
                    {crypterData.configurationOptions.common.advancedOptions.map((option, index) => (
                      <React.Fragment key={index}>
                        <div className="flex justify-between items-center">
                          <div>
                            <p className="text-sm font-medium">{option.name}</p>
                            <p className="text-xs text-slate-500">{option.description}</p>
                          </div>
                          <Switch defaultChecked={option.defaultEnabled} />
                        </div>
                        {index < crypterData.configurationOptions.common.advancedOptions.length - 1 && <Separator />}
                      </React.Fragment>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
          <DialogFooter className="flex justify-between items-center mt-4">
            <Button variant="outline" className="!rounded-button whitespace-nowrap">
              <i className="fas fa-undo mr-2"></i> Reset to Defaults
            </Button>
            <div className="flex space-x-2">
              <Button variant="outline" onClick={() => setConfigOpen(false)} className="!rounded-button whitespace-nowrap">
                Cancel
              </Button>
              <Button onClick={() => setConfigOpen(false)} className="!rounded-button whitespace-nowrap">
                <i className="fas fa-check mr-2"></i> Apply Configuration
              </Button>
            </div>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Crypters;