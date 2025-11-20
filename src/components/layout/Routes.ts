import {
  faGhost, faSync, faLevelUpAlt, faSearch,
  faEye, faTools, faLockOpen, faSatelliteDish, faDatabase,
  faCloudDownloadAlt, faArrowsAltH, faRunning, faChartLine,
  faCode, faBug, faShieldAlt, faDownload,
  faIdCard, faServer, faFileExport, faUserNinja, faLock,
  faNetworkWired, faSitemap, faUserSecret, faExchangeAlt, faTerminal, faWindowMaximize, faWindowMinimize,
  faFileCode, faFileAlt, faFileSignature,
  faCertificate, faKey, faUnlock, faExclamation, faFile, faUser, faArchive, faClock, faCloud, faEnvelope,
  faUsers, faTasks, faPowerOff, faCogs, faUserCog, faSyringe, faMemory,
  faHdd, faEyeSlash, faFolder, faHistory, faTrash, faBox, faImage,
  faGlobe, faPlug, faInfoCircle, faMapMarker, faDesktop, faShare,
  faMicrophone, faRobot, faClipboard, faKeyboard, faVideo, faHome
} from '@fortawesome/free-solid-svg-icons';

export interface SubTechnique {
  name: string;
  icon: any;
}

export interface Technique {
  name: string;
  icon: any;
  subtechniques?: SubTechnique[];
}

export interface Category {
  id: string;
  title: string;
  icon: any;
  techniques: Technique[];
  categories?: Category[]; // For nested categories
}

