import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Progress } from "@/components/ui/progress";
import osintToolsData from './osint-tools-json.json';

const App: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>("domain");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedTool, setSelectedTool] = useState<string | null>(null);
  const [inputValue, setInputValue] = useState<string>("");
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [results, setResults] = useState<any | null>(null);
  const [showExportDialog, setShowExportDialog] = useState<boolean>(false);
  
  const [toolsData] = useState(osintToolsData);
  const [dataLoading] = useState(false);
  const [dataError] = useState<string | null>(null);

  const getToolsByCategory = () => {
    return toolsData.osintTools[activeCategory as keyof typeof toolsData.osintTools] || [];
  };

  const getToolById = (id: string) => {
    for (const category in toolsData.osintTools) {
      const found = toolsData.osintTools[category as keyof typeof toolsData.osintTools].find((tool: any) => tool.id === id);
      if (found) return found;
    }
    return null;
  };

  const handleSearch = (query: string) => {
    setSearchQuery(query);
  };

  const filteredTools = () => {
    if (!searchQuery) return getToolsByCategory();
    
    const allTools = [
      ...toolsData.osintTools.domain,
      ...toolsData.osintTools.people,
      ...toolsData.osintTools.network
    ];
    
    return allTools.filter(tool =>
      tool.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tool.description.toLowerCase().includes(searchQuery.toLowerCase())
    );
  };

  const handleToolSelect = (toolId: string) => {
    setSelectedTool(toolId);
    setInputValue("");
    setResults(null);
  };

  const handleAnalyze = () => {
    if (!inputValue.trim()) return;
    setIsLoading(true);
    
    // Simulate API call with timeout
    setTimeout(() => {
      const tool = getToolById(selectedTool || "");
      
      // Use the sample response from the tool data
      if (tool && tool.sampleResponse) {
        // Create a properly typed mockResults object
        const mockResults = {
          ...tool.sampleResponse,
          target: inputValue,
          timestamp: new Date().toISOString(),
          status: "completed"
        };
        
        setResults(mockResults);
      } else {
        // Generic fallback if no sample response is available
        setResults({
          target: inputValue,
          timestamp: new Date().toISOString(),
          status: "completed",
          summary: "Analysis completed successfully for " + inputValue
        });
      }
      
      setIsLoading(false);
    }, 1500);
  };

  const handleClearResults = () => {
    setResults(null);
    setInputValue("");
  };

  const handleExport = () => {
    // In a real app, this would generate and download a file
    // console.log("Exporting results:", results);
    setShowExportDialog(false);
  };

  // Show loading indicator while data is loading
  if (dataLoading) {
    return (
      <div className="flex h-screen items-center justify-center bg-slate-50">
        <div className="text-center">
          <div className="w-16 h-16 mb-4 mx-auto">
            <i className="fas fa-circle-notch fa-spin text-4xl text-blue-500"></i>
          </div>
          <h3 className="text-lg font-medium text-slate-700">Loading OSINT Tools</h3>
          <p className="text-slate-500 mt-2">Please wait while we initialize the system...</p>
        </div>
      </div>
    );
  }

  if (dataError) {
    return (
      <div className="flex h-screen items-center justify-center bg-slate-50">
        <div className="text-center max-w-md">
          <div className="w-16 h-16 mb-4 mx-auto">
            <i className="fas fa-exclamation-triangle text-4xl text-red-500"></i>
          </div>
          <h3 className="text-lg font-medium text-slate-700">Error Loading Tools</h3>
          <p className="text-slate-500 mt-2">{dataError}</p>
          <Button 
            onClick={() => window.location.reload()} 
            className="mt-4 !rounded-button whitespace-nowrap"
          >
            <i className="fas fa-redo mr-2"></i>
            Retry
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-slate-50 text-slate-900 overflow-hidden">
      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-6">
          <div className="flex items-center">
            <a
              href="https://readdy.ai/home/235f7c24-052d-4976-b4e8-a344d663d752/9ac510f4-9b29-42cb-94e7-9455783cf815"
              data-readdy="true"
              className="mr-4 text-slate-500 hover:text-slate-700 cursor-pointer"
            >
              <i className="fas fa-arrow-left"></i>
            </a>
            <h1 className="text-xl font-semibold">OSINT Tools</h1>
          </div>
          <div className="flex items-center space-x-4 w-1/3">
            <div className="relative w-full">
              <Input
                placeholder="Search tools..."
                className="pl-10"
                value={searchQuery}
                onChange={(e) => handleSearch(e.target.value)}
              />
              <i className="fas fa-search absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400"></i>
            </div>
          </div>
        </header>
        {/* Main Content Area */}
        <div className="flex-1 overflow-hidden p-6">
          <div className="mb-6">
            <Tabs defaultValue="domain" value={activeCategory} onValueChange={setActiveCategory} className="w-full">
              <TabsList className="grid w-full grid-cols-3 mb-6">
                <TabsTrigger value="domain" className="!rounded-button whitespace-nowrap">
                  <i className="fas fa-globe mr-2"></i>
                  Domain Analysis
                </TabsTrigger>
                <TabsTrigger value="people" className="!rounded-button whitespace-nowrap">
                  <i className="fas fa-user mr-2"></i>
                  People & Social
                </TabsTrigger>
                <TabsTrigger value="network" className="!rounded-button whitespace-nowrap">
                  <i className="fas fa-network-wired mr-2"></i>
                  Network Tools
                </TabsTrigger>
              </TabsList>
            </Tabs>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredTools().map((tool: any) => (
              <Card
                key={tool.id}
                className={`overflow-hidden transition-all duration-200 ${
                  selectedTool === tool.id
                  ? 'border-blue-500 shadow-md'
                  : 'hover:border-blue-300 hover:shadow-sm cursor-pointer'
                }`}
                onClick={() => handleToolSelect(tool.id)}
              >
                <CardHeader className="p-4 pb-2 flex flex-row items-start space-y-0 space-x-4">
                  <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600">
                    <i className={`fas ${tool.icon} text-lg`}></i>
                  </div>
                  <div className="flex-1">
                    <CardTitle className="text-lg">{tool.name}</CardTitle>
                    <CardDescription className="text-sm mt-1">{tool.description}</CardDescription>
                  </div>
                </CardHeader>
                {selectedTool === tool.id && (
                  <CardContent className="p-4 pt-3">
                    <div className="space-y-4">
                      <div className="flex space-x-2">
                        <Input
                          placeholder={tool.inputPlaceholder || `Enter ${tool.inputType || 'target'}`}
                          value={inputValue}
                          onChange={(e) => setInputValue(e.target.value)}
                          className="flex-1"
                        />
                        <Button
                          onClick={handleAnalyze}
                          disabled={isLoading || !inputValue.trim()}
                          className="!rounded-button whitespace-nowrap"
                        >
                          {isLoading ? (
                            <>
                              <i className="fas fa-circle-notch fa-spin mr-2"></i>
                              Analyzing
                            </>
                          ) : (
                            <>
                              <i className="fas fa-search mr-2"></i>
                              Analyze
                            </>
                          )}
                        </Button>
                      </div>
                      {isLoading && (
                        <div className="py-8 flex flex-col items-center justify-center text-slate-500">
                          <Progress value={45} className="w-full mb-4" />
                          <p>Gathering intelligence data...</p>
                        </div>
                      )}
                      {results && !isLoading && (
                        <div className="mt-4 border rounded-md overflow-hidden">
                          <div className="bg-slate-50 p-3 border-b flex justify-between items-center">
                            <div className="font-medium">Results</div>
                            <div className="flex space-x-2">
                              <TooltipProvider>
                                <Tooltip>
                                  <TooltipTrigger asChild>
                                    <Button
                                      variant="ghost"
                                      size="sm"
                                      onClick={() => setShowExportDialog(true)}
                                      className="h-8 !rounded-button whitespace-nowrap"
                                    >
                                      <i className="fas fa-download text-slate-500"></i>
                                    </Button>
                                  </TooltipTrigger>
                                  <TooltipContent>
                                    <p>Export results</p>
                                  </TooltipContent>
                                </Tooltip>
                              </TooltipProvider>
                              <TooltipProvider>
                                <Tooltip>
                                  <TooltipTrigger asChild>
                                    <Button
                                      variant="ghost"
                                      size="sm"
                                      onClick={handleClearResults}
                                      className="h-8 !rounded-button whitespace-nowrap"
                                    >
                                      <i className="fas fa-times text-slate-500"></i>
                                    </Button>
                                  </TooltipTrigger>
                                  <TooltipContent>
                                    <p>Clear results</p>
                                  </TooltipContent>
                                </Tooltip>
                              </TooltipProvider>
                            </div>
                          </div>
                          <ScrollArea className="h-[300px]">
                            <div className="p-4">
                              {selectedTool === "whois" && results && (
                                <div className="space-y-3">
                                  <div className="flex justify-between">
                                    <span className="text-slate-500">Domain Name:</span>
                                    <span className="font-medium">{results.domainName}</span>
                                  </div>
                                  <Separator />
                                  <div className="flex justify-between">
                                    <span className="text-slate-500">Registrar:</span>
                                    <span>{results.registrar}</span>
                                  </div>
                                  <div className="flex justify-between">
                                    <span className="text-slate-500">Registered On:</span>
                                    <span>{results.registeredOn}</span>
                                  </div>
                                  <div className="flex justify-between">
                                    <span className="text-slate-500">Expires On:</span>
                                    <span>{results.expiresOn}</span>
                                  </div>
                                  <Separator />
                                  <div>
                                    <span className="text-slate-500 block mb-2">Status:</span>
                                    <div className="flex flex-wrap gap-2">
                                      {results.status.map((status: string, index: number) => (
                                        <Badge key={index} variant="outline">{status}</Badge>
                                      ))}
                                    </div>
                                  </div>
                                  <Separator />
                                  <div>
                                    <span className="text-slate-500 block mb-2">Name Servers:</span>
                                    <ul className="list-disc pl-5 space-y-1">
                                      {results.nameServers.map((ns: string, index: number) => (
                                        <li key={index}>{ns}</li>
                                      ))}
                                    </ul>
                                  </div>
                                  <Separator />
                                  <div className="flex justify-between">
                                    <span className="text-slate-500">Registrant:</span>
                                    <span>{results.registrantName}</span>
                                  </div>
                                  <div className="flex justify-between">
                                    <span className="text-slate-500">Organization:</span>
                                    <span>{results.registrantOrganization}</span>
                                  </div>
                                  <div className="flex justify-between">
                                    <span className="text-slate-500">Email:</span>
                                    <span>{results.registrantEmail}</span>
                                  </div>
                                </div>
                              )}
                              {selectedTool === "dns" && results && (
                                <div className="space-y-4">
                                  <div className="flex justify-between items-center">
                                    <span className="text-slate-500">Domain:</span>
                                    <span className="font-medium">{results.domain}</span>
                                  </div>
                                  <Separator />
                                  <div>
                                    <span className="text-slate-500 block mb-2">DNS Records:</span>
                                    <div className="space-y-3">
                                      {results.records.map((record: any, index: number) => (
                                        <div key={index} className="bg-slate-50 p-3 rounded-md border">
                                          <div className="flex justify-between mb-1">
                                            <Badge variant="outline">{record.type}</Badge>
                                            <span className="text-sm text-slate-500">TTL: {record.ttl}</span>
                                          </div>
                                          <div className="flex justify-between">
                                            <span className="text-slate-500">Name:</span>
                                            <span>{record.name}</span>
                                          </div>
                                          <div className="flex justify-between">
                                            <span className="text-slate-500">Value:</span>
                                            <span className="font-mono text-sm">{record.value}</span>
                                          </div>
                                          {record.priority && (
                                            <div className="flex justify-between">
                                              <span className="text-slate-500">Priority:</span>
                                              <span>{record.priority}</span>
                                            </div>
                                          )}
                                        </div>
                                      ))}
                                    </div>
                                  </div>
                                </div>
                              )}
                              {selectedTool === "subdomain" && results && (
                                <div className="space-y-4">
                                  <div className="flex justify-between items-center">
                                    <span className="text-slate-500">Domain:</span>
                                    <span className="font-medium">{results.domain}</span>
                                  </div>
                                  <div>
                                    <div className="flex justify-between mb-2">
                                      <span className="text-slate-500">Subdomains Found:</span>
                                      <Badge>{results.subdomains.length}</Badge>
                                    </div>
                                    <div className="border rounded-md overflow-hidden">
                                      <table className="w-full">
                                        <thead>
                                          <tr className="bg-slate-50 border-b">
                                            <th className="text-left p-2 font-medium text-slate-500">Subdomain</th>
                                            <th className="text-left p-2 font-medium text-slate-500">IP Address</th>
                                          </tr>
                                        </thead>
                                        <tbody>
                                          {results.subdomains.map((sub: any, index: number) => (
                                            <tr key={index} className={index % 2 === 0 ? 'bg-white' : 'bg-slate-50'}>
                                              <td className="p-2 font-mono text-sm">{sub.name}</td>
                                              <td className="p-2 font-mono text-sm">{sub.ip}</td>
                                            </tr>
                                          ))}
                                        </tbody>
                                      </table>
                                    </div>
                                  </div>
                                </div>
                              )}
                              {selectedTool === "ip-geo" && results && (
                                <div className="space-y-3">
                                  <div className="flex justify-between">
                                    <span className="text-slate-500">IP Address:</span>
                                    <span className="font-medium font-mono">{results.ip}</span>
                                  </div>
                                  <Separator />
                                  <div className="flex justify-between">
                                    <span className="text-slate-500">Country:</span>
                                    <span>{results.country}</span>
                                  </div>
                                  <div className="flex justify-between">
                                    <span className="text-slate-500">Region:</span>
                                    <span>{results.region}</span>
                                  </div>
                                  <div className="flex justify-between">
                                    <span className="text-slate-500">City:</span>
                                    <span>{results.city}</span>
                                  </div>
                                  <Separator />
                                  <div className="flex justify-between">
                                    <span className="text-slate-500">Latitude:</span>
                                    <span>{results.latitude}</span>
                                  </div>
                                  <div className="flex justify-between">
                                    <span className="text-slate-500">Longitude:</span>
                                    <span>{results.longitude}</span>
                                  </div>
                                  <Separator />
                                  <div className="flex justify-between">
                                    <span className="text-slate-500">ISP:</span>
                                    <span>{results.isp}</span>
                                  </div>
                                  <div className="flex justify-between">
                                    <span className="text-slate-500">Timezone:</span>
                                    <span>{results.timezone}</span>
                                  </div>
                                </div>
                              )}
                              {selectedTool === "social-media" && results && (
                                <div className="space-y-4">
                                  <div className="flex justify-between items-center">
                                    <span className="text-slate-500">Username:</span>
                                    <span className="font-medium">{results.username}</span>
                                  </div>
                                  <div>
                                    <div className="flex justify-between mb-2">
                                      <span className="text-slate-500">Profiles Found:</span>
                                      <Badge>{results.profiles.length}</Badge>
                                    </div>
                                    <div className="space-y-3">
                                      {results.profiles.map((profile: any, index: number) => (
                                        <div key={index} className="bg-slate-50 p-3 rounded-md border flex justify-between items-center">
                                          <div className="flex items-center">
                                            <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 mr-3">
                                              <i className={`fab fa-${profile.platform.toLowerCase()}`}></i>
                                            </div>
                                            <div>
                                              <div className="font-medium">{profile.platform}</div>
                                              <div className="text-sm text-blue-600">{profile.url}</div>
                                            </div>
                                          </div>
                                          {profile.verified && (
                                            <Badge variant="outline" className="bg-green-50 text-green-600 border-green-200">
                                              <i className="fas fa-check-circle mr-1"></i> Verified
                                            </Badge>
                                          )}
                                        </div>
                                      ))}
                                    </div>
                                  </div>
                                </div>
                              )}
                              {/* Generic results for other tools */}
                              {!["whois", "dns", "subdomain", "ip-geo", "social-media"].includes(selectedTool || "") && results && (
                                <div className="space-y-3">
                                  <div className="flex justify-between">
                                    <span className="text-slate-500">Target:</span>
                                    <span className="font-medium">{results.target}</span>
                                  </div>
                                  <Separator />
                                  <div className="flex justify-between">
                                    <span className="text-slate-500">Timestamp:</span>
                                    <span>{new Date(results.timestamp).toLocaleString()}</span>
                                  </div>
                                  <div className="flex justify-between">
                                    <span className="text-slate-500">Status:</span>
                                    <Badge variant="outline" className="bg-green-50 text-green-600 border-green-200">
                                      {results.status}
                                    </Badge>
                                  </div>
                                  <Separator />
                                  <div>
                                    <span className="text-slate-500 block mb-2">Summary:</span>
                                    <p>{results.summary}</p>
                                  </div>
                                  
                                  {/* Display additional data if available */}
                                  {results.certificate && (
                                    <>
                                      <Separator />
                                      <div>
                                        <span className="text-slate-500 block mb-2">Certificate Details:</span>
                                        <div className="space-y-2 pl-2">
                                          <div className="flex justify-between">
                                            <span className="text-slate-500">Issuer:</span>
                                            <span>{results.certificate.issuer}</span>
                                          </div>
                                          <div className="flex justify-between">
                                            <span className="text-slate-500">Valid From:</span>
                                            <span>{results.certificate.validFrom}</span>
                                          </div>
                                          <div className="flex justify-between">
                                            <span className="text-slate-500">Valid To:</span>
                                            <span>{results.certificate.validTo}</span>
                                          </div>
                                        </div>
                                      </div>
                                    </>
                                  )}
                                  
                                  {results.emails && (
                                    <>
                                      <Separator />
                                      <div>
                                        <span className="text-slate-500 block mb-2">Email Addresses:</span>
                                        <div className="space-y-2">
                                          {results.emails.map((email: any, idx: number) => (
                                            <div key={idx} className="bg-slate-50 p-2 rounded border">
                                              <div className="flex justify-between">
                                                <span className="font-medium">{email.email}</span>
                                                <Badge variant="outline">{email.confidence}</Badge>
                                              </div>
                                              <div className="text-sm text-slate-500">Source: {email.source}</div>
                                            </div>
                                          ))}
                                        </div>
                                      </div>
                                    </>
                                  )}
                                  
                                  {results.phoneDetails && (
                                    <>
                                      <Separator />
                                      <div>
                                        <span className="text-slate-500 block mb-2">Phone Details:</span>
                                        <div className="space-y-2 pl-2">
                                          <div className="flex justify-between">
                                            <span className="text-slate-500">Country:</span>
                                            <span>{results.phoneDetails.countryCode}</span>
                                          </div>
                                          <div className="flex justify-between">
                                            <span className="text-slate-500">Carrier:</span>
                                            <span>{results.phoneDetails.carrier}</span>
                                          </div>
                                          <div className="flex justify-between">
                                            <span className="text-slate-500">Type:</span>
                                            <span>{results.phoneDetails.lineType}</span>
                                          </div>
                                          <div className="flex justify-between">
                                            <span className="text-slate-500">Location:</span>
                                            <span>{results.phoneDetails.location}</span>
                                          </div>
                                        </div>
                                      </div>
                                    </>
                                  )}
                                  
                                  {results.ports && (
                                    <>
                                      <Separator />
                                      <div>
                                        <span className="text-slate-500 block mb-2">Open Ports:</span>
                                        <div className="border rounded overflow-hidden">
                                          <table className="w-full">
                                            <thead>
                                              <tr className="bg-slate-50 border-b">
                                                <th className="text-left p-2 font-medium text-slate-500">Port</th>
                                                <th className="text-left p-2 font-medium text-slate-500">Service</th>
                                                <th className="text-left p-2 font-medium text-slate-500">State</th>
                                              </tr>
                                            </thead>
                                            <tbody>
                                              {results.ports.map((port: any, idx: number) => (
                                                <tr key={idx} className={idx % 2 === 0 ? 'bg-white' : 'bg-slate-50'}>
                                                  <td className="p-2">{port.port}</td>
                                                  <td className="p-2">{port.service}</td>
                                                  <td className="p-2">
                                                    <Badge variant="outline" className={
                                                      port.state === 'open' ? 'bg-green-50 text-green-600 border-green-200' :
                                                      port.state === 'filtered' ? 'bg-yellow-50 text-yellow-600 border-yellow-200' :
                                                      'bg-red-50 text-red-600 border-red-200'
                                                    }>
                                                      {port.state}
                                                    </Badge>
                                                  </td>
                                                </tr>
                                              ))}
                                            </tbody>
                                          </table>
                                        </div>
                                      </div>
                                    </>
                                  )}
                                </div>
                              )}
                            </div>
                          </ScrollArea>
                        </div>
                      )}
                    </div>
                  </CardContent>
                )}
              </Card>
            ))}
          </div>
        </div>
        {/* Status Bar */}
        <div className="h-8 bg-slate-800 text-slate-300 flex items-center px-4 text-xs">
          <div className="flex items-center">
            <i className="fas fa-search mr-2"></i>
            <span className="font-medium">OSINT Tools</span>
            <span className="mx-2">•</span>
            <span>Version {toolsData.metadata.version}</span>
          </div>
          <div className="ml-auto flex items-center space-x-4">
            <div className="flex items-center">
              <i className="fas fa-database mr-1"></i>
              <span>{toolsData.metadata.toolCount} Tools Available</span>
            </div>
            <div className="flex items-center">
              <i className="fas fa-clock mr-1"></i>
              <span>{new Date().toLocaleDateString()}</span>
            </div>
            <div className="flex items-center">
              <span className="w-2 h-2 rounded-full bg-green-500 mr-1"></span>
              <span>API Connected</span>
            </div>
          </div>
        </div>
      </div>
      {/* Export Dialog */}
      <Dialog open={showExportDialog} onOpenChange={setShowExportDialog}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Export Results</DialogTitle>
            <DialogDescription>
              Choose a format to export your intelligence data
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
              <label htmlFor="export-format" className="text-right">Format</label>
              <Select defaultValue="csv">
                <SelectTrigger className="col-span-3">
                  <SelectValue placeholder="Select format" />
                </SelectTrigger>
                <SelectContent>
                  {toolsData.exportFormats.map((format: any) => (
                    <SelectItem key={format.id} value={format.id}>
                      {format.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <label htmlFor="include-meta" className="text-right">Include</label>
              <div className="col-span-3 space-y-2">
                <div className="flex items-center space-x-2">
                  <input type="checkbox" id="include-meta" defaultChecked className="rounded" />
                  <label htmlFor="include-meta">Include metadata</label>
                </div>
                <div className="flex items-center space-x-2">
                  <input type="checkbox" id="include-timestamp" defaultChecked className="rounded" />
                  <label htmlFor="include-timestamp">Include timestamp</label>
                </div>
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowExportDialog(false)} className="!rounded-button whitespace-nowrap">
              Cancel
            </Button>
            <Button onClick={handleExport} className="!rounded-button whitespace-nowrap">
              <i className="fas fa-download mr-2"></i>
              Export
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default App;