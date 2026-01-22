import React, { useState } from 'react';
import type { TabType } from './TeamsSidebar';
import { RTFDashboard } from './RTFDashboard';
import { UsersManagement } from './UsersManagement';
import { AuditLogs } from './AuditLogs';
import { LicenseInfo } from './LicenseInfo';
import { Button } from '@/components/ui/button';
import { ChevronLeft } from 'lucide-react';

export const TeamsLayout: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabType>('dashboard');

  const handleTabChange = (tab: TabType) => {
    setActiveTab(tab);
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <RTFDashboard onTabChange={handleTabChange} />;
      case 'users':
        return <UsersManagement activeTab={activeTab} onTabChange={handleTabChange} />;
      case 'audit-logs':
        return <AuditLogs activeTab={activeTab} onTabChange={handleTabChange} />;
      case 'license':
        return <LicenseInfo activeTab={activeTab} onTabChange={handleTabChange} />;
      default:
        return <RTFDashboard onTabChange={handleTabChange} />;
    }
  };

  return (
    <div className="w-full h-full min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/20 to-slate-50">
      {/* Back to Dashboard Button - Only show when not on dashboard */}
      {activeTab !== 'dashboard' && (
        <div className="sticky top-0 z-10 bg-white/80 backdrop-blur-sm border-b border-gray-200 shadow-sm">
          <div className="max-w-7xl mx-auto px-6 md:px-8 lg:px-12 py-4">
            <Button
              variant="ghost"
              className="gap-2 hover:bg-blue-50 hover:text-blue-700 transition-colors"
              onClick={() => handleTabChange('dashboard')}
            >
              <ChevronLeft className="w-4 h-4" />
              Back to Dashboard
            </Button>
          </div>
        </div>
      )}
      
      <main className="w-full overflow-auto">
        {renderContent()}
      </main>
    </div>
  );
};

