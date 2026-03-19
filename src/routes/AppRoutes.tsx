import React from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Layout from '../components/layout/Layout';
import Dashboard from '../components/dashboard/home/Dashboard';
import { UsersManagement } from '../components/dashboard/teams/UsersManagement';
import { AuditLogs } from '../components/dashboard/teams/AuditLogs';
import { SystemLogs } from '../components/dashboard/teams/SystemLogs';
import { LicenseInfo } from '../components/dashboard/teams/LicenseInfo';
import { Performance } from '../components/dashboard/teams/Performance';
import Profile from '../components/profile/Profile';
import { frameworkData } from '../components/layout/Routes';
import TechniquePage from '../components/common/TechniquePage';
import SignIn from '../components/auth/SignIn';
import ForgotPassword from '../modules/auth/components/ForgotPassword';
import ResetPassword from '../modules/auth/components/ResetPassword';
import VerifyEmail from '../modules/auth/components/VerifyEmail';
import HostEndpointDialog from '../components/auth/HostEndpointDialog';
import { useAppDispatch, useAppSelector } from '@/redux/store/hooks';
import { logoutUser } from '@/modules/auth/redux/asyncthunk/auth';
import AtlasHome from '../components/atlas/AtlasHome';
import AutomatedAIRedTeaming from '../components/Airedteaming/AutomatedAIRedTeaming';
import ScanDetailsPage from '../components/Airedteaming/ScanDetailsPage';
import { C2Channel } from '../components/C2Channel/C2Channel';
import AttackHome from '../components/mitre/MitreHome';
import ChatPage from '../components/chat/ChatPage';
import HomePage from '../components/Landing-page/HomePage';

type Profile = {
  id: string;
  name: string;
  target: string;
};

type NewProfileType = {
  name: string;
  target: string;
  description: string;
};

interface AppRoutesProps {
  isAuthenticated: boolean;
  activeProfile: string | null;
  setActiveProfile: React.Dispatch<React.SetStateAction<string | null>>;
  profiles: Profile[];
  showProfileDialog: boolean;
  setShowProfileDialog: (show: boolean) => void;
  newProfile: NewProfileType;
  setNewProfile: (profile: NewProfileType) => void;
  onAddProfile: () => void;
}

/**
 * Mapping of special routes that require custom components.
 * All other routes will use the generic TechniquePage component.
 */
const specialRoutes: Record<string, React.ComponentType<any>> = {
  '/dashboard/dashboard': Dashboard,
  '/dashboard/users': UsersManagement,
  '/dashboard/audit-logs': AuditLogs,
  '/dashboard/team-system-logs': SystemLogs,
  '/dashboard/performance': Performance,
  '/dashboard/team-performance': Performance,
  '/dashboard/license': LicenseInfo,
  '/dashboard/profile-2fa': Profile,
  '/dashboard/attack-ai-scope': AtlasHome,
  '/dashboard/attack-infra-scope': AttackHome,
  '/mitreAttack/attackHome/attack-infra-home': AttackHome,
  '/mitreAttack/attackHome/attack-home': AttackHome,
  '/mitreAtlas/atlasHome/attack-ai-home': AtlasHome,
  '/mitreAtlas/atlasHome/atlas-home': AtlasHome,
  '/mitreAtlas/atlasHome/ai-red-teaming': AutomatedAIRedTeaming,
  '/mitreAtlas/atlasHome/ai-red-teaming/scan-details': ScanDetailsPage,
  '/chat/chat': ChatPage,
};

/**
 * Helper function to normalize path for route matching
 */
const normalizePath = (path: string): string => {
  return path.toLowerCase().replace(/\s+/g, '-');
};

/**
 * Helper function to get route component
 */
