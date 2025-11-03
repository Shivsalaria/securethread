import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger, } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Progress } from "@/components/ui/progress";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import socialEngineeringData from './social-engineering-json.json';
import { Link } from 'react-router-dom';

interface Tool {
  id: string;
  name: string;
  description: string;
  icon: string;
  category: string;
  templateOptions?: {
    targetAudience?: string[];
    urgencyLevel?: string[];
    includeCompanyLogo?: boolean;
    includeAttachment?: boolean;
    industry?: string[];
    role?: string[];
    ageRange?: string[];
    experienceLevel?: string[];
    includeSocial?: boolean;
    includeBackground?: boolean;
  };
  inputType?: string;
  inputPlaceholder?: string;
  sampleResponse: any;
  previewType?: string;
}

interface Tools {
  [key: string]: Tool[];
  phishing: Tool[];
  pretexting: Tool[];
  baiting: Tool[];
  social: Tool[];
}

interface Metadata {
  version: string;
  created: string;
  author: string;
  description: string;
  legalNotice: string;
  toolCount: number;
}

const SocialEngineering: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>("phishing");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedTool, setSelectedTool] = useState<string | null>(null);
  const [inputValue, setInputValue] = useState<string>("");
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [results, setResults] = useState<any | null>(null);
  const [templateOptions, setTemplateOptions] = useState<any>({
    targetAudience: "corporate",
    urgencyLevel: "medium",
    includeCompanyLogo: true,
    includeAttachment: false
  });

  const tools: Tools = socialEngineeringData.socialEngineeringTools;
  const metadata: Metadata = socialEngineeringData.metadata;

  const getToolsByCategory = () => {
    return tools[activeCategory] || [];
  };

  const getToolById = (id: string) => {
    for (const category in tools) {
      const found = tools[category].find((tool: any) => tool.id === id);
      if (found) return found;
    }
    return null;
  };

  const handleSearch = (query: string) => {
    setSearchQuery(query);
  };

  const filteredTools = () => {
    if (!searchQuery) return getToolsByCategory();
    
    const allTools = Object.values(tools).flat();
    return allTools.filter((tool: any) =>
      tool.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tool.description.toLowerCase().includes(searchQuery.toLowerCase())
    );
  };

  const handleToolSelect = (toolId: string) => {
    setSelectedTool(toolId);
    setInputValue("");
    setResults(null);
    
    const tool = getToolById(toolId);
    if (tool && tool.templateOptions) {
      setTemplateOptions({
        targetAudience: tool.templateOptions.targetAudience?.[0] || "corporate",
        urgencyLevel: tool.templateOptions.urgencyLevel?.[0] || "medium",
        includeCompanyLogo: tool.templateOptions.includeCompanyLogo ?? true,
        includeAttachment: tool.templateOptions.includeAttachment ?? false
      });
    }
  };

  const handleGenerate = () => {
    if (!inputValue.trim() && selectedTool !== "persona-generator") return;
    setIsLoading(true);
    
    // Simulate API call with timeout
    setTimeout(() => {
      const tool = getToolById(selectedTool || "");
      
      // Generate mock results based on the tool's sampleResponse in JSON
      let mockResults = null;
      
      if (tool && tool.sampleResponse) {
        // Use the sampleResponse from JSON data
        mockResults = {...tool.sampleResponse};
        
        // Customize based on input if needed
        if (inputValue) {
          if (selectedTool === "email-template") {
            mockResults.body = mockResults.body.replace("[TARGET]", inputValue);
          } else if (tool.inputType) {
            mockResults.target = inputValue;
          }
        }
        
        // Apply template options for email-template
        if (selectedTool === "email-template") {
          mockResults.targetAudience = templateOptions.targetAudience;
          mockResults.urgencyLevel = templateOptions.urgencyLevel;
          mockResults.includesLogo = templateOptions.includeCompanyLogo;
          mockResults.includesAttachment = templateOptions.includeAttachment;
        }
      } else {
        // Fallback for any tools without sampleResponse
        mockResults = {
          target: inputValue || "Generic Target",
          timestamp: new Date().toISOString(),
          status: "completed",
          summary: "Social engineering template generated successfully",
          riskLevel: "Medium",
          detectionDifficulty: "Moderate",
          effectivenessRating: "75%",
          legalDisclaimer: "This tool is for authorized security testing and education only. Use responsibly and ethically."
        };
      }
      
      setResults(mockResults);
      setIsLoading(false);
    }, 1500);
  };

  const handleClearResults = () => {
    setResults(null);
    setInputValue("");
  };

  if (Object.keys(tools).length === 0) {
    return (
      <div className="flex h-screen items-center justify-center">
        <div className="text-center">
          <Progress value={65} className="w-64 mb-4" />
          <p>Loading social engineering tools...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-slate-50 text-slate-900 overflow-hidden">
      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-6">
          <div className="flex items-center">
            <Link
              to="/"
              data-readdy="true"
              className="mr-4 text-slate-500 hover:text-slate-700 cursor-pointer"
            >
              <i className="fas fa-arrow-left"></i>
            </Link>
            <h1 className="text-xl font-semibold">Social Engineering Tools</h1>
            <Badge variant="outline" className="ml-3 bg-red-50 text-red-600 border-red-200">
              <i className="fas fa-shield-alt mr-1"></i> For Ethical Use Only
            </Badge>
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
            <Tabs defaultValue="phishing" value={activeCategory} onValueChange={setActiveCategory} className="w-full">
              <TabsList className="grid w-full grid-cols-4 mb-6">
                <TabsTrigger value="phishing" className="!rounded-button whitespace-nowrap">
                  <i className="fas fa-envelope-open-text mr-2"></i>
                  Phishing Templates
                </TabsTrigger>
                <TabsTrigger value="pretexting" className="!rounded-button whitespace-nowrap">
                  <i className="fas fa-theater-masks mr-2"></i>
                  Pretexting Scenarios
                </TabsTrigger>
                <TabsTrigger value="baiting" className="!rounded-button whitespace-nowrap">
                  <i className="fas fa-fishing-hook mr-2"></i>
                  Baiting Tools
                </TabsTrigger>
                <TabsTrigger value="social" className="!rounded-button whitespace-nowrap">
                  <i className="fas fa-users-cog mr-2"></i>
                  Social Media Tools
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
                      {tool.id === "email-template" && (
                        <>
                          <div className="space-y-3">
                            <div>
                              <Label htmlFor="target-name">Target Name or Organization</Label>
                              <Input
                                id="target-name"
                                placeholder={tool.inputPlaceholder || "Enter target name or organization"}
                                value={inputValue}
                                onChange={(e) => setInputValue(e.target.value)}
                                className="mt-1"
                              />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                              <div>
                                <Label htmlFor="target-audience">Target Audience</Label>
                                <Select
                                  value={templateOptions.targetAudience}
                                  onValueChange={(value) => setTemplateOptions({...templateOptions, targetAudience: value})}
                                >
                                  <SelectTrigger id="target-audience" className="mt-1">
                                    <SelectValue placeholder="Select audience" />
                                  </SelectTrigger>
                                  <SelectContent>
                                    {tool.templateOptions?.targetAudience.map((audience: string) => (
                                      <SelectItem key={audience} value={audience}>{audience.charAt(0).toUpperCase() + audience.slice(1)}</SelectItem>
                                    ))}
                                  </SelectContent>
                                </Select>
                              </div>
                              <div>
                                <Label htmlFor="urgency-level">Urgency Level</Label>
                                <Select
                                  value={templateOptions.urgencyLevel}
                                  onValueChange={(value) => setTemplateOptions({...templateOptions, urgencyLevel: value})}
                                >
                                  <SelectTrigger id="urgency-level" className="mt-1">
                                    <SelectValue placeholder="Select urgency" />
                                  </SelectTrigger>
                                  <SelectContent>
                                    {tool.templateOptions?.urgencyLevel.map((level: string) => (
                                      <SelectItem key={level} value={level}>{level.charAt(0).toUpperCase() + level.slice(1)}</SelectItem>
                                    ))}
                                  </SelectContent>
                                </Select>
                              </div>
                            </div>
                            <div className="flex items-center justify-between">
                              <div className="flex items-center space-x-2">
                                <Switch
                                  id="include-logo"
                                  checked={templateOptions.includeCompanyLogo}
                                  onCheckedChange={(checked) => setTemplateOptions({...templateOptions, includeCompanyLogo: checked})}
                                />
                                <Label htmlFor="include-logo">Include Company Logo</Label>
                              </div>
                              <div className="flex items-center space-x-2">
                                <Switch
                                  id="include-attachment"
                                  checked={templateOptions.includeAttachment}
                                  onCheckedChange={(checked) => setTemplateOptions({...templateOptions, includeAttachment: checked})}
                                />
                                <Label htmlFor="include-attachment">Include Attachment</Label>
                              </div>
                            </div>
                          </div>
                        </>
                      )}
                      {tool.id === "persona-generator" && (
                        <>
                          <div className="space-y-3">
                            <div className="grid grid-cols-2 gap-4">
                              <div>
                                <Label htmlFor="persona-industry">Industry</Label>
                                <Select defaultValue={tool.templateOptions?.industry[0] || "technology"}>
                                  <SelectTrigger id="persona-industry" className="mt-1">
                                    <SelectValue placeholder="Select industry" />
                                  </SelectTrigger>
                                  <SelectContent>
                                    {tool.templateOptions?.industry.map((industry: string) => (
                                      <SelectItem key={industry} value={industry}>{industry.charAt(0).toUpperCase() + industry.slice(1)}</SelectItem>
                                    ))}
                                  </SelectContent>
                                </Select>
                              </div>
                              <div>
                                <Label htmlFor="persona-role">Role</Label>
                                <Select defaultValue={tool.templateOptions?.role[0] || "it-support"}>
                                  <SelectTrigger id="persona-role" className="mt-1">
                                    <SelectValue placeholder="Select role" />
                                  </SelectTrigger>
                                  <SelectContent>
                                    {tool.templateOptions?.role.map((role: string) => (
                                      <SelectItem key={role} value={role}>
                                        {role === "it-support" ? "IT Support" :
                                         role === "hr" ? "Human Resources" :
                                         role.charAt(0).toUpperCase() + role.slice(1)}
                                      </SelectItem>
                                    ))}
                                  </SelectContent>
                                </Select>
                              </div>
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                              <div>
                                <Label htmlFor="persona-age">Age Range</Label>
                                <Select defaultValue={tool.templateOptions?.ageRange[0] || "30-40"}>
                                  <SelectTrigger id="persona-age" className="mt-1">
                                    <SelectValue placeholder="Select age range" />
                                  </SelectTrigger>
                                  <SelectContent>
                                    {tool.templateOptions?.ageRange.map((range: string) => (
                                      <SelectItem key={range} value={range}>{range}</SelectItem>
                                    ))}
                                  </SelectContent>
                                </Select>
                              </div>
                              <div>
                                <Label htmlFor="persona-experience">Experience Level</Label>
                                <Select defaultValue={tool.templateOptions?.experienceLevel[0] || "experienced"}>
                                  <SelectTrigger id="persona-experience" className="mt-1">
                                    <SelectValue placeholder="Select experience" />
                                  </SelectTrigger>
                                  <SelectContent>
                                    {tool.templateOptions?.experienceLevel.map((level: string) => (
                                      <SelectItem key={level} value={level}>
                                        {level.charAt(0).toUpperCase() + level.slice(1)}
                                      </SelectItem>
                                    ))}
                                  </SelectContent>
                                </Select>
                              </div>
                            </div>
                            <div className="flex items-center justify-between">
                              <div className="flex items-center space-x-2">
                                <Switch id="include-social" defaultChecked={tool.templateOptions?.includeSocial} />
                                <Label htmlFor="include-social">Include Social Profiles</Label>
                              </div>
                              <div className="flex items-center space-x-2">
                                <Switch id="include-background" defaultChecked={tool.templateOptions?.includeBackground} />
                                <Label htmlFor="include-background">Include Background</Label>
                              </div>
                            </div>
                          </div>
                        </>
                      )}
                      {tool.id !== "email-template" && tool.id !== "persona-generator" && (
                        <div className="flex space-x-2">
                          <Input
                            placeholder={tool.inputPlaceholder || "Enter target information"}
                            value={inputValue}
                            onChange={(e) => setInputValue(e.target.value)}
                            className="flex-1"
                          />
                        </div>
                      )}
                      <div className="flex justify-end space-x-2">
                        <Button
                          onClick={handleGenerate}
                          disabled={isLoading || (!inputValue.trim() && tool.id !== "persona-generator")}
                          className="!rounded-button whitespace-nowrap"
                        >
                          {isLoading ? (
                            <>
                              <i className="fas fa-circle-notch fa-spin mr-2"></i>
                              Generating
                            </>
                          ) : (
                            <>
                              <i className="fas fa-bolt mr-2"></i>
                              Generate
                            </>
                          )}
                        </Button>
                      </div>
                      {isLoading && (
                        <div className="py-8 flex flex-col items-center justify-center text-slate-500">
                          <Progress value={65} className="w-full mb-4" />
                          <p>Creating social engineering template...</p>
                        </div>
                      )}
                      {results && !isLoading && (
                        <div className="mt-4 border rounded-md overflow-hidden">
                          <div className="bg-slate-50 p-3 border-b flex justify-between items-center">
                            <div className="font-medium">Generated Template</div>
                            <div className="flex space-x-2">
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
                              {selectedTool === "email-template" && results && (
                                <div className="space-y-4">
                                  <div className="bg-white border rounded-md p-3">
                                    <div className="font-medium mb-1">Subject:</div>
                                    <div className="text-sm bg-slate-50 p-2 rounded">{results.subject}</div>
                                  </div>
                                  <div className="bg-white border rounded-md p-3">
                                    <div className="font-medium mb-1">Email Body:</div>
                                    <div className="text-sm bg-slate-50 p-2 rounded whitespace-pre-line">{results.body}</div>
                                  </div>
                                  <Separator />
                                  <div className="grid grid-cols-2 gap-4">
                                    <div>
                                      <div className="text-sm text-slate-500 mb-1">Target Audience:</div>
                                      <Badge variant="outline" className="capitalize">{results.targetAudience}</Badge>
                                    </div>
                                    <div>
                                      <div className="text-sm text-slate-500 mb-1">Urgency Level:</div>
                                      <Badge
                                        variant="outline"
                                        className={`capitalize ${
                                          results.urgencyLevel === 'high' || results.urgencyLevel === 'critical'
                                            ? 'bg-red-50 text-red-600 border-red-200'
                                            : results.urgencyLevel === 'medium'
                                              ? 'bg-yellow-50 text-yellow-600 border-yellow-200'
                                              : 'bg-blue-50 text-blue-600 border-blue-200'
                                        }`}
                                      >
                                        {results.urgencyLevel}
                                      </Badge>
                                    </div>
                                  </div>
                                  <div className="grid grid-cols-2 gap-4">
                                    <div>
                                      <div className="text-sm text-slate-500 mb-1">Includes Company Logo:</div>
                                      <Badge variant="outline" className={results.includesLogo ? 'bg-green-50 text-green-600 border-green-200' : 'bg-slate-100'}>
                                        {results.includesLogo ? 'Yes' : 'No'}
                                      </Badge>
                                    </div>
                                    <div>
                                      <div className="text-sm text-slate-500 mb-1">Includes Attachment:</div>
                                      <Badge variant="outline" className={results.includesAttachment ? 'bg-green-50 text-green-600 border-green-200' : 'bg-slate-100'}>
                                        {results.includesAttachment ? 'Yes' : 'No'}
                                      </Badge>
                                    </div>
                                  </div>
                                  <Separator />
                                  <div className="grid grid-cols-2 gap-4">
                                    <div>
                                      <div className="text-sm text-slate-500 mb-1">Estimated Success Rate:</div>
                                      <div className="font-medium text-green-600">{results.successRate}</div>
                                    </div>
                                    <div>
                                      <div className="text-sm text-slate-500 mb-1">Estimated Detection Rate:</div>
                                      <div className="font-medium text-blue-600">{results.detectionRate}</div>
                                    </div>
                                  </div>
                                </div>
                              )}
                              {selectedTool === "persona-generator" && results && (
                                <div className="space-y-4">
                                  <div className="flex items-center space-x-4">
                                    <div className="w-16 h-16 rounded-full bg-blue-100 flex items-center justify-center text-blue-600">
                                      <i className="fas fa-user-tie text-2xl"></i>
                                    </div>
                                    <div>
                                      <div className="text-xl font-medium">{results.name}</div>
                                      <div className="text-slate-500">{results.age} years old • {results.occupation}</div>
                                    </div>
                                  </div>
                                  <Separator />
                                  <div>
                                    <div className="text-sm text-slate-500 mb-1">Employment:</div>
                                    <div className="font-medium">{results.employer}</div>
                                  </div>
                                  <div>
                                    <div className="text-sm text-slate-500 mb-1">Background:</div>
                                    <div className="text-sm">{results.background}</div>
                                  </div>
                                  <div>
                                    <div className="text-sm text-slate-500 mb-1">Contact Information:</div>
                                    <div className="grid grid-cols-2 gap-2 text-sm">
                                      <div>
                                        <i className="fas fa-envelope mr-2 text-slate-400"></i>
                                        {results.email}
                                      </div>
                                      <div>
                                        <i className="fas fa-phone mr-2 text-slate-400"></i>
                                        {results.phoneNumber}
                                      </div>
                                    </div>
                                  </div>
                                  <div>
                                    <div className="text-sm text-slate-500 mb-1">Social Profiles:</div>
                                    <div className="flex space-x-2">
                                      {results.socialProfiles.map((profile: string, index: number) => (
                                        <Badge key={index} variant="outline" className="bg-blue-50 text-blue-600 border-blue-200">
                                          <i className={`fab fa-${profile.toLowerCase()} mr-1`}></i>
                                          {profile}
                                        </Badge>
                                      ))}
                                    </div>
                                  </div>
                                  <div>
                                    <div className="text-sm text-slate-500 mb-1">Knowledge Areas:</div>
                                    <div className="flex flex-wrap gap-2">
                                      {results.knowledgeAreas.map((area: string, index: number) => (
                                        <Badge key={index} variant="outline">{area}</Badge>
                                      ))}
                                    </div>
                                  </div>
                                  <div>
                                    <div className="text-sm text-slate-500 mb-1">Personal Details:</div>
                                    <div className="text-sm">{results.personalDetails}</div>
                                  </div>
                                </div>
                              )}
                              {selectedTool === "profile-cloner" && results && (
                                <div className="space-y-4">
                                  <div className="flex justify-between items-center">
                                    <div className="font-medium">Original Profile:</div>
                                    <Badge variant="outline" className="bg-blue-50 text-blue-600 border-blue-200">
                                      {results.originalProfile}
                                    </Badge>
                                  </div>
                                  <Separator />
                                  <div>
                                    <div className="text-sm text-slate-500 mb-1">Elements to Clone:</div>
                                    <ul className="list-disc pl-5 space-y-1 text-sm">
                                      {results.clonedElements.map((element: string, index: number) => (
                                        <li key={index}>{element}</li>
                                      ))}
                                    </ul>
                                  </div>
                                  <div>
                                    <div className="text-sm text-slate-500 mb-1">Risk Assessment:</div>
                                    <Badge variant="outline" className="bg-yellow-50 text-yellow-600 border-yellow-200">
                                      {results.riskAssessment}
                                    </Badge>
                                  </div>
                                  <div>
                                    <div className="text-sm text-slate-500 mb-1">Detection Avoidance Techniques:</div>
                                    <ul className="list-disc pl-5 space-y-1 text-sm">
                                      {results.detectionAvoidance.map((technique: string, index: number) => (
                                        <li key={index}>{technique}</li>
                                      ))}
                                    </ul>
                                  </div>
                                  <div className="bg-red-50 border border-red-200 rounded p-3 text-sm text-red-600">
                                    <div className="font-medium mb-1">Legal Warning:</div>
                                    <p>{results.legalWarning}</p>
                                  </div>
                                </div>
                              )}
                              {selectedTool === "usb-drop" && results && (
                                <div className="space-y-4">
                                  <div className="flex justify-between items-center">
                                    <div className="font-medium">Campaign:</div>
                                    <Badge variant="outline" className="bg-blue-50 text-blue-600 border-blue-200">
                                      {results.campaignName}
                                    </Badge>
                                  </div>
                                  <div className="grid grid-cols-2 gap-4">
                                    <div>
                                      <div className="text-sm text-slate-500 mb-1">Device Type:</div>
                                      <div>{results.deviceType}</div>
                                    </div>
                                    <div>
                                      <div className="text-sm text-slate-500 mb-1">Quantity:</div>
                                      <div>{results.quantity} devices</div>
                                    </div>
                                  </div>
                                  <Separator />
                                  <div>
                                    <div className="text-sm text-slate-500 mb-1">Drop Locations:</div>
                                    <ul className="list-disc pl-5 space-y-1 text-sm">
                                      {results.locations.map((location: string, index: number) => (
                                        <li key={index}>{location}</li>
                                      ))}
                                    </ul>
                                  </div>
                                  <div>
                                    <div className="text-sm text-slate-500 mb-1">Device Contents:</div>
                                    <ul className="list-disc pl-5 space-y-1 text-sm">
                                      {results.contents.map((content: string, index: number) => (
                                        <li key={index}>{content}</li>
                                      ))}
                                    </ul>
                                  </div>
                                  <div>
                                    <div className="text-sm text-slate-500 mb-1">Tracking Method:</div>
                                    <div className="text-sm">{results.trackingMethod}</div>
                                  </div>
                                  <Separator />
                                  <div>
                                    <div className="text-sm text-slate-500 mb-1">Expected Results:</div>
                                    <div className="text-sm">{results.expectedResults}</div>
                                  </div>
                                  <div>
                                    <div className="text-sm text-slate-500 mb-1">Security Awareness Value:</div>
                                    <div className="text-sm">{results.securityAwareness}</div>
                                  </div>
                                </div>
                              )}
                              {/* Generic results for other tools */}
                              {!["email-template", "persona-generator", "profile-cloner", "usb-drop"].includes(selectedTool || "") && results && (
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
                                    <Badge variant="outline" className="bg-green-50 text-green-600 border-green-200 capitalize">
                                      {results.status}
                                    </Badge>
                                  </div>
                                  <Separator />
                                  <div>
                                    <span className="text-slate-500 block mb-2">Summary:</span>
                                    <p className="text-sm">{results.summary}</p>
                                  </div>
                                  <div className="grid grid-cols-3 gap-4">
                                    <div>
                                      <div className="text-sm text-slate-500 mb-1">Risk Level:</div>
                                      <Badge
                                        variant="outline"
                                        className={`
                                          ${results.riskLevel === 'High'
                                            ? 'bg-red-50 text-red-600 border-red-200'
                                            : results.riskLevel === 'Medium'
                                              ? 'bg-yellow-50 text-yellow-600 border-yellow-200'
                                              : 'bg-blue-50 text-blue-600 border-blue-200'
                                          }
                                        `}
                                      >
                                        {results.riskLevel}
                                      </Badge>
                                    </div>
                                    <div>
                                      <div className="text-sm text-slate-500 mb-1">Detection:</div>
                                      <div className="text-sm">{results.detectionDifficulty}</div>
                                    </div>
                                    <div>
                                      <div className="text-sm text-slate-500 mb-1">Effectiveness:</div>
                                      <div className="text-sm font-medium text-green-600">{results.effectivenessRating}</div>
                                    </div>
                                  </div>
                                  <div className="bg-slate-50 border rounded p-3 text-sm text-slate-600 mt-2">
                                    <div className="font-medium mb-1">Legal Disclaimer:</div>
                                    <p>{results.legalDisclaimer}</p>
                                  </div>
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
            <i className="fas fa-user-ninja mr-2"></i>
            <span className="font-medium">Social Engineering Tools</span>
            <span className="mx-2">•</span>
            <span>Version {metadata.version || "3.1.0"}</span>
          </div>
          <div className="ml-auto flex items-center space-x-4">
            <div className="flex items-center">
              <i className="fas fa-shield-alt mr-1"></i>
              <span>Educational Use Only</span>
            </div>
            <div className="flex items-center">
              <i className="fas fa-tools mr-1"></i>
              <span>{metadata.toolCount || 16} Tools Available</span>
            </div>
            <div className="flex items-center">
              <i className="fas fa-clock mr-1"></i>
              <span>{metadata.created || "May 2, 2025"}</span>
            </div>
            <div className="flex items-center">
              <span className="w-2 h-2 rounded-full bg-green-500 mr-1"></span>
              <span>API Connected</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SocialEngineering;