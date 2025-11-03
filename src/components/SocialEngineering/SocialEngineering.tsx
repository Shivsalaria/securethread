import React, { useState } from 'react';
import { Input } from "@/components/ui/input";
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger, } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import socialEngineeringData from './social-engineering-json.json';
import { Link } from 'react-router-dom';
import ScrollToTop from '../common/ScrollToTop';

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

    const tool = getToolById(toolId);
    if (tool && tool.templateOptions) {
    }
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
    <div id="social-engineering-content" className="flex h-screen bg-slate-50 text-slate-900 overflow-hidden">
      <ScrollToTop targetId="social-engineering-content" />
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
                className={`overflow-hidden transition-all duration-200 ${selectedTool === tool.id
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