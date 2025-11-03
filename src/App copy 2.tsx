import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Layout from './components/layout/Layout';
import Dashboard from './components/dashboard/Dashboard';
import PayloadGeneration from './components/paylaod/PayloadGeneration';
import CVEExploitsDatabase from './components/CveExploits/cveExploits';
import EvasionTechniques from './components/DefenceEvasion/evasionTechniques';
import SocialEngineering from './components/SocialEngineering/SocialEngineering';
import { frameworkData } from './components/layout/Routes';
import OSINT from './components/osint/osint';
import Persistence from './components/persistence/persistence';
import Crypters from './components/DefenceEvasion/crypters';
import { Toaster } from "@/components/ui/toaster";
import ExternalAppRoutes from './routes/AppRoutes';
import C2Framework from './components/c2 Frameworks/c2Framework';
import Owasp from './components/Owasp/owasp';
import SimulationDocs from './components/Simulation-docs/simulationDocs';
import Phishing from './components/InitialAccess/Phishing';
import WebVulnerabilities from './components/InitialAccess/Web Vulnerabilities';
import ApiVulnerabilities from './components/InitialAccess/API Vulnerabilities';
import ZeroDay from './components/InitialAccess/Zero-day Exploitation';
import VPNCompromise from './components/InitialAccess/VPN Compromise';
import RDPExploitation from './components/InitialAccess/RDP Exploitation';
import BruteForce from './components/InitialAccess/BruteForce Attacks';
import CredentialStuffing from './components/InitialAccess/Credential Stuffing';
import HardwareAdditions from './components/InitialAccess/Hardware Additions';
import RemovalMedia from './components/InitialAccess/Removable Media';
import SupplyChainCompromise from './components/InitialAccess/Supply Chain Compromise';
import DefaultCredentials from './components/InitialAccess/Default Credentials';
import DomainAccounts from './components/InitialAccess/Domain Accounts';
import LocalAccounts from './components/InitialAccess/Local Accounts';
import CloudAccountsAccess from './components/InitialAccess/Cloud Accounts';
import TrustedRelationship from './components/InitialAccess/Trusted Relationship';
import AutomatedExfiltration from './components/Exfiltration/Automated Exfiltration';
import DataTransferSizeLimits from './components/Exfiltration/Data Transfer Size Limits';
import ExfiltrationOverAlternativeProtocol from './components/Exfiltration/Exfiltration Over Alternative Protocol';
import ExfiltrationOverC2Channel from './components/Exfiltration/Exfiltration Over C2 Channel';
import ExfiltrationOverOtherNetworkMedium from './components/Exfiltration/Exfiltration Over Other Network Medium';
import ExfiltrationOverPhysicalMedium from './components/Exfiltration/Exfiltration Over Physical Medium';
import ExfiltrationOverWebService from './components/Exfiltration/Exfiltration Over Web Service';
import ScheduledTransfer from './components/Exfiltration/Scheduled Transfer';
import TransferDataToCloudAccount from './components/Exfiltration/Transfer Data to Cloud Account';
import RATDevelopment from './components/ResourcesDevelopment/RAT Development';
import MalwareDevelopment from './components/ResourcesDevelopment/Malware Development';
import ExploitDevelopment from './components/ResourcesDevelopment/Exploit Development';
import CVEResearch from './components/ResourcesDevelopment/CVE Research';
import ToolAcquisition from './components/ResourcesDevelopment/Tool Acquisition';
import ExploitTools from './components/ResourcesDevelopment/Exploit Tools';
import DigitalCertificates from './components/ResourcesDevelopment/Digital Certificates';
import CodeSigningCertificates from './components/ResourcesDevelopment/Code Signing Certificates';
import Domains from './components/ResourcesDevelopment/Domains';
import DNSServer from './components/ResourcesDevelopment/DNS Server';
import VirtualPrivateServer from './components/ResourcesDevelopment/Virtual Private Server';
import WebServices from './components/ResourcesDevelopment/Web Services';
import Botnet from './components/ResourcesDevelopment/Botnet';
import CompromiseInfrastructure from './components/ResourcesDevelopment/Compromise Infrastructure';
import SocialMediaAccounts from './components/ResourcesDevelopment/Social Media Accounts';
import EmailAccounts from './components/ResourcesDevelopment/Email Accounts';
import CloudAccountResourcesDevelopment from './components/ResourcesDevelopment/Cloud Accounts';
import HostInformation from './components/Reconnaissance/Host Information';
import OrganizationalInformation from './components/Reconnaissance/Organizational Information';
import NetworkInformation from './components/Reconnaissance/Network Information';
import IdentityInformation from './components/Reconnaissance/Identity Information';
import SearchVictimOwnedWebsites from './components/Reconnaissance/Search Victim-Owned Websites';
import SearchOpenWebsites from './components/Reconnaissance/Search Open Websites';
import SearchOpenTechnicalDatabases from './components/Reconnaissance/Search Open Technical Databases';
import SocialMediaIntelligence from './components/Reconnaissance/Social Media Intelligence';
import PortScanning from './components/Reconnaissance/Port Scanning';
import VulnerabilityScanning from './components/Reconnaissance/Vulnerability Scanning';
import AdversaryInTheMiddle from './components/Collections/AdversaryInTheMiddle';
import LLMNRAndNBTNSPoisoning from './components/Collections/LLMNRAndNBTNSPoisoning';
import ARPCachePoisoning from './components/Collections/ARPCachePoisoning';
import ArchiveCollectedData from './components/Collections/ArchiveCollectedData';
import AudioCapture from './components/Collections/AudioCapture';
import AutomatedCollection from './components/Collections/AutomatedCollection';
import BrowserSessionHijacking from './components/Collections/BrowserSessionHijacking';
import ClipboardData from './components/Collections/ClipboardData';
import DataFromCloudStorage from './components/Collections/DataFromCloudStorage';
import DataFromConfigRepository from './components/Collections/DataFromConfigRepository';
import DataFromInformationRepositories from './components/Collections/DataFromInformationRepositories';
import DataFromLocalSystem from './components/Collections/DataFromLocalSystem';
import DataFromNetworkSharedDrive from './components/Collections/DataFromNetworkSharedDrive';
import DataFromRemovableMedia from './components/Collections/DataFromRemovableMedia';
import DataStaged from './components/Collections/DataStaged';
import EmailCollection from './components/Collections/EmailCollection';
import InputCapture from './components/Collections/InputCapture';
import Keylogging from './components/Collections/Keylogging';
import WebPortalCapture from './components/Collections/WebPortalCapture';
import ScreenCapture from './components/Collections/ScreenCapture';
import VideoCapture from './components/Collections/VideoCapture';
import BitsJobs from './components/defense-evasion/BitsJobs';
import BuildImageOnHost from './components/defense-evasion/BuildImageOnHost';
import DebuggerEvasion from './components/defense-evasion/DebuggerEvasion';
import DeobfuscateDecode from './components/defense-evasion/DeobfuscateDecode';
import DeployContainer from './components/defense-evasion/DeployContainer';
import DirectVolumeAccess from './components/defense-evasion/DirectVolumeAccess';
import DomainTenantPolicyModification from './components/defense-evasion/DomainTenantPolicyModification';
import EmailSpoofing from './components/defense-evasion/EmailSpoofing';
import ExecutionGuardrails from './components/defense-evasion/ExecutionGuardrails';
import ExploitationForDefenseEvasion from './components/defense-evasion/ExploitationForDefenseEvasion';
import FileDirectoryPermissionsModification from './components/defense-evasion/FileDirectoryPermissionsModification';
import HideArtifacts from './components/defense-evasion/HideArtifacts';
import HiddenFilesAndDirectories from './components/defense-evasion/HiddenFilesAndDirectories';
import HiddenUsers from './components/defense-evasion/HiddenUsers';
import HiddenWindow from './components/defense-evasion/HiddenWindow';
import ImpairDefenses from './components/defense-evasion/ImpairDefenses';
import DisableOrModifyTools from './components/defense-evasion/DisableOrModifyTools';
import DisableWindowsEventLogging from './components/defense-evasion/DisableWindowsEventLogging';
import Impersonation from './components/defense-evasion/Impersonation';
import IndicatorRemoval from './components/defense-evasion/IndicatorRemoval';
import ClearCommandHistory from './components/defense-evasion/ClearCommandHistory';
import ClearWindowsEventLogs from './components/defense-evasion/ClearWindowsEventLogs';
import IndirectCommandExecution from './components/defense-evasion/IndirectCommandExecution';
import MasqueradeTaskOrService from './components/defense-evasion/MasqueradeTaskOrService';
import MatchLegitimateNameOrLocation from './components/defense-evasion/MatchLegitimateNameOrLocation';
import ModifyAuthenticationProcess from './components/defense-evasion/ModifyAuthenticationProcess';
import ModifyRegistrys from './components/defense-evasion/ModifyRegistry';
import ModifySystemImage from './components/defense-evasion/ModifySystemImage';
import NetworkBoundaryBridging from './components/defense-evasion/NetworkBoundaryBridging';
import NtfsFileAttributes from './components/defense-evasion/NtfsFileAttributes';
import ObfuscatedFilesOrInformation from './components/defense-evasion/ObfuscatedFilesOrInformation';
import BinaryPadding from './components/defense-evasion/BinaryPadding';
import SoftwarePacking from './components/defense-evasion/SoftwarePacking';
import Steganography from './components/defense-evasion/Steganography';
import XOREncoding from './components/defense-evasion/XOREncoding';
import PlistFileModification from './components/defense-evasion/PlistFileModification';
import PreOSBootPersistence from './components/persistence/Pre-OS Boot';
import ReflectiveCodeLoading from './components/defense-evasion/ReflectiveCodeLoading';
import RogueDomainController from './components/defense-evasion/RogueDomainController';
import Rootkit from './components/defense-evasion/Rootkit';
import SubvertTrustControls from './components/defense-evasion/SubvertTrustControls';
import SystemBinaryProxyExecution from './components/defense-evasion/SystemBinaryProxyExecution';
import SystemScriptProxyExecution from './components/defense-evasion/SystemScriptProxyExecution';
import TemplateInjection from './components/defense-evasion/TemplateInjection';
import TrafficSignaling from './components/defense-evasion/TrafficSignaling';
import TrustedDeveloperUtilitiesProxyExecution from './components/defense-evasion/TrustedDeveloperUtilitiesProxyExecution';
import UnusedUnsupportedCloudRegions from './components/defense-evasion/UnusedUnsupportedCloudRegions';
import UseAlternateAuthMaterial from './components/LateralMovement/UseAlternateAuthenticationMaterial';
import VirtualizationSandboxEvasion from './components/defense-evasion/VirtualizationSandboxEvasion';
import XSLScriptProcessing from './components/defense-evasion/XSLScriptProcessing';
import AbuseElevationControlMechanism from './components/PrivilegeEscalation/AbuseElevationControlMechanism';
import BypassUserAccountControl from './components/PrivilegeEscalation/BypassUserAccountControl';
import SudoAndSudoCaching from './components/PrivilegeEscalation/SudoAndSudoCaching';
import AccessTokenManipulation from './components/PrivilegeEscalation/AccessTokenManipulation';
import AccountManipulation from './components/PrivilegeEscalation/AccountManipulation';
import BootOrLogonAutostartExecution from './components/PrivilegeEscalation/BootOrLogonAutostartExecution';
import BootOrLogonInitializationScripts from './components/PrivilegeEscalation/BootOrLogonInitializationScripts';
import CreateOrModifySystemProcess from './components/PrivilegeEscalation/CreateOrModifySystemProcess';
import DomainOrTenantPolicyModification from './components/PrivilegeEscalation/DomainOrTenantPolicyModification';
import EscapeToHost from './components/PrivilegeEscalation/EscapeToHost';
import EventTriggeredExecution from './components/PrivilegeEscalation/EventTriggeredExecution';
import ExploitationForPrivilegeEscalation from './components/PrivilegeEscalation/ExploitationForPrivilegeEscalation';
import HijackExecutionFlow from './components/PrivilegeEscalation/HijackExecutionFlow';
import ProcessInjection from './components/PrivilegeEscalation/ProcessInjection';
import DynamicLinkLibraryInjection from './components/PrivilegeEscalation/DynamicLinkLibraryInjection';
import PortableExecutableInjection from './components/PrivilegeEscalation/PortableExecutableInjection';
import ProcMemory from './components/PrivilegeEscalation/ProcMemory';
import ThreadExecutionHijacking from './components/PrivilegeEscalation/ThreadExecutionHijacking';
import VDSOHijacking from './components/PrivilegeEscalation/VDSOHijacking';
import ScheduledTask from './components/PrivilegeEscalation/ScheduledTaskJob';
import ValidAccounts from './components/PrivilegeEscalation/ValidAccounts';
import AccountDiscovery from './components/Discovery/AccountDiscovery';
import DomainAccount from './components/Discovery/DomainAccount';
import EmailAccount from './components/Discovery/EmailAccount';
import CloudAccountDiscovery from './components/Discovery/CloudAccount';
import ApplicationWindowDiscovery from './components/Discovery/ApplicationWindowDiscovery';
import BrowserInformationDiscovery from './components/Discovery/BrowserInformationDiscovery';
import CloudInfrastructureDiscovery from './components/Discovery/CloudInfrastructureDiscovery';
import CloudServiceDashboard from './components/Discovery/CloudServiceDashboard';
import CloudServiceDiscovery from './components/Discovery/CloudServiceDiscovery';
import CloudStorageObjectDiscovery from './components/Discovery/CloudStorageObjectDiscovery';
import ContainerAndResourceDiscovery from './components/Discovery/ContainerAndResourceDiscovery';
import DiscoveryDebuggerEvasion from './components/Discovery/DebuggerEvasion';
import DeviceDriverDiscovery from './components/Discovery/DeviceDriverDiscovery';
import DomainTrustDiscovery from './components/Discovery/DomainTrustDiscovery';
import FileAndDirectoryDiscovery from './components/Discovery/FileAndDirectoryDiscovery';
import GroupPolicyDiscovery from './components/Discovery/GroupPolicyDiscovery';
import LogEnumeration from './components/Discovery/LogEnumeration';
import NetworkServiceDiscovery from './components/Discovery/NetworkServiceDiscovery';
import NetworkShareDiscovery from './components/Discovery/NetworkShareDiscovery';
import NetworkSniffing from './components/Discovery/NetworkSniffing';
import PasswordPolicyDiscovery from './components/Discovery/PasswordPolicyDiscovery';
import PeripheralDeviceDiscovery from './components/Discovery/PeripheralDeviceDiscovery';
import PermissionGroupsDiscovery from './components/Discovery/PermissionGroupsDiscovery';
import ProcessDiscovery from './components/Discovery/ProcessDiscovery';
import QueryRegistry from './components/Discovery/QueryRegistry';
import RemoteSystemDiscovery from './components/Discovery/RemoteSystemDiscovery';
import SoftwareDiscovery from './components/Discovery/SoftwareDiscovery';
import SystemInformationDiscovery from './components/Discovery/SystemInformationDiscovery';
import SystemLocationDiscovery from './components/Discovery/SystemLocationDiscovery';
import SystemNetworkConfigurationDiscovery from './components/Discovery/SystemNetworkConfigurationDiscovery';
import SystemNetworkConnectionsDiscovery from './components/Discovery/SystemNetworkConnectionsDiscovery';
import SystemOwnerUserDiscovery from './components/Discovery/SystemOwnerUserDiscovery';
import SystemServiceDiscovery from './components/Discovery/SystemServiceDiscovery';
import SystemTimeDiscovery from './components/Discovery/SystemTimeDiscovery';
import VirtualMachineDiscovery from './components/Discovery/VirtualMachineDiscovery';
import DiscoveryVirtualizationSandboxEvasion from './components/Discovery/VirtualizationSandboxEvasion';
import ExploitationOfRemoteServices from './components/LateralMovement/ExploitationOfRemoteServices';
import InternalSpearphishing from './components/LateralMovement/InternalSpearphishing';
import LateralToolTransfer from './components/LateralMovement/LateralToolTransfer';
import RemoteServiceSessionHijacking from './components/LateralMovement/RemoteServiceSessionHijacking';
import RemoteServices from './components/LateralMovement/RemoteServices';
import DistributedComponentObjectModel from './components/LateralMovement/DistributedComponentObjectModel';
import RemoteDesktopProtocol from './components/LateralMovement/RemoteDesktopProtocol';
import SSH from './components/LateralMovement/SSH';
import VNC from './components/LateralMovement/VNC';
import WindowsAdminShares from './components/LateralMovement/WindowsAdminShares';
import ReplicationThroughRemovableMedia from './components/LateralMovement/ReplicationThroughRemovableMedia';
import SoftwareDeploymentTools from './components/LateralMovement/SoftwareDeploymentTools';
import TaintSharedContent from './components/LateralMovement/TaintSharedContent';
import UserExecution from './components/Execution/User Execution';
import WindowsManagementInstrumentation from './components/Execution/Windows Management Instrumentation';
import WindowsCommandShell from './components/Execution/Windows Command Shell';
import VBA from './components/Execution/VBA';
import UnixShell from './components/Execution/Unix Shell';
import SystemServices from './components/Execution/System Services';
import SharedModules from './components/Execution/Shared Modules';
import ServiceExecution from './components/Execution/Service Execution';
import ScheduledTaskAndJob from './components/Execution/Scheduled Task & job';
import Python from './components/Execution/Python';
import PowerShell from './components/Execution/PowerShell';
import NetworkDeviceCLI from './components/Execution/Network Device CLI';
import JavaScript from './components/Execution/JavaScript';
import InterProcessCommunication from './components/Execution/InterProcess Communication';
import ContainerAdministrationCommand from './components/Execution/Container Administration Command';
import CommandAndScriptingInterpreter from './components/Execution/Command And Scripting Interpreter';
import AppleScript from './components/Execution/AppleScript';
import SSHAuthorizedKeys from './components/persistence/SSH Authorized Keys';
import SoftwareExtensions from './components/persistence/Software Extensions';
import ShortcutModification from './components/persistence/Shortcut Modification';
import ServerSoftwareComponent from './components/persistence/Server Software Component';
import RegistryRunKeys from './components/persistence/Registry Run Keys';
import PowerSettings from './components/persistence/Power Settings';
import OfficeApplicationStartup from './components/persistence/Office Application Startup';
import LocalAccount from './components/persistence/Local Account';
import ImplantInternalImage from './components/persistence/Implant Internal Image';
import DLLSideLoading from './components/persistence/DLL Side-Loading';
import DLLSearchOrderHijacking from './components/persistence/DLL Search Order Hijacking';
import DeviceRegistration from './components/persistence/Device Registration';
import CreateAccount from './components/persistence/Create Account';
import AdditionalLocalOrDomainGroups from './components/persistence/Additional Local or Domain Groups';
import AdditionalEmailDelegatePermissions from './components/persistence/Additional Email Delegate Permissions';
import AdditionalContainerClusterRoles from './components/persistence/Additional Container Cluster Roles';
import AdditionalCloudRoles from './components/persistence/Additional Cloud Roles';
import Bitsobsper from './components/persistence/BITSobsper';
import BootorLogoAutostartExecution from './components/persistence/Boot or Logon Autostart Execution';
import Domain from './components/persistence/Domain Account';
import CloudAccounts from './components/persistence/Cloud Account';
import ModifySystemProcess from './components/persistence/Modify System Process';
import EventTriggeredExecutionpersistence from './components/persistence/Event Triggered Execution';
import TrafficSignalingpersistence from './components/persistence/Traffic Signaling';
import ModifyRegistrypersistence from './components/persistence/Modify Registry';
import ScheduledTaskJob from './components/persistence/Scheduled Task & Job';
import ApplicationLayerProtocol from './components/Commands And Control/application-layer-protocol';
import WebProtocols from './components/Commands And Control/web-protocols';
import DNS from './components/Commands And Control/dns';
import MailProtocols from './components/Commands And Control/mailProtocols';
import MultiStageChannels from './components/Commands And Control/multi-StageChannels';
import CommunicationThroughRemovableMedia from './components/Commands And Control/communicationThroughRemovableMedia';
import ContentInjection from './components/Commands And Control/contentInjection';
import DataEncoding from './components/Commands And Control/dataEncoding';
import DataObfuscation from './components/Commands And Control/dataObfuscation';
import DynamicResolution from './components/Commands And Control/dynamicResolution';
import FastFluxDNS from './components/Commands And Control/fastFluxDNS';
import EncryptedChannel from './components/Commands And Control/encryptedChannel';
import FallbackChannels from './components/Commands And Control/fallbackChannels';
import HideInfrastructureCommand from './components/Commands And Control/hideInfrastructure';
import IngressToolTransfer from './components/Commands And Control/ingressToolTransfer';
import NonApplicationLayerProtocol from './components/Commands And Control/nonApplicationLayerProtocol';
import NonStandardPort from './components/Commands And Control/nonStandardPort';
import ProtocolTunneling from './components/Commands And Control/protocolTunneling';
import Proxy from './components/Commands And Control/proxy';
import ExternalProxy from './components/Commands And Control/externalProxy';
import MultiHopProxy from './components/Commands And Control/multiHopProxy';
import DomainFronting from './components/Commands And Control/domainFronting';
import RemoteAccessTools from './components/Commands And Control/remoteAccessTools';
import WebService from './components/Commands And Control/webService';
import DomainGenerationAlgorithmsCommands from './components/Commands And Control/domainGenerationAlgorithms';
import CredentialAccess from './components/credentials Access/credentialAccess';
import Technlogies from './components/other-technologies/technologies';
import FileDeletion from './components/defense-evasion/fileDeletion';
import RenameSystemUtilities from './components/defense-evasion/RenameSystemUtilities';
import Masquerading from './components/defense-evasion/Masquerading';
import WeakenEncryption from './components/defense-evasion/WeakenEncryption';
import SignIn from './components/auth/SignIn';

