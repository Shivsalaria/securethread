import React from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Layout from '../components/layout/Layout';
import Dashboard from '../components/dashboard/home/Dashboard';
import Teams from '../components/dashboard/teams/Teams';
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

import PayloadGeneration from '../components/paylaod/PayloadGeneration';
import CVEExploitsDatabase from '../components/CveExploits/cveExploits';
import EvasionTechniques from '../components/DefenceEvasion/evasionTechniques';
import SocialEngineering from '../components/SocialEngineering/SocialEngineering';
import OSINT from '../components/osint/osint';
import Persistence from '../components/persistence/persistence';
import Crypters from '../components/DefenceEvasion/crypters';
import C2Framework from '../components/c2 Frameworks/c2Framework';
import Owasp from '../components/Owasp/owasp';
import SimulationDocs from '../components/Simulation-docs/simulationDocs';
import Phishing from '../components/InitialAccess/Phishing';
import WebVulnerabilities from '../components/InitialAccess/Web Vulnerabilities';
import ApiVulnerabilities from '../components/InitialAccess/API Vulnerabilities';
import ZeroDay from '../components/InitialAccess/Zero-day Exploitation';
import VPNCompromise from '../components/InitialAccess/VPN Compromise';
import RDPExploitation from '../components/InitialAccess/RDP Exploitation';
import BruteForce from '../components/InitialAccess/BruteForce Attacks';
import CredentialStuffing from '../components/InitialAccess/Credential Stuffing';
import HardwareAdditions from '../components/InitialAccess/Hardware Additions';
import RemovalMedia from '../components/InitialAccess/Removable Media';
import SupplyChainCompromise from '../components/InitialAccess/Supply Chain Compromise';
import DefaultCredentials from '../components/InitialAccess/Default Credentials';
import DomainAccounts from '../components/InitialAccess/Domain Accounts';
import LocalAccounts from '../components/InitialAccess/Local Accounts';
import CloudAccountsAccess from '../components/InitialAccess/Cloud Accounts';
import TrustedRelationship from '../components/InitialAccess/Trusted Relationship';
import MitreHome from '../components/mitre/MitreHome';
import AtlasHome from '../components/atlas/AtlasHome';
import AutomatedAIRedTeaming from '../components/Airedteaming/AutomatedAIRedTeaming';
import ScanDetailsPage from '../components/Airedteaming/ScanDetailsPage';
import CredentialAccess from '../components/credentials Access/credentialAccess';
import { C2Channel } from '../components/C2Channel/C2Channel';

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
  '/dashboard/teams': Teams,
  '/mitreAttack/mitreHome/mitre-home': MitreHome,
  '/mitreAtlas/atlasHome/atlas-home': AtlasHome,
  '/mitreAtlas/atlasHome/automated-ai-red-teaming': AutomatedAIRedTeaming,
  '/mitreAtlas/atlasHome/automated-ai-red-teaming/scan-details': ScanDetailsPage,
  '/execution/payload-generation': PayloadGeneration,
  '/initialAccess/cve-exploits': CVEExploitsDatabase,
  '/defenseEvasion/evasion-techniques': EvasionTechniques,
  '/initialAccess/social-engineering': SocialEngineering,
  '/reconnaissance/osint': OSINT,
  '/persistence/persistence': Persistence,
  '/defenseEvasion/payload-encryption': Crypters,
  '/initialAccess/phishing': Phishing,
  '/commandAndControl/c2-techniques': C2Framework,
  '/initialAccess/exploit-public-facing-application/web-vulnerabilities': WebVulnerabilities,
  '/initialAccess/exploit-public-facing-application/api-vulnerabilities': ApiVulnerabilities,
  '/initialAccess/exploit-public-facing-application/cve-exploitation': CVEExploitsDatabase,
  '/initialAccess/exploit-public-facing-application/zero-day-exploitation': ZeroDay,
  '/initialAccess/external-remote-services/vpn-compromise': VPNCompromise,
  '/initialAccess/external-remote-services/rdp-exploitation': RDPExploitation,
  '/initialAccess/external-remote-services/bruteforce-attacks': BruteForce,
  '/initialAccess/external-remote-services/credential-stuffing': CredentialStuffing,
  '/initialAccess/hardware-based-attacks/hardware-additions': HardwareAdditions,
  '/initialAccess/hardware-based-attacks/removable-media': RemovalMedia,
  '/initialAccess/hardware-based-attacks/supply-chain-compromise': SupplyChainCompromise,
  '/initialAccess/valid-accounts/default-credentials': DefaultCredentials,
  '/initialAccess/valid-accounts/domain-accounts': DomainAccounts,
  '/initialAccess/valid-accounts/local-accounts': LocalAccounts,
  '/initialAccess/valid-accounts/cloud-accounts': CloudAccountsAccess,
  '/initialAccess/valid-accounts/trusted-relationship': TrustedRelationship,
  '/reconnaissance/owasp': Owasp,
  '/simulationDocs/simulation-docs': SimulationDocs,
  '/credentialAccess/credential-access': CredentialAccess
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
    if (verifyEmailToken && (location.pathname === '/' || location.pathname === '/signin')) {
      return (
        <Navigate
          to={`/verify-email?verify-email=${encodeURIComponent(verifyEmailToken)}`}
          replace
        />
      );
    }
    
    return (
      <Routes>
        <Route path="/" element={<SignIn />} />
        <Route path="/signin" element={<SignIn />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password" element={<ResetPassword />} />
        <Route path="/reset-password/:token" element={<ResetPassword />} />
        <Route path="/verify-email" element={<VerifyEmail />} />
        <Route path="*" element={<Navigate to="/signin" replace />} />
      </Routes>
    );
  }

  // If authenticated and on public route, redirect to dashboard
  if (isPublicRoute) {
    return <Navigate to="/dashboard/dashboard" replace />;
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
        <Route path="/" element={<Navigate to="/dashboard/dashboard" replace />} />
        <Route path="/dashboard" element={<Navigate to="/dashboard/dashboard" replace />} />
        <Route path="/dashboard/dashboard" element={getRouteComponent('/dashboard/dashboard')} />
        <Route path="/dashboard/teams" element={getRouteComponent('/dashboard/teams')} />
        <Route path="/profile" element={<Profile />} />
        
        {/* Special routes with custom components */}
        <Route path="/mitreAttack/mitreHome/mitre-home" element={getRouteComponent('/mitreAttack/mitreHome/mitre-home')} />
        <Route path="/mitreAtlas/atlasHome/atlas-home" element={getRouteComponent('/mitreAtlas/atlasHome/atlas-home')} />
        <Route path="/mitreAtlas/atlasHome/automated-ai-red-teaming" element={getRouteComponent('/mitreAtlas/atlasHome/automated-ai-red-teaming')} />
        <Route path="/mitreAtlas/atlasHome/automated-ai-red-teaming/scan-details" element={getRouteComponent('/mitreAtlas/atlasHome/automated-ai-red-teaming/scan-details')} />
        {/* Legacy route redirect for backward compatibility */}
        <Route path="/mitreHome/mitre-home" element={<Navigate to="/mitreAttack/mitreHome/mitre-home" replace />} />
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