const getRouteComponent = (path: string, categoryId?: string, techniqueName?: string, subtechniqueName?: string): React.ReactElement => {
  // Check if it's a special route
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  const SpecialComponent = specialRoutes[normalizedPath];
  
  if (SpecialComponent) {
    return <SpecialComponent />;
  }
  
  // Check if route is Command and Control - render C2Channel for all commandAndControl routes
  if (normalizedPath.includes('/commandAndControl/') || normalizedPath.startsWith('/commandAndControl')) {
    return <C2Channel />;
  }
  
  // Use generic TechniquePage for all other routes
  return <TechniquePage categoryId={categoryId} techniqueName={techniqueName} subtechniqueName={subtechniqueName} />;
};

const AppRoutes = ({
  isAuthenticated,
  activeProfile,
  setActiveProfile,
  profiles,
  showProfileDialog,
  setShowProfileDialog,
  newProfile,
  setNewProfile,
  onAddProfile
}: AppRoutesProps) => {
  const location = useLocation();
  const dispatch = useAppDispatch();
  const { user } = useAppSelector((state) => state.auth);
  const isAdmin = user?.role === 'ADMIN' || user?.role === 'SUPER_ADMIN';
  const isHostEndpointEmpty = !user?.hostEndpoint?.trim();

  const handleLogout = async () => {
    await dispatch(logoutUser()).unwrap();
  };
  
  // Public routes (unauthenticated access allowed)
  const isPublicRoute = location.pathname === '/' || 
                        location.pathname === '/signin' || 
                        location.pathname === '/forgot-password' || 
                        location.pathname === '/reset-password' ||
                        location.pathname.startsWith('/reset-password/') ||
                        location.pathname === '/verify-email';
  
  if (!isAuthenticated) {
    // If not authenticated and trying to access protected route, redirect to signin
    if (!isPublicRoute) {
      return <Navigate to="/signin" replace />;
    }
    const verifyEmailToken = new URLSearchParams(location.search).get('verify-email');
    if (verifyEmailToken && (location.pathname === '/signin')) {
      return (
        <Navigate
          to={`/verify-email?verify-email=${encodeURIComponent(verifyEmailToken)}`}
          replace
        />
      );
    }
    
    return (
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/signin" element={<SignIn />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password" element={<ResetPassword />} />
        <Route path="/reset-password/:token" element={<ResetPassword />} />
        <Route path="/verify-email" element={<VerifyEmail />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    );
  }


  // If authenticated and on public route, redirect to dashboard
  if (isPublicRoute) {
    return <Navigate to={isAdmin ? "/dashboard/dashboard" : "/dashboard/team-performance"} replace />;
  }

  // Show HostEndpointDialog only when hostEndpoint is empty
  if (isHostEndpointEmpty) {
    return (
      <HostEndpointDialog
        open={true}
        onVerified={() => {}}
      />
    );
  }
  
  return (
    <Layout
      activeProfile={activeProfile}
      setActiveProfile={setActiveProfile}
      profiles={profiles}
      showProfileDialog={showProfileDialog}
      setShowProfileDialog={setShowProfileDialog}
      newProfile={newProfile}
      setNewProfile={setNewProfile}
      onAddProfile={onAddProfile}
      onLogout={handleLogout}
    >
      <Routes>
        {/* Base routes */}
        <Route path="/" element={<Navigate to={isAdmin ? "/dashboard/dashboard" : "/dashboard/team-performance"} replace />} />
        <Route path="/dashboard" element={<Navigate to={isAdmin ? "/dashboard/dashboard" : "/dashboard/team-performance"} replace />} />
        <Route path="/dashboard/dashboard" element={isAdmin ? getRouteComponent('/dashboard/dashboard') : <Navigate to="/dashboard/team-performance" replace />} />
        <Route path="/dashboard/performance" element={getRouteComponent('/dashboard/performance')} />
        <Route path="/dashboard/team-performance" element={getRouteComponent('/dashboard/team-performance')} />
        <Route path="/dashboard/system-logs" element={<Navigate to="/dashboard/team-system-logs" replace />} />
        <Route path="/dashboard/team-system-logs" element={getRouteComponent('/dashboard/team-system-logs')} />
        <Route path="/dashboard/attack-ai-scope" element={isAdmin ? getRouteComponent('/dashboard/attack-ai-scope') : <Navigate to="/dashboard/team-performance" replace />} />
        <Route path="/dashboard/attack-infra-scope" element={isAdmin ? getRouteComponent('/dashboard/attack-infra-scope') : <Navigate to="/dashboard/team-performance" replace />} />
        <Route path="/profile" element={<Profile />} />
        
        {/* Special routes with custom components */}
        <Route path="/mitreAttack/attackHome/attack-infra-home" element={getRouteComponent('/mitreAttack/attackHome/attack-infra-home')} />
        <Route path="/mitreAttack/attackHome/attack-home" element={getRouteComponent('/mitreAttack/attackHome/attack-home')} />
        <Route path="/mitreAtlas/atlasHome/attack-ai-home" element={getRouteComponent('/mitreAtlas/atlasHome/attack-ai-home')} />
        <Route path="/mitreAtlas/atlasHome/atlas-home" element={getRouteComponent('/mitreAtlas/atlasHome/atlas-home')} />
        <Route path="/mitreAtlas/atlasHome/ai-red-teaming" element={getRouteComponent('/mitreAtlas/atlasHome/ai-red-teaming')} />
        <Route path="/mitreAtlas/atlasHome/ai-red-teaming/scan-details" element={getRouteComponent('/mitreAtlas/atlasHome/ai-red-teaming/scan-details')} />
        {/* Legacy route redirect for backward compatibility */}
        <Route path="/attackHome/attack-home" element={<Navigate to="/mitreAttack/attackHome/attack-infra-home" replace />} />
        <Route path="/reconnaissance/recon" element={<Dashboard />} />
        <Route path="/execution/payload-generation" element={getRouteComponent('/execution/payload-generation')} />
        <Route path="/initialAccess/cve-exploits" element={getRouteComponent('/initialAccess/cve-exploits')} />
        <Route path="/defenseEvasion/evasion-techniques" element={getRouteComponent('/defenseEvasion/evasion-techniques')} />
        <Route path="/initialAccess/social-engineering" element={getRouteComponent('/initialAccess/social-engineering')} />
        <Route path="/reconnaissance/osint" element={getRouteComponent('/reconnaissance/osint')} />
        <Route path="/persistence/persistence" element={getRouteComponent('/persistence/persistence')} />
        <Route path="/defenseEvasion/payload-encryption" element={getRouteComponent('/defenseEvasion/payload-encryption')} />
        <Route path="/initialAccess/phishing" element={getRouteComponent('/initialAccess/phishing')} />
        <Route path="/commandAndControl/c2-techniques" element={getRouteComponent('/commandAndControl/c2-techniques')} />
        <Route path="/initialAccess/exploit-public-facing-application/web-vulnerabilities" element={getRouteComponent('/initialAccess/exploit-public-facing-application/web-vulnerabilities')} />
        <Route path="/initialAccess/exploit-public-facing-application/api-vulnerabilities" element={getRouteComponent('/initialAccess/exploit-public-facing-application/api-vulnerabilities')} />
        <Route path="/initialAccess/exploit-public-facing-application/cve-exploitation" element={getRouteComponent('/initialAccess/exploit-public-facing-application/cve-exploitation')} />
        <Route path="/initialAccess/exploit-public-facing-application/zero-day-exploitation" element={getRouteComponent('/initialAccess/exploit-public-facing-application/zero-day-exploitation')} />
        <Route path="/initialAccess/external-remote-services/vpn-compromise" element={getRouteComponent('/initialAccess/external-remote-services/vpn-compromise')} />
        <Route path="/initialAccess/external-remote-services/rdp-exploitation" element={getRouteComponent('/initialAccess/external-remote-services/rdp-exploitation')} />
        <Route path="/initialAccess/external-remote-services/bruteforce-attacks" element={getRouteComponent('/initialAccess/external-remote-services/bruteforce-attacks')} />
        <Route path="/initialAccess/external-remote-services/credential-stuffing" element={getRouteComponent('/initialAccess/external-remote-services/credential-stuffing')} />
        <Route path="/initialAccess/hardware-based-attacks/hardware-additions" element={getRouteComponent('/initialAccess/hardware-based-attacks/hardware-additions')} />
        <Route path="/initialAccess/hardware-based-attacks/removable-media" element={getRouteComponent('/initialAccess/hardware-based-attacks/removable-media')} />
        <Route path="/initialAccess/hardware-based-attacks/supply-chain-compromise" element={getRouteComponent('/initialAccess/hardware-based-attacks/supply-chain-compromise')} />
        <Route path="/initialAccess/valid-accounts/default-credentials" element={getRouteComponent('/initialAccess/valid-accounts/default-credentials')} />
        <Route path="/initialAccess/valid-accounts/domain-accounts" element={getRouteComponent('/initialAccess/valid-accounts/domain-accounts')} />
        <Route path="/initialAccess/valid-accounts/local-accounts" element={getRouteComponent('/initialAccess/valid-accounts/local-accounts')} />
        <Route path="/initialAccess/valid-accounts/cloud-accounts" element={getRouteComponent('/initialAccess/valid-accounts/cloud-accounts')} />
        <Route path="/initialAccess/valid-accounts/trusted-relationship" element={getRouteComponent('/initialAccess/valid-accounts/trusted-relationship')} />
        <Route path="/reconnaissance/owasp" element={getRouteComponent('/reconnaissance/owasp')} />
        <Route path="/simulationDocs/simulation-docs" element={getRouteComponent('/simulationDocs/simulation-docs')} />
        <Route path="/credentialAccess/credential-access" element={getRouteComponent('/credentialAccess/credential-access')} />
        <Route path="/Other-Technologies/technologies" element={getRouteComponent('/Other-Technologies/technologies')} />
        
        {/* Dynamic routes for all techniques and subtechniques from frameworkData */}
        {frameworkData.map((category) => (
          <React.Fragment key={category.id}>
            {category.techniques.map((technique) => {
              const techniquePath = `/${category.id}/${normalizePath(technique.name)}`;
              const fullPath = techniquePath;
              
              return (
                <React.Fragment key={technique.name}>
                  <Route
                    path={techniquePath}
                    element={getRouteComponent(fullPath, category.id, technique.name)}
                  />
                  {technique.subtechniques?.map((subtechnique) => {
                    const subtechniquePath = `${techniquePath}/${normalizePath(subtechnique.name)}`;
                    return (
                    <Route
                      key={subtechnique.name}
                        path={subtechniquePath}
                        element={getRouteComponent(subtechniquePath, category.id, technique.name, subtechnique.name)}
                      />
                    );
                  })}
                </React.Fragment>
              );
            })}
            
            {/* Handle nested categories (like MITRE ATT&CK and MITRE ATLAS) */}
            {category.categories?.map((subCategory) => (
              <React.Fragment key={subCategory.id}>
                {subCategory.techniques.map((technique) => {
                  // Prefix with parent category ID to avoid conflicts (e.g., /mitreAttack/reconnaissance/... or /mitreAtlas/reconnaissance/...)
                  const techniquePath = `/${category.id}/${subCategory.id}/${normalizePath(technique.name)}`;
                  return (
                    <React.Fragment key={technique.name}>
                      <Route
                        path={techniquePath}
                        element={getRouteComponent(techniquePath, subCategory.id, technique.name)}
                      />
                      {technique.subtechniques?.map((subtechnique) => {
                        const subtechniquePath = `${techniquePath}/${normalizePath(subtechnique.name)}`;
                        return (
                          <Route
                            key={subtechnique.name}
                            path={subtechniquePath}
                            element={getRouteComponent(subtechniquePath, subCategory.id, technique.name, subtechnique.name)}
                          />
                        );
                      })}
                    </React.Fragment>
                  );
                })}
              </React.Fragment>
            ))}
          </React.Fragment>
        ))}
      </Routes>
    </Layout>
  );
};

export default AppRoutes;