const TechniqueComponent = ({ categoryId, techniqueName }: { categoryId: string; techniqueName: string }) => (
  <div className="p-4">
    <h1 className="text-2xl font-bold mb-4">{techniqueName}</h1>
    <p>This is the {techniqueName} technique page for {categoryId} category.</p>
  </div>
);
const SubTechniqueComponent = ({ categoryId, techniqueName, subtechniqueName }: { categoryId: string; techniqueName: string; subtechniqueName: string }) => (
  <div className="p-4">
    <h1 className="text-2xl font-bold mb-4">{subtechniqueName}</h1>
    <p>This is the {subtechniqueName} subtechnique page for {techniqueName} technique in {categoryId} category.</p>
  </div>
);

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
  setIsAuthenticated: (val: boolean) => void;
  activeProfile: string | null;
  setActiveProfile: React.Dispatch<React.SetStateAction<string | null>>;
  profiles: Profile[];
  showProfileDialog: boolean;
  setShowProfileDialog: (show: boolean) => void;
  newProfile: NewProfileType;
  setNewProfile: (profile: NewProfileType) => void;
  onAddProfile: () => void;
}

const AppRoutes = ({
  isAuthenticated,
  setIsAuthenticated,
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
  if (!isAuthenticated) {
    if (location.pathname !== '/') {
      return <Navigate to="/" replace />;
    }
    return <SignIn onSuccess={() => setIsAuthenticated(true)} />;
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
      onLogout={() => setIsAuthenticated(false)}
    >
      <Routes>
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        <Route path="/dashboard" element={<Navigate to="/dashboard/dashboard" replace />} />
        <Route path="/dashboard/dashboard" element={<Dashboard />} />
        <Route path="/reconnaissance/recon" element={<Dashboard />} />
        <Route path="/execution/payload-generation" element={<PayloadGeneration />} />
        <Route path="/initialAccess/cve-exploits" element={<CVEExploitsDatabase />} />
        <Route path="/defenseEvasion/evasion-techniques" element={<EvasionTechniques />} />
        <Route path="/initialAccess/social-engineering" element={<SocialEngineering />} />
        <Route path="/reconnaissance/osint" element={<OSINT />} />
        <Route path="/persistence/persistence" element={<Persistence />} />
        <Route path="/defenseEvasion/payload-encryption" element={<Crypters />} />
        <Route path="/initialAccess/phishing" element={<Phishing />} />
        <Route path="/commandAndControl/c2-techniques" element={<C2Framework />} />
        <Route path="/initialAccess/exploit-public-facing-application/web-vulnerabilities" element={<WebVulnerabilities />} />
        <Route path="/initialAccess/exploit-public-facing-application/api-vulnerabilities" element={<ApiVulnerabilities />} />
        <Route path="/initialAccess/exploit-public-facing-application/cve-exploitation" element={<CVEExploitsDatabase />} />
        <Route path="/initialAccess/exploit-public-facing-application/zero-day-exploitation" element={<ZeroDay />} />
        <Route path="/initialAccess/external-remote-services/vpn-compromise" element={<VPNCompromise />} />
        <Route path="initialAccess/external-remote-services/rdp-exploitation" element={<RDPExploitation />} />
        <Route path="initialAccess/external-remote-services/bruteforce-attacks" element={<BruteForce />} />
        <Route path="/initialAccess/external-remote-services/credential-stuffing" element={<CredentialStuffing />} />
        <Route path="/initialAccess/hardware-based-attacks/hardware-additions" element={<HardwareAdditions />} />
        <Route path="/initialAccess/hardware-based-attacks/removable-media" element={<RemovalMedia />} />
        <Route path="initialAccess/hardware-based-attacks/supply-chain-compromise" element={<SupplyChainCompromise />} />
        <Route path="/initialAccess/valid-accounts/default-credentials" element={<DefaultCredentials />} />
        <Route path="/initialAccess/valid-accounts/domain-accounts" element={<DomainAccounts />} />
        <Route path="/initialAccess/valid-accounts/local-accounts" element={<LocalAccounts />} />
        <Route path="/initialAccess/valid-accounts/cloud-accounts" element={<CloudAccountsAccess />} />
        <Route path="/initialAccess/valid-accounts/trusted-relationship" element={<TrustedRelationship />} />
        <Route path="/reconnaissance/owasp" element={<Owasp />} />
        <Route path="/simulationDocs/simulation-docs" element={<SimulationDocs />} />
        {/* Reconnaissance Routes */}
        <Route path="/reconnaissance/osint/host-information" element={<HostInformation />} />
        <Route path="/reconnaissance/osint/organizational-information" element={<OrganizationalInformation />} />
        <Route path="/reconnaissance/osint/network-information" element={<NetworkInformation />} />
        <Route path="/reconnaissance/osint/identity-information" element={<IdentityInformation />} />
        <Route path="/reconnaissance/osint/search-victim-owned-websites" element={<SearchVictimOwnedWebsites />} />
        <Route path="/reconnaissance/osint/search-open-websites-domains" element={<SearchOpenWebsites />} />
        <Route path="/reconnaissance/osint/search-open-technical-databases" element={<SearchOpenTechnicalDatabases />} />
        <Route path="/reconnaissance/osint/social-media-intelligence" element={<SocialMediaIntelligence />} />
        <Route path="/reconnaissance/active-scanning/network-service-discovery" element={<NetworkServiceDiscovery />} />
        <Route path="/reconnaissance/active-scanning/port-scanning" element={<PortScanning />} />
        <Route path="/reconnaissance/active-scanning/vulnerability-scanning" element={<VulnerabilityScanning />} />
        {/* Defense Evasion Routes */}
        <Route path="/defenseEvasion/bits-jobs" element={<BitsJobs />} />
        <Route path="/defenseEvasion/build-image-on-host" element={<BuildImageOnHost />} />
        <Route path="/defenseEvasion/debugger-evasion" element={<DebuggerEvasion />} />
        <Route path="/defenseEvasion/deobfuscate-decode" element={<DeobfuscateDecode />} />
        <Route path="/defenseEvasion/deploy-container" element={<DeployContainer />} />
        <Route path="/defenseEvasion/direct-volume-access" element={<DirectVolumeAccess />} />
        <Route path="/defenseEvasion/domain-tenant-policy-modification" element={<DomainTenantPolicyModification />} />
        <Route path="/defenseEvasion/email-spoofing" element={<EmailSpoofing />} />
        <Route path="/defenseEvasion/execution-guardrails" element={<ExecutionGuardrails />} />
        <Route path="/defenseEvasion/exploitation-for-defense-evasion" element={<ExploitationForDefenseEvasion />} />
        <Route path="/defenseEvasion/file-and-directory-permissions-modification" element={<FileDirectoryPermissionsModification />} />
        <Route path="/defenseEvasion/file-deletion" element={<FileDeletion />} />
        <Route path="/defenseEvasion/hide-artifacts" element={<HideArtifacts />} />
        <Route path="/defenseEvasion/hidden-files-and-directories" element={<HiddenFilesAndDirectories />} />
        <Route path="/defenseEvasion/hidden-users" element={<HiddenUsers />} />
        <Route path="/defenseEvasion/hidden-window" element={<HiddenWindow />} />
        <Route path="/defenseEvasion/impair-defenses" element={<ImpairDefenses />} />
        <Route path="/defenseEvasion/disable-or-modify-tools" element={<DisableOrModifyTools />} />
        <Route path="/defenseEvasion/disable-windows-event-logging" element={<DisableWindowsEventLogging />} />
        <Route path="/defenseEvasion/impersonation" element={<Impersonation />} />
        <Route path="/defenseEvasion/indicator-removal" element={<IndicatorRemoval />} />
        <Route path="/defenseEvasion/clear-command-history" element={<ClearCommandHistory />} />
        <Route path="/defenseEvasion/clear-windows-event-logs" element={<ClearWindowsEventLogs />} />
        <Route path="/defenseEvasion/indirect-command-execution" element={<IndirectCommandExecution />} />
        <Route path="/defenseEvasion/masquerading" element={<Masquerading />} />
        <Route path="/defenseEvasion/masquerade-task-or-service" element={<MasqueradeTaskOrService />} />
        <Route path="/defenseEvasion/rename-system-utilities" element={<RenameSystemUtilities />} />
        <Route path="/defenseEvasion/match-legitimate-name-or-location" element={<MatchLegitimateNameOrLocation />} />
        <Route path="/defenseEvasion/modify-authentication-process" element={<ModifyAuthenticationProcess />} />
        <Route path="/defenseEvasion/modify-registry" element={<ModifyRegistrys />} />
        <Route path="/defenseEvasion/modify-system-image" element={<ModifySystemImage />} />
        <Route path="/defenseEvasion/network-boundary-bridging" element={<NetworkBoundaryBridging />} />
        <Route path="/defenseEvasion/ntfs-file-attributes" element={<NtfsFileAttributes />} />
        <Route path="/defenseEvasion/obfuscated-files-or-information" element={<ObfuscatedFilesOrInformation />} />
        <Route path="/defenseEvasion/binary-padding" element={<BinaryPadding />} />
        <Route path="/defenseEvasion/software-packing" element={<SoftwarePacking />} />
        <Route path="/defenseEvasion/steganography" element={<Steganography />} />
        <Route path="/defenseEvasion/xor-encoding" element={<XOREncoding />} />
        <Route path="/defenseEvasion/plist-file-modification" element={<PlistFileModification />} />
        <Route path="/defenseEvasion/pre-os-boot" element={<PreOSBootPersistence />} />
        <Route path="defenseEvasion/process-injection" element={<ProcessInjection />} />
        <Route path="/defenseEvasion/reflective-code-loading" element={<ReflectiveCodeLoading />} />
        <Route path="/defenseEvasion/rogue-domain-controller" element={<RogueDomainController />} />
        <Route path="/defenseEvasion/rootkit" element={<Rootkit />} />
        <Route path="/defenseEvasion/subvert-trust-controls" element={<SubvertTrustControls />} />
        <Route path="/defenseEvasion/system-binary-proxy-execution" element={<SystemBinaryProxyExecution />} />
        <Route path="/defenseEvasion/system-script-proxy-execution" element={<SystemScriptProxyExecution />} />
        <Route path="/defenseEvasion/template-injection" element={<TemplateInjection />} />
        <Route path="/defenseEvasion/traffic-signaling" element={<TrafficSignaling />} />
        <Route path="/defenseEvasion/trusted-developer-utilities-proxy-execution" element={<TrustedDeveloperUtilitiesProxyExecution />} />
        <Route path="/defenseEvasion/unused-unsupported-cloud-regions" element={<UnusedUnsupportedCloudRegions />} />
        <Route path="/defenseEvasion/use-alternate-authentication-material" element={<UseAlternateAuthMaterial />} />
        <Route path='defenseEvasion/valid-accounts' element={<ValidAccounts/>}/>
        <Route path="/defenseEvasion/virtualization-sandbox-evasion" element={<VirtualizationSandboxEvasion />} />
        <Route path="/defenseEvasion/weaken-encryption" element={<WeakenEncryption />} />
        <Route path="/defenseEvasion/xsl-script-processing" element={<XSLScriptProcessing />} />
        {/* Privilege Escalation Routes */}
        <Route path="/privilegeEscalation/abuse-elevation-control-mechanism" element={<AbuseElevationControlMechanism />} />
        <Route path="/privilegeEscalation/bypass-user-account-control" element={<BypassUserAccountControl />} />
        <Route path="/privilegeEscalation/sudo-and-sudo-caching" element={<SudoAndSudoCaching />} />
        <Route path="/privilegeEscalation/access-token-manipulation" element={<AccessTokenManipulation />} />
        <Route path="/privilegeEscalation/account-manipulation" element={<AccountManipulation />} />
        <Route path="/privilegeEscalation/boot-or-logon-autostart-execution" element={<BootOrLogonAutostartExecution />} />
        <Route path="/privilegeEscalation/boot-or-logon-initialization-scripts" element={<BootOrLogonInitializationScripts />} />
        <Route path="/privilegeEscalation/create-or-modify-system-process" element={<CreateOrModifySystemProcess />} />
        <Route path="/privilegeEscalation/domain-or-tenant-policy-modification" element={<DomainOrTenantPolicyModification />} />
        <Route path="/privilegeEscalation/escape-to-host" element={<EscapeToHost />} />
        <Route path="/privilegeEscalation/event-triggered-execution" element={<EventTriggeredExecution />} />
        <Route path="/privilegeEscalation/exploitation-for-privilege-escalation" element={<ExploitationForPrivilegeEscalation />} />
        <Route path="/privilegeEscalation/hijack-execution-flow" element={<HijackExecutionFlow />} />
        <Route path="/privilegeEscalation/process-injection" element={<ProcessInjection />} />
        <Route path="/privilegeEscalation/dynamic-link-library-injection" element={<DynamicLinkLibraryInjection />} />
        <Route path="/privilegeEscalation/portable-executable-injection" element={<PortableExecutableInjection />} />
        <Route path="/privilegeEscalation/proc-memory" element={<ProcMemory />} />
        <Route path="/privilegeEscalation/thread-execution-hijacking" element={<ThreadExecutionHijacking />} />
        <Route path="/privilegeEscalation/vdso-hijacking" element={<VDSOHijacking />} />
        <Route path="/privilegeEscalation/scheduled-task-job" element={<ScheduledTask />} />
        <Route path="/privilegeEscalation/valid-accounts" element={<ValidAccounts />} />
        {/* Discovery Routes */}
        <Route path="/credentialAccess/credential-access" element={<CredentialAccess />} />
        <Route path="/discovery/account-discovery" element={<AccountDiscovery />} />
        <Route path="/discovery/domain-account" element={<DomainAccount />} />
        <Route path="/discovery/email-account" element={<EmailAccount />} />
        <Route path="/discovery/cloud-account" element={<CloudAccountDiscovery />} />
        <Route path="/discovery/application-window-discovery" element={<ApplicationWindowDiscovery />} />
        <Route path="/discovery/browser-information-discovery" element={<BrowserInformationDiscovery />} />
        <Route path="/discovery/cloud-infrastructure-discovery" element={<CloudInfrastructureDiscovery />} />
        <Route path="/discovery/cloud-service-dashboard" element={<CloudServiceDashboard />} />
        <Route path="/discovery/cloud-service-discovery" element={<CloudServiceDiscovery />} />
        <Route path="/discovery/cloud-storage-object-discovery" element={<CloudStorageObjectDiscovery />} />
        <Route path="/discovery/container-and-resource-discovery" element={<ContainerAndResourceDiscovery />} />
        <Route path="/discovery/debugger-evasion" element={<DiscoveryDebuggerEvasion />} />
        <Route path="/discovery/device-driver-discovery" element={<DeviceDriverDiscovery />} />
        <Route path="/discovery/domain-trust-discovery" element={<DomainTrustDiscovery />} />
        <Route path="/discovery/file-and-directory-discovery" element={<FileAndDirectoryDiscovery />} />
        <Route path="/discovery/group-policy-discovery" element={<GroupPolicyDiscovery />} />
        <Route path="/discovery/log-enumeration" element={<LogEnumeration />} />
        <Route path="/discovery/network-service-discovery" element={<NetworkServiceDiscovery />} />
        <Route path="/discovery/network-share-discovery" element={<NetworkShareDiscovery />} />
        <Route path="/discovery/network-sniffing" element={<NetworkSniffing />} />
        <Route path="/discovery/password-policy-discovery" element={<PasswordPolicyDiscovery />} />
        <Route path="/discovery/peripheral-device-discovery" element={<PeripheralDeviceDiscovery />} />
        <Route path="/discovery/permission-groups-discovery" element={<PermissionGroupsDiscovery />} />
        <Route path="/discovery/process-discovery" element={<ProcessDiscovery />} />
        <Route path="/discovery/query-registry" element={<QueryRegistry />} />
        <Route path="/discovery/remote-system-discovery" element={<RemoteSystemDiscovery />} />
        <Route path="/discovery/software-discovery" element={<SoftwareDiscovery />} />
        <Route path="/discovery/system-information-discovery" element={<SystemInformationDiscovery />} />
        <Route path="/discovery/system-location-discovery" element={<SystemLocationDiscovery />} />
        <Route path="/discovery/system-network-configuration-discovery" element={<SystemNetworkConfigurationDiscovery />} />
        <Route path="/discovery/system-network-connections-discovery" element={<SystemNetworkConnectionsDiscovery />} />
        <Route path="/discovery/system-owner-user-discovery" element={<SystemOwnerUserDiscovery />} />
        <Route path="/discovery/system-service-discovery" element={<SystemServiceDiscovery />} />
        <Route path="/discovery/system-time-discovery" element={<SystemTimeDiscovery />} />
        <Route path="/discovery/virtual-machine-discovery" element={<VirtualMachineDiscovery />} />
        <Route path="/discovery/virtualization-sandbox-evasion" element={<DiscoveryVirtualizationSandboxEvasion />} />
        {/* Lateral Movement Routes */}
        <Route path="/lateralMovement/exploitation-of-remote-services" element={<ExploitationOfRemoteServices />} />
        <Route path="/lateralMovement/internal-spearphishing" element={<InternalSpearphishing />} />
        <Route path="/lateralMovement/lateral-tool-transfer" element={<LateralToolTransfer />} />
        <Route path="/lateralMovement/remote-service-session-hijacking" element={<RemoteServiceSessionHijacking />} />
        <Route path="/lateralMovement/remote-services" element={<RemoteServices />} />
        <Route path="/lateralMovement/distributed-component-object-model" element={<DistributedComponentObjectModel />} />
        <Route path="/lateralMovement/remote-desktop-protocol" element={<RemoteDesktopProtocol />} />
        <Route path="/lateralMovement/ssh" element={<SSH />} />
        <Route path="/lateralMovement/vnc" element={<VNC />} />
        <Route path="/lateralMovement/windows-admin-shares" element={<WindowsAdminShares />} />
        <Route path="/lateralMovement/replication-through-removable-media" element={<ReplicationThroughRemovableMedia />} />
        <Route path="/lateralMovement/software-deployment-tools" element={<SoftwareDeploymentTools />} />
        <Route path="/lateralMovement/taint-shared-content" element={<TaintSharedContent />} />
        <Route path="/lateralMovement/use-alternate-authentication-material" element={<UseAlternateAuthMaterial />} />
        {/* Collection Routes */}
        <Route path="/collection/adversary-in-the-middle" element={<AdversaryInTheMiddle />} />
        <Route path="/collection/llmnr-nbt-ns-poisoning" element={<LLMNRAndNBTNSPoisoning />} />
        <Route path="/collection/arp-cache-poisoning" element={<ARPCachePoisoning />} />
        <Route path="/collection/archive-collected-data" element={<ArchiveCollectedData />} />
        <Route path="/collection/audio-capture" element={<AudioCapture />} />
        <Route path="/collection/automated-collection" element={<AutomatedCollection />} />
        <Route path="/collection/browser-session-hijacking" element={<BrowserSessionHijacking />} />
        <Route path="/collection/clipboard-data" element={<ClipboardData />} />
        <Route path="/collection/data-from-cloud-storage" element={<DataFromCloudStorage />} />
        <Route path="/collection/data-from-configuration-repository" element={<DataFromConfigRepository />} />
        <Route path="/collection/data-from-information-repositories" element={<DataFromInformationRepositories />} />
        <Route path="/collection/data-from-local-system" element={<DataFromLocalSystem />} />
        <Route path="/collection/data-from-network-shared-drive" element={<DataFromNetworkSharedDrive />} />
        <Route path="/collection/data-from-removable-media" element={<DataFromRemovableMedia />} />
        <Route path="/collection/data-staged" element={<DataStaged />} />
        <Route path="/collection/email-collection" element={<EmailCollection />} />
        <Route path="/collection/input-capture" element={<InputCapture />} />
        <Route path="/collection/keylogging" element={<Keylogging />} />
        <Route path="/collection/web-portal-capture" element={<WebPortalCapture />} />
        <Route path="/collection/screen-capture" element={<ScreenCapture />} />
        <Route path="/collection/video-capture" element={<VideoCapture />} />
        {/* Exfiltration Routes */}
        <Route path="/exfiltration/automated-exfiltration" element={<AutomatedExfiltration />} />
        <Route path="/exfiltration/data-transfer-size-limits" element={<DataTransferSizeLimits />} />
        <Route path="/exfiltration/exfiltration-over-alternative-protocol" element={<ExfiltrationOverAlternativeProtocol />} />
        <Route path="/exfiltration/exfiltration-over-c2-channel" element={<ExfiltrationOverC2Channel />} />
        <Route path="/exfiltration/exfiltration-over-other-network-medium" element={<ExfiltrationOverOtherNetworkMedium />} />
        <Route path="/exfiltration/exfiltration-over-physical-medium" element={<ExfiltrationOverPhysicalMedium />} />
        <Route path="/exfiltration/exfiltration-over-web-service" element={<ExfiltrationOverWebService />} />
        <Route path="/exfiltration/scheduled-transfer" element={<ScheduledTransfer />} />
        <Route path="/exfiltration/transfer-data-to-cloud-account" element={<TransferDataToCloudAccount />} />
        {/* ResourcesDevelopment Routes */}
        <Route path="/resourceDevelopment/develop-capabilities/rat-development" element={<RATDevelopment />} />
        <Route path="/resourceDevelopment/develop-capabilities/malware-development" element={<MalwareDevelopment />} />
        <Route path="/resourceDevelopment/develop-capabilities/exploit-development" element={<ExploitDevelopment />} />
        <Route path="/resourceDevelopment/develop-capabilities/cve-research" element={<CVEResearch />} />
        <Route path="/resourceDevelopment/obtain-capabilities/tool-acquisition" element={<ToolAcquisition />} />
        <Route path="/resourceDevelopment/obtain-capabilities/exploit-tools" element={<ExploitTools />} />
        <Route path="/resourceDevelopment/obtain-capabilities/digital-certificates" element={<DigitalCertificates />} />
        <Route path="/resourceDevelopment/obtain-capabilities/code-signing-certificates" element={<CodeSigningCertificates />} />
        <Route path="/resourceDevelopment/establish-infrastructure/domains" element={<Domains />} />
        <Route path="/resourceDevelopment/establish-infrastructure/dns-server" element={<DNSServer />} />
        <Route path="/resourceDevelopment/establish-infrastructure/virtual-private-server" element={<VirtualPrivateServer />} />
        <Route path="/resourceDevelopment/establish-infrastructure/web-services" element={<WebServices />} />
        <Route path="/resourceDevelopment/establish-infrastructure/botnet" element={<Botnet />} />
        <Route path="/resourceDevelopment/establish-infrastructure/compromise-infrastructure" element={<CompromiseInfrastructure />} />
        <Route path="/resourceDevelopment/establish-accounts/social-media-accounts" element={<SocialMediaAccounts />} />
        <Route path="/resourceDevelopment/establish-accounts/email-accounts" element={<EmailAccounts />} />
        <Route path="/resourceDevelopment/establish-accounts/cloud-accounts" element={<CloudAccountResourcesDevelopment />} />
        {/* Execution Routes */}
        <Route path="/execution/windows-management-instrumentation" element={<WindowsManagementInstrumentation />} />
        <Route path="/execution/windows-command-shell" element={<WindowsCommandShell />} />
        <Route path="/execution/vba" element={<VBA />} />
        <Route path="/execution/user-execution" element={<UserExecution />} />
        <Route path="/execution/unix-shell" element={<UnixShell />} />
        <Route path="/execution/system-services" element={<SystemServices />} />
        <Route path="/execution/software-deployment-tools" element={<SoftwareDeploymentTools />} />
        <Route path="/execution/shared-modules" element={<SharedModules />} />
        <Route path="/execution/service-execution" element={<ServiceExecution />} />
        <Route path="/execution/scheduled-task-job" element={<ScheduledTaskAndJob />} />
        <Route path="/execution/python" element={<Python />} />
        <Route path="/execution/powershell" element={<PowerShell />} />
        <Route path="/execution/network-device-cli" element={<NetworkDeviceCLI />} />
        <Route path="/execution/javascript" element={<JavaScript />} />
        <Route path="/execution/inter-process-communication" element={<InterProcessCommunication />} />
        <Route path="/execution/container-administration-command" element={<ContainerAdministrationCommand />} />
        <Route path="/execution/command-and-scripting-interpreter" element={<CommandAndScriptingInterpreter />} />
        <Route path="/execution/applescript" element={<AppleScript />} />
        {/* Persistence Routes */}
        <Route path="/persistence/ssh-authorized-keys" element={<SSHAuthorizedKeys />} />
        <Route path="/persistence/software-extensions" element={<SoftwareExtensions />} />
        <Route path="/persistence/shortcut-modification" element={<ShortcutModification />} />
        <Route path="/persistence/server-software-component" element={<ServerSoftwareComponent />} />
        <Route path="/persistence/registry-run-keys" element={<RegistryRunKeys />} />
        <Route path="/persistence/power-settings" element={<PowerSettings />} />
        <Route path="/persistence/office-application-startup" element={<OfficeApplicationStartup />} />
        <Route path="/persistence/local-account" element={<LocalAccount />} />
        <Route path="/persistence/implant-internal-image" element={<ImplantInternalImage />} />
        <Route path="/persistence/dll-side-loading" element={<DLLSideLoading />} />
        <Route path="/persistence/dll-search-order-hijacking" element={<DLLSearchOrderHijacking />} />
        <Route path="/persistence/device-registration" element={<DeviceRegistration />} />
        <Route path="/persistence/create-account" element={<CreateAccount />} />
        <Route path="/persistence/additional-local-or-domain-groups" element={<AdditionalLocalOrDomainGroups />} />
        <Route path="/persistence/additional-email-delegate-permissions" element={<AdditionalEmailDelegatePermissions />} />
        <Route path="/persistence/additional-container-cluster-roles" element={<AdditionalContainerClusterRoles />} />
        <Route path="/persistence/additional-cloud-roles" element={<AdditionalCloudRoles />} />
        <Route path="persistence/bits-jobs" element={<Bitsobsper />} />
        <Route path="/persistence/boot-or-logon-autostart-execution" element={<BootorLogoAutostartExecution />} />
        <Route path="/persistence/domain-account" element={<Domain />} />
        <Route path="/persistence/cloud-account" element={<CloudAccounts />} />
        <Route path="/persistence/modify-system-process" element={<ModifySystemProcess />} />
        <Route path="/persistence/event-triggered-execution" element={<EventTriggeredExecutionpersistence />} />
        <Route path="/persistence/traffic-signaling" element={<TrafficSignalingpersistence />} />
        {/* <Route path="/persistence/hijack-execution-flow" element={<HijackExecutionFlow />} /> */}
        <Route path="/persistence/modify-registry" element={<ModifyRegistrypersistence />} />
        <Route path="/persistence/pre-os-boot" element={<PreOSBootPersistence />} />
        <Route path="/persistence/scheduled-task-job" element={<ScheduledTaskJob />} />
        <Route path="/Other-Technologies/technologies"element={<Technlogies/>}/>
        {/* Command and Control Routes */}
        <Route path="/commandAndControl/fast-flux-dns" element={<FastFluxDNS />} />
        <Route path="/commandAndControl/encrypted-channel" element={<EncryptedChannel />} />
        <Route path="/commandAndControl/fallback-channels" element={<FallbackChannels />} />
        <Route path="/commandAndControl/hide-infrastructure" element={<HideInfrastructureCommand />} />
        <Route path="/commandAndControl/ingress-tool-transfer" element={<IngressToolTransfer />} />
        <Route path="/commandAndControl/non-application-layer-protocol" element={<NonApplicationLayerProtocol />} />
        <Route path="/commandAndControl/non-standard-port" element={<NonStandardPort />} />
        <Route path="/commandAndControl/protocol-tunneling" element={<ProtocolTunneling />} />
        <Route path="/commandAndControl/proxy" element={<Proxy />} />
        <Route path="/commandAndControl/external-proxy" element={<ExternalProxy />} />
        <Route path="/commandAndControl/multi-hop-proxy" element={<MultiHopProxy />} />
        <Route path="/commandAndControl/domain-fronting" element={<DomainFronting />} />
        <Route path="/commandAndControl/remote-access-tools" element={<RemoteAccessTools />} />
        <Route path="/commandAndControl/traffic-signaling" element={<TrafficSignaling />} />
        <Route path="/commandAndControl/web-service" element={<WebService />} />
        <Route path="/commandAndControl/application-layer-protocol" element={<ApplicationLayerProtocol />} />
        <Route path="/commandAndControl/web-protocols" element={<WebProtocols />} />
        <Route path="/commandAndControl/dns" element={<DNS />} />
        <Route path="/commandAndControl/mail-protocols" element={<MailProtocols />} />
        <Route path="/commandAndControl/multi-stage-channels" element={<MultiStageChannels />} />
        <Route path="/commandAndControl/communication-through-removable-media" element={<CommunicationThroughRemovableMedia />} />
        <Route path="/commandAndControl/content-injection" element={<ContentInjection />} />
        <Route path="/commandAndControl/data-encoding" element={<DataEncoding />} />
        <Route path="/commandAndControl/data-obfuscation" element={<DataObfuscation />} />
        <Route path="/commandAndControl/dynamic-resolution" element={<DynamicResolution />} />
        <Route path="/commandAndControl/domain-generation-algorithms" element={<DomainGenerationAlgorithmsCommands />} />
        {/* Technique & SubTechnique dynamic routes */}
        {frameworkData.map((category) => (
          <React.Fragment key={category.id}>
            {category.techniques.map((technique) => {
              const techniquePath = `/${category.id}/${encodeURIComponent(technique.name.toLowerCase().replace(/\s+/g, '-'))}`;
              return (
                <React.Fragment key={technique.name}>
                  <Route
                    path={techniquePath}
                    element={<TechniqueComponent categoryId={category.id} techniqueName={technique.name} />}
                  />
                  {technique.subtechniques?.map((subtechnique) => (
                    <Route
                      key={subtechnique.name}
                      path={`${techniquePath}/${encodeURIComponent(subtechnique.name.toLowerCase().replace(/\s+/g, '-'))}`}
                      element={
                        <SubTechniqueComponent
                          categoryId={category.id}
                          techniqueName={technique.name}
                          subtechniqueName={subtechnique.name}
                        />
                      }
                    />
                  ))}
                </React.Fragment>
              );
            })}
          </React.Fragment>
        ))}
      </Routes>
    </Layout>
  );
};

const App = () => {
  const [activeProfile, setActiveProfile] = useState<string | null>(null);
  const [profiles] = useState<Profile[]>([]);
  const [showProfileDialog, setShowProfileDialog] = useState(false);
  const [newProfile, setNewProfile] = useState<NewProfileType>({ name: '', target: '', description: '' });
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const onAddProfile = () => {
    const newId = String(profiles.length + 1);
    setActiveProfile(newId);
    setShowProfileDialog(false);
    setNewProfile({ name: '', target: '', description: '' });
  };
  return (
    <Router>
      <ExternalAppRoutes
        isAuthenticated={isAuthenticated}
        setIsAuthenticated={setIsAuthenticated}
        activeProfile={activeProfile}
        setActiveProfile={setActiveProfile}
        profiles={profiles}
        showProfileDialog={showProfileDialog}
        setShowProfileDialog={setShowProfileDialog}
        newProfile={newProfile}
        setNewProfile={setNewProfile}
        onAddProfile={onAddProfile}
      />
      <Toaster />
    </Router>
  );
};

export default App;