export const frameworkData: Category[] = [

  {
    id: "dashboard",
    title: "DASHBOARD",
    icon: faChartLine,
    techniques: [
      {
        name: "Dashboard",
        icon: faChartLine,
        subtechniques: []
      },
      {
        name: "Teams",
        icon: faUsers,
        subtechniques: []
      },
      // {
      //   name: "Workspace",
      //   icon: faSitemap,
      //   subtechniques: []
      // }
    ]
  },
  {
    id: "mitreAttack",
    title: "MITRE ATT&CK",
    icon: faGhost,
    techniques: [],
    categories: [
      {
        id: "mitreHome",
        title: "MITRE HOME",
        icon: faHome,
        techniques: [
          {
            name: "MITRE Home",
            icon: faHome,
            subtechniques: []
          }
        ]
      },
      {
        id: "reconnaissance",
        title: "RECONNAISSANCE",
        icon: faEye,
        techniques: [
          {
            name: "RECON",
            icon: faChartLine,
            subtechniques: []
          },
          {
            name: "OWASP",
            icon: faGhost,
            subtechniques: []
          },
          {
            name: "Active Scanning",
            icon: faSearch,
            subtechniques: [
              {
                name: "Vulnerability Scanning",
                icon: faBug
              },
              {
                name: "Port Scanning",
                icon: faNetworkWired
              },
              {
                name: "Network Service Discovery",
                icon: faServer
              }
            ]
          },
          {
            name: "OSINT",
            icon: faEye,
            subtechniques: [
              {
                name: "Social Media Intelligence",
                icon: faUserNinja
              },
              {
                name: "Search Open Technical Databases",
                icon: faDatabase
              },
              {
                name: "Search Open Websites Domains",
                icon: faSearch
              },
              {
                name: "Search Victim-Owned Websites",
                icon: faSearch
              },
              {
                name: "Identity Information",
                icon: faIdCard
              },
              {
                name: "Network Information",
                icon: faNetworkWired
              },
              {
                name: "Organizational Information",
                icon: faSitemap
              },
              {
                name: "Host Information",
                icon: faServer
              }
            ]
          }
        ]
      },
      {
        id: "resourceDevelopment",
        title: "RESOURCE DEVELOPMENT",
        icon: faTools,
        techniques: [
          {
            name: "Develop Capabilities",
            icon: faCode,
            subtechniques: [
              {
                name: "RAT Development",
                icon: faTerminal
              },
              {
                name: "Malware Development",
                icon: faBug
              },
              {
                name: "Exploit Development",
                icon: faFileCode
              },
              {
                name: "CVE Research",
                icon: faSearch
              }
            ]
          },
          {
            name: "Obtain Capabilities",
            icon: faDownload,
            subtechniques: [
              {
                name: "Tool Acquisition",
                icon: faTools
              },
              {
                name: "Exploit Tools",
                icon: faBug
              },
              {
                name: "Digital Certificates",
                icon: faCertificate
              },
              {
                name: "Code Signing Certificates",
                icon: faFileSignature
              }
            ]
          },
          {
            name: "Establish Infrastructure",
            icon: faServer,
            subtechniques: [
              {
                name: "Domains",
                icon: faNetworkWired
              },
              {
                name: "DNS Server",
                icon: faServer
              },
              {
                name: "Virtual Private Server",
                icon: faCloudDownloadAlt
              },
              {
                name: "Web Services",
                icon: faServer
              },
              {
                name: "Botnet",
                icon: faNetworkWired
              },
              {
                name: "Compromise Infrastructure",
                icon: faBug
              }
            ]
          },
          {
            name: "Establish Accounts",
            icon: faUserNinja,
            subtechniques: [
              {
                name: "Social Media Accounts",
                icon: faUserSecret
              },
              {
                name: "Email Accounts",
                icon: faFileAlt
              },
              {
                name: "Cloud Accounts",
                icon: faCloudDownloadAlt
              }
            ]
          }
        ]
      },
      {
        id: "initialAccess",
        title: "INITIAL ACCESS",
        icon: faLockOpen,
        techniques: [
          {
            name: "CVE-Exploits",
            icon: faBug,
            subtechniques: []
          },
          {
            name: "Social Engineering",
            icon: faUserSecret,
            subtechniques: []
          },
          {
            name: "Phishing",
            icon: faFileAlt,
            subtechniques: []
          },
          {
            name: "Exploit Public-Facing Application",
            icon: faBug,
            subtechniques: [
              {
                name: "Web Vulnerabilities",
                icon: faFileCode
              },
              {
                name: "API Vulnerabilities",
                icon: faCode
              },
              {
                name: "CVE Exploitation",
                icon: faBug
              },
              {
                name: "Zero-day Exploitation",
                icon: faExclamation
              }
            ]
          },
          {
            name: "External Remote Services",
            icon: faNetworkWired,
            subtechniques: [
              {
                name: "VPN Compromise",
                icon: faLock
              },
              {
                name: "RDP Exploitation",
                icon: faTerminal
              },
              {
                name: "BruteForce Attacks",
                icon: faLockOpen
              },
              {
                name: "Credential Stuffing",
                icon: faUserSecret
              }
            ]
          },
          {
            name: "Hardware-Based Attacks",
            icon: faTools,
            subtechniques: [
              {
                name: "Hardware Additions",
                icon: faTools
              },
              {
                name: "Removable Media",
                icon: faFileExport
              },
              {
                name: "Supply Chain Compromise",
                icon: faExchangeAlt
              }
            ]
          },
          {
            name: "Valid Accounts",
            icon: faUserNinja,
            subtechniques: [
              {
                name: "Default Credentials",
                icon: faLock
              },
              {
                name: "Domain Accounts",
                icon: faUserSecret
              },
              {
                name: "Local Accounts",
                icon: faUserNinja
              },
              {
                name: "Cloud Accounts",
                icon: faCloudDownloadAlt
              },
              {
                name: "Trusted Relationship",
                icon: faExchangeAlt
              }
            ]
          }
        ]
      },
      {
        id: "execution",
        title: "EXECUTION",
        icon: faRunning,
        techniques: [
          {
            name: "Payload Generation",
            icon: faFileCode,
            subtechniques: []
          },
          {
            name: "Command And Scripting Interpreter",
            icon: faTerminal,
            subtechniques: []
          },
          {
            name: "Windows Command Shell",
            icon: faWindowMaximize,
            subtechniques: []
          },
          {
            name: "PowerShell",
            icon: faTerminal,
            subtechniques: []
          },
          {
            name: "Unix Shell",
            icon: faTerminal,
            subtechniques: []
          },
          {
            name: "Python",
            icon: faFileCode,
            subtechniques: []
          },
          {
            name: "JavaScript",
            icon: faFileCode,
            subtechniques: []
          },
          {
            name: "VBA",
            icon: faFileCode,
            subtechniques: []
          },
          {
            name: "Container Administration Command",
            icon: faServer,
            subtechniques: []
          },
          {
            name: "AppleScript",
            icon: faFileCode,
            subtechniques: []
          },
          {
            name: "Network Device CLI",
            icon: faNetworkWired,
            subtechniques: []
          },
          {
            name: "System Services",
            icon: faServer,
            subtechniques: []
          },
          {
            name: "Service Execution",
            icon: faRunning,
            subtechniques: []
          },
          {
            name: "Windows Management Instrumentation",
            icon: faTools,
            subtechniques: []
          },
          {
            name: "Scheduled-Task-Job",
            icon: faClock,
            subtechniques: []
          },
          {
            name: "Inter-Process Communication",
            icon: faExchangeAlt,
            subtechniques: []
          },
          {
            name: "Shared Modules",
            icon: faFileCode,
            subtechniques: []
          },
          {
            name: "Software Deployment Tools",
            icon: faDownload,
            subtechniques: []
          },
          {
            name: "User Execution",
            icon: faUser,
            subtechniques: []
          }
        ]
      },
      {
        id: "persistence",
        title: "PERSISTENCE",
        icon: faSync,
        techniques: [
          {
            name: "PERSISTENCE",
            icon: faSync,
            subtechniques: []
          }
        ]
      },
      {
        id: "privilegeEscalation",
        title: "PRIVILEGE ESCALATION",
        icon: faLevelUpAlt,
        techniques: [
          {
            name: "Abuse Elevation Control Mechanism",
            icon: faShieldAlt,
            subtechniques: []
          },
          {
            name: "Bypass User Account Control",
            icon: faUnlock,
            subtechniques: []
          },
          {
            name: "Sudo and Sudo Caching",
            icon: faTerminal,
            subtechniques: []
          },
          {
            name: "Access Token Manipulation",
            icon: faKey,
            subtechniques: []
          },
          {
            name: "Account Manipulation",
            icon: faUserCog,
            subtechniques: []
          },
          {
            name: "Boot or Logon Autostart Execution",
            icon: faPowerOff,
            subtechniques: []
          },
          {
            name: "Boot or Logon Initialization Scripts",
            icon: faFileCode,
            subtechniques: []
          },
          {
            name: "Create or Modify System Process",
            icon: faCogs,
            subtechniques: []
          },
          {
            name: "Domain or Tenant Policy Modification",
            icon: faShieldAlt,
            subtechniques: []
          },
          {
            name: "Escape to Host",
            icon: faServer,
            subtechniques: []
          },
          {
            name: "Event Triggered Execution",
            icon: faClock,
            subtechniques: []
          },
          {
            name: "Exploitation for Privilege Escalation",
            icon: faBug,
            subtechniques: []
          },
          {
            name: "Hijack Execution Flow",
            icon: faCode,
            subtechniques: []
          },
          {
            name: "Process Injection",
            icon: faSyringe,
            subtechniques: []
          },
          {
            name: "Dynamic-link Library Injection",
            icon: faFileCode,
            subtechniques: []
          },
          {
            name: "Portable Executable Injection",
            icon: faFileCode,
            subtechniques: []
          },
          {
            name: "Proc Memory",
            icon: faMemory,
            subtechniques: []
          },
          {
            name: "Thread Execution Hijacking",
            icon: faCode,
            subtechniques: []
          },
          {
            name: "VDSO Hijacking",
            icon: faCode,
            subtechniques: []
          },
          {
            name: "Valid Accounts",
            icon: faUser,
            subtechniques: []
          }
        ]
      },
      {
        id: "defenseEvasion",
        title: "DEFENSE EVASION",
        icon: faGhost,
        techniques: [
          {
            name: "Evasion Techniques",
            icon: faGhost,
            subtechniques: []
          },
          {
            name: "Payload Encryption",
            icon: faLock,
            subtechniques: []
          },
          {
            name: "BITS Jobs",
            icon: faTasks,
            subtechniques: []
          },
          {
            name: "Build Image on Host",
            icon: faServer,
            subtechniques: []
          },
          {
            name: "Debugger Evasion",
            icon: faBug,
            subtechniques: []
          },
          {
            name: "Deobfuscate-Decode",
            icon: faCode,
            subtechniques: []
          },
          {
            name: "Deploy Container",
            icon: faServer,
            subtechniques: []
          },
          {
            name: "Direct Volume Access",
            icon: faHdd,
            subtechniques: []
          },
          {
            name: "Domain-Tenant-Policy-Modification",
            icon: faShieldAlt,
            subtechniques: []
          },
          {
            name: "Email Spoofing",
            icon: faEnvelope,
            subtechniques: []
          },
          {
            name: "Execution Guardrails",
            icon: faShieldAlt,
            subtechniques: []
          },
          {
            name: "Exploitation for Defense Evasion",
            icon: faBug,
            subtechniques: []
          },
          {
            name: "File-and Directory Permissions Modification",
            icon: faFile,
            subtechniques: []
          },
          {
            name: "Hide Artifacts",
            icon: faEyeSlash,
            subtechniques: []
          },
          {
            name: "NTFS File Attributes",
            icon: faFile,
            subtechniques: []
          },
          {
            name: "Hidden Files and Directories",
            icon: faFolder,
            subtechniques: []
          },
          {
            name: "Hidden Users",
            icon: faUserSecret,
            subtechniques: []
          },
          {
            name: "Hidden Window",
            icon: faWindowMinimize,
            subtechniques: []
          },
          {
            name: "Impair Defenses",
            icon: faShieldAlt,
            subtechniques: []
          },
          {
            name: "Disable or Modify Tools",
            icon: faTools,
            subtechniques: []
          },
          {
            name: "Disable Windows Event Logging",
            icon: faFileAlt,
            subtechniques: []
          },
          {
            name: "Impersonation",
            icon: faUserSecret,
            subtechniques: []
          },
          {
            name: "Indicator Removal",
            icon: faTrash,
            subtechniques: []
          },
          {
            name: "Clear Command History",
            icon: faHistory,
            subtechniques: []
          },
          {
            name: "Clear Windows Event Logs",
            icon: faFileAlt,
            subtechniques: []
          },
          {
            name: "File Deletion",
            icon: faTrash,
            subtechniques: []
          },
          {
            name: "Indirect Command Execution",
            icon: faTerminal,
            subtechniques: []
          },
          {
            name: "Masquerading",
            icon: faUserSecret,
            subtechniques: []
          },
          {
            name: "Match Legitimate Name or Location",
            icon: faFile,
            subtechniques: []
          },
          {
            name: "Rename System Utilities",
            icon: faFile,
            subtechniques: []
          },
          {
            name: "Masquerade Task or Service",
            icon: faServer,
            subtechniques: []
          },
          {
            name: "Modify Authentication Process",
            icon: faLock,
            subtechniques: []
          },
          {
            name: "Modify Registry",
            icon: faDatabase,
            subtechniques: []
          },
          {
            name: "Modify System Image",
            icon: faServer,
            subtechniques: []
          },
          {
            name: "Network Boundary Bridging",
            icon: faNetworkWired,
            subtechniques: []
          },
          {
            name: "Obfuscated Files or Information",
            icon: faFileCode,
            subtechniques: []
          },
          {
            name: "Binary Padding",
            icon: faFileCode,
            subtechniques: []
          },
          {
            name: "Software Packing",
            icon: faBox,
            subtechniques: []
          },
          {
            name: "Steganography",
            icon: faImage,
            subtechniques: []
          },
          {
            name: "XOR Encoding",
            icon: faCode,
            subtechniques: []
          },
          {
            name: "Plist File Modification",
            icon: faFileCode,
            subtechniques: []
          },
          {
            name: "Pre-OS Boot",
            icon: faPowerOff,
            subtechniques: []
          },
          {
            name: "Process Injection",
            icon: faSyringe,
            subtechniques: []
          },
          {
            name: "Reflective Code Loading",
            icon: faCode,
            subtechniques: []
          },
          {
            name: "Rogue Domain Controller",
            icon: faServer,
            subtechniques: []
          },
          {
            name: "Rootkit",
            icon: faBug,
            subtechniques: []
          },
          {
            name: "Subvert Trust Controls",
            icon: faShieldAlt,
            subtechniques: []
          },
          {
            name: "System Binary Proxy Execution",
            icon: faTerminal,
            subtechniques: []
          },
          {
            name: "System Script Proxy Execution",
            icon: faFileCode,
            subtechniques: []
          },
          {
            name: "Template Injection",
            icon: faFileCode,
            subtechniques: []
          },
          {
            name: "Traffic Signaling",
            icon: faNetworkWired,
            subtechniques: []
          },
          {
            name: "Trusted Developer Utilities Proxy Execution",
            icon: faTools,
            subtechniques: []
          },
          {
            name: "Unused-Unsupported Cloud Regions",
            icon: faCloud,
            subtechniques: []
          },
          {
            name: "Use Alternate Authentication Material",
            icon: faKey,
            subtechniques: []
          },
          {
            name: "Valid Accounts",
            icon: faUser,
            subtechniques: []
          },
          {
            name: "Virtualization-Sandbox Evasion",
            icon: faServer,
            subtechniques: []
          },
          {
            name: "Weaken Encryption",
            icon: faLock,
            subtechniques: []
          },
          {
            name: "XSL Script Processing",
            icon: faFileCode,
            subtechniques: []
          }
        ]
      },
      {
        id: "credentialAccess",
        title: "CREDENTIAL ACCESS",
        icon: faGhost,
        techniques: [
          {
            name: "Credential Access",
            icon: faGhost,
            subtechniques: []
          }
        ]
      },
      {
        id: "discovery",
        title: "DISCOVERY",
        icon: faSearch,
        techniques: [
          {
            name: "Account Discovery",
            icon: faUser,
            subtechniques: []
          },
          {
            name: "Domain Account",
            icon: faUser,
            subtechniques: []
          },
          {
            name: "Email Account",
            icon: faEnvelope,
            subtechniques: []
          },
          {
            name: "Cloud Account",
            icon: faCloud,
            subtechniques: []
          },
          {
            name: "Application Window Discovery",
            icon: faWindowMaximize,
            subtechniques: []
          },
          {
            name: "Browser Information Discovery",
            icon: faGlobe,
            subtechniques: []
          },
          {
            name: "Cloud Infrastructure Discovery",
            icon: faCloud,
            subtechniques: []
          },
          {
            name: "Cloud Service Dashboard",
            icon: faChartLine,
            subtechniques: []
          },
          {
            name: "Cloud Service Discovery",
            icon: faCloud,
            subtechniques: []
          },
          {
            name: "Cloud Storage Object Discovery",
            icon: faDatabase,
            subtechniques: []
          },
          {
            name: "Container and Resource Discovery",
            icon: faServer,
            subtechniques: []
          },
          {
            name: "Debugger Evasion",
            icon: faBug,
            subtechniques: []
          },
          {
            name: "Device Driver Discovery",
            icon: faHdd,
            subtechniques: []
          },
          {
            name: "Domain Trust Discovery",
            icon: faShieldAlt,
            subtechniques: []
          },
          {
            name: "File and Directory Discovery",
            icon: faFolder,
            subtechniques: []
          },
          {
            name: "Group Policy Discovery",
            icon: faUsers,
            subtechniques: []
          },
          {
            name: "Log Enumeration",
            icon: faFileAlt,
            subtechniques: []
          },
          {
            name: "Network Service Discovery",
            icon: faNetworkWired,
            subtechniques: []
          },
          {
            name: "Network Share Discovery",
            icon: faShare,
            subtechniques: []
          },
          {
            name: "Network Sniffing",
            icon: faNetworkWired,
            subtechniques: []
          },
          {
            name: "Password Policy Discovery",
            icon: faLock,
            subtechniques: []
          },
          {
            name: "Peripheral Device Discovery",
            icon: faPlug,
            subtechniques: []
          },
          {
            name: "Permission Groups Discovery",
            icon: faUsers,
            subtechniques: []
          },
          {
            name: "Process Discovery",
            icon: faTasks,
            subtechniques: []
          },
          {
            name: "Query Registry",
            icon: faDatabase,
            subtechniques: []
          },
          {
            name: "Remote System Discovery",
            icon: faServer,
            subtechniques: []
          },
          {
            name: "Software Discovery",
            icon: faBox,
            subtechniques: []
          },
          {
            name: "System Information Discovery",
            icon: faInfoCircle,
            subtechniques: []
          },
          {
            name: "System Location Discovery",
            icon: faMapMarker,
            subtechniques: []
          },
          {
            name: "System Network Configuration Discovery",
            icon: faNetworkWired,
            subtechniques: []
          },
          {
            name: "System Network Connections Discovery",
            icon: faNetworkWired,
            subtechniques: []
          },
          {
            name: "System Owner-User Discovery",
            icon: faUser,
            subtechniques: []
          },
          {
            name: "System Service Discovery",
            icon: faServer,
            subtechniques: []
          },
          {
            name: "System Time Discovery",
            icon: faClock,
            subtechniques: []
          },
          {
            name: "Virtual Machine Discovery",
            icon: faServer,
            subtechniques: []
          }
        ]
      },
      {
        id: "lateralMovement",
        title: "LATERAL MOVEMENT",
        icon: faArrowsAltH,
        techniques: [
          {
            name: "Exploitation of Remote Services",
            icon: faBug,
            subtechniques: []
          },
          {
            name: "Internal Spearphishing",
            icon: faEnvelope,
            subtechniques: []
          },
          {
            name: "Lateral Tool Transfer",
            icon: faExchangeAlt,
            subtechniques: []
          },
          {
            name: "Remote Service Session Hijacking",
            icon: faUserSecret,
            subtechniques: []
          },
          {
            name: "Remote Services",
            icon: faServer,
            subtechniques: []
          },
          {
            name: "Distributed Component Object Model",
            icon: faCode,
            subtechniques: []
          },
          {
            name: "Remote Desktop Protocol",
            icon: faDesktop,
            subtechniques: []
          },
          {
            name: "SSH",
            icon: faTerminal,
            subtechniques: []
          },
          {
            name: "VNC",
            icon: faDesktop,
            subtechniques: []
          },
          {
            name: "Windows Admin Shares",
            icon: faShare,
            subtechniques: []
          },
          {
            name: "Replication Through Removable Media",
            icon: faPlug,
            subtechniques: []
          },
          {
            name: "Software Deployment Tools",
            icon: faDownload,
            subtechniques: []
          },
          {
            name: "Taint Shared Content",
            icon: faShare,
            subtechniques: []
          },
          {
            name: "Use Alternate Authentication Material",
            icon: faKey,
            subtechniques: []
          }
        ]
      },
      {
        id: "collection",
        title: "COLLECTION",
        icon: faDatabase,
        techniques: [
          {
            name: "Adversary-in-the-Middle",
            icon: faNetworkWired,
            subtechniques: []
          },
          {
            name: "LLMNR-NBT-NS Poisoning",
            icon: faNetworkWired,
            subtechniques: []
          },
          {
            name: "ARP Cache Poisoning",
            icon: faNetworkWired,
            subtechniques: []
          },
          {
            name: "Archive Collected Data",
            icon: faArchive,
            subtechniques: []
          },
          {
            name: "Audio Capture",
            icon: faMicrophone,
            subtechniques: []
          },
          {
            name: "Automated Collection",
            icon: faRobot,
            subtechniques: []
          },
          {
            name: "Browser Session Hijacking",
            icon: faGlobe,
            subtechniques: []
          },
          {
            name: "Clipboard Data",
            icon: faClipboard,
            subtechniques: []
          },
          {
            name: "Data from Cloud Storage",
            icon: faCloud,
            subtechniques: []
          },
          {
            name: "Data from Configuration Repository",
            icon: faDatabase,
            subtechniques: []
          },
          {
            name: "Data from Information Repositories",
            icon: faDatabase,
            subtechniques: []
          },
          {
            name: "Data from Local System",
            icon: faHdd,
            subtechniques: []
          },
          {
            name: "Data from Network Shared Drive",
            icon: faShare,
            subtechniques: []
          },
          {
            name: "Data from Removable Media",
            icon: faPlug,
            subtechniques: []
          },
          {
            name: "Data Staged",
            icon: faDatabase,
            subtechniques: []
          },
          {
            name: "Email Collection",
            icon: faEnvelope,
            subtechniques: []
          },
          {
            name: "Input Capture",
            icon: faKeyboard,
            subtechniques: []
          },
          {
            name: "Keylogging",
            icon: faKeyboard,
            subtechniques: []
          },
          {
            name: "Web Portal Capture",
            icon: faGlobe,
            subtechniques: []
          },
          {
            name: "Screen Capture",
            icon: faDesktop,
            subtechniques: []
          },
          {
            name: "Video Capture",
            icon: faVideo,
            subtechniques: []
          }
        ]
      },
      {
        id: "commandAndControl",
        title: "COMMAND AND CONTROL",
        icon: faSatelliteDish,
        techniques: [
          {
            name: "C2 Techniques",
            icon: faGhost,
            subtechniques: []
          },
          {
            name: "Application Layer Protocol",
            icon: faNetworkWired,
            subtechniques: []
          },
          {
            name: "Web Protocols",
            icon: faGlobe,
            subtechniques: []
          },
          {
            name: "DNS",
            icon: faGlobe,
            subtechniques: []
          },
          {
            name: "Mail Protocols",
            icon: faEnvelope,
            subtechniques: []
          },
          {
            name: "Multi-Stage Channels",
            icon: faNetworkWired,
            subtechniques: []
          },
          {
            name: "Communication Through Removable Media",
            icon: faPlug,
            subtechniques: []
          },
          {
            name: "Content Injection",
            icon: faCode,
            subtechniques: []
          },
          {
            name: "Data Encoding",
            icon: faCode,
            subtechniques: []
          },
          {
            name: "Data Obfuscation",
            icon: faCode,
            subtechniques: []
          },
          {
            name: "Dynamic Resolution",
            icon: faGlobe,
            subtechniques: []
          },
          {
            name: "Domain Generation Algorithms",
            icon: faGlobe,
            subtechniques: []
          },
          {
            name: "Fast Flux DNS",
            icon: faGlobe,
            subtechniques: []
          },
          {
            name: "Encrypted Channel",
            icon: faLock,
            subtechniques: []
          },
          {
            name: "Fallback Channels",
            icon: faNetworkWired,
            subtechniques: []
          },
          {
            name: "Hide Infrastructure",
            icon: faServer,
            subtechniques: []
          },
          {
            name: "Ingress Tool Transfer",
            icon: faDownload,
            subtechniques: []
          },
          {
            name: "Non-Application Layer Protocol",
            icon: faNetworkWired,
            subtechniques: []
          },
          {
            name: "Non-Standard Port",
            icon: faNetworkWired,
            subtechniques: []
          },
          {
            name: "Protocol Tunneling",
            icon: faNetworkWired,
            subtechniques: []
          },
          {
            name: "Proxy",
            icon: faServer,
            subtechniques: []
          },
          {
            name: "External Proxy",
            icon: faServer,
            subtechniques: []
          },
          {
            name: "Multi-hop Proxy",
            icon: faServer,
            subtechniques: []
          },
          {
            name: "Domain Fronting",
            icon: faGlobe,
            subtechniques: []
          },
          {
            name: "Remote Access Tools",
            icon: faTerminal,
            subtechniques: []
          },
          {
            name: "Traffic Signaling",
            icon: faNetworkWired,
            subtechniques: []
          },
          {
            name: "Web Service",
            icon: faGlobe,
            subtechniques: []
          }
        ]
      },
      {
        id: "exfiltration",
        title: "EXFILTRATION",
        icon: faCloudDownloadAlt,
        techniques: [
          {
            name: "Automated Exfiltration",
            icon: faRobot,
            subtechniques: []
          },
          {
            name: "Data Transfer Size Limits",
            icon: faDatabase,
            subtechniques: []
          },
          {
            name: "Exfiltration Over Alternative Protocol",
            icon: faNetworkWired,
            subtechniques: []
          },
          {
            name: "Exfiltration Over C2 Channel",
            icon: faNetworkWired,
            subtechniques: []
          },
          {
            name: "Exfiltration Over Other Network Medium",
            icon: faNetworkWired,
            subtechniques: []
          },
          {
            name: "Exfiltration Over Physical Medium",
            icon: faPlug,
            subtechniques: []
          },
          {
            name: "Exfiltration Over Web Service",
            icon: faGlobe,
            subtechniques: []
          },
          {
            name: "Scheduled Transfer",
            icon: faClock,
            subtechniques: []
          },
          {
            name: "Transfer Data to Cloud Account",
            icon: faCloud,
            subtechniques: []
          }
        ]
      }
    ]
  },
  {
    id: "mitreAtlas",
    title: "MITRE ATLAS",
    icon: faGhost,
    techniques: []
  },  {
    id: "Other-Technologies",
    title: "Other Technologies",
    icon: faGhost,
    techniques: [
      {
        name: "Technologies",
        icon: faGhost,
        subtechniques: []
      },
    ]
  },
  {
    id: "simulationDocs",
    title: "Simulation Docs",
    icon: faGhost,
    techniques: [
      {
        name: "Simulation Docs",
        icon: faGhost,
        subtechniques: []
      },
    ]
  },

]; 