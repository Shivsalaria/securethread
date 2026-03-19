import {
  faGhost,
  faSync,
  faLevelUpAlt,
  faSearch,
  faEye,
  faTools,
  faLockOpen,
  faSatelliteDish,
  faDatabase,
  faCloudDownloadAlt,
  faArrowsAltH,
  faRunning,
  faChartLine,
  faBug,
  faShieldAlt,
  faDownload,
  faUserNinja,
  faLock,
  faNetworkWired,
  faUserSecret,
  faExchangeAlt,
  faTerminal,
  faWindowMaximize,
  faServer,
  faFileCode,
  faFileAlt,
  faHome,
  faExclamation,
  faEnvelope,
  faUser,
  faKey,
  faClock,
  faPowerOff,
  faCogs,
  faHistory,
  faVideo,
  faMicrophone,
  faCloud,
  faUnlock,
  faUserCog,
  faSyringe,
  faSitemap,
  faComments
} from '@fortawesome/free-solid-svg-icons';
import attackMatrixData from '@/data/mitreAttackMatrix';
import atlasData from '@/data/mitreAtlasMatrix';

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

type MatrixSubTechnique = {
  subtechnique_name: string;
};

type MatrixSubTactic = {
  technique_name: string;
  sub_techniques?: MatrixSubTechnique[];
};

type MatrixTactic = {
  tactic: string;
  sub_tactics?: MatrixSubTactic[];
};

const defaultTechniqueIcon = faFileCode;
const defaultSubTechniqueIcon = faFileCode;

const tacticIdMap: Record<string, string> = {
  Reconnaissance: 'reconnaissance',
  'Resource Development': 'resourceDevelopment',
  'Initial Access': 'initialAccess',
  Execution: 'execution',
  Persistence: 'persistence',
  'Privilege Escalation': 'privilegeEscalation',
  'Defense Evasion': 'defenseEvasion',
  'Credential Access': 'credentialAccess',
  Discovery: 'discovery',
  'Lateral Movement': 'lateralMovement',
  Collection: 'collection',
  'Command and Control': 'commandAndControl',
  Exfiltration: 'exfiltration',
  Impact: 'impact',
  'AI Model Access': 'aiModelAccess',
  'AI Attack Staging': 'aiAttackStaging'
};

const tacticIconMap: Record<string, any> = {
  Reconnaissance: faEye,
  'Resource Development': faTools,
  'Initial Access': faLockOpen,
  Execution: faRunning,
  Persistence: faSync,
  'Privilege Escalation': faLevelUpAlt,
  'Defense Evasion': faGhost,
  'Credential Access': faGhost,
  Discovery: faSearch,
  'Lateral Movement': faArrowsAltH,
  Collection: faDatabase,
  'Command and Control': faSatelliteDish,
  Exfiltration: faCloudDownloadAlt,
  Impact: faExclamation,
  'AI Model Access': faCogs,
  'AI Attack Staging': faSitemap
};

const nameIconOverrides: Record<string, any> = {
  Dashboard: faChartLine,
  Chat: faComments,
  OSINT: faEye,
  'Active Scanning': faSearch,
  Phishing: faFileAlt,
  'Social Engineering': faUserSecret,
  'CVE-Exploits': faBug,
  'External Remote Services': faNetworkWired,
  'Hardware-Based Attacks': faTools,
  'Valid Accounts': faUserNinja,
  'Command And Scripting Interpreter': faTerminal,
  'Windows Command Shell': faWindowMaximize,
  PowerShell: faTerminal,
  'Unix Shell': faTerminal,
  Python: faFileCode,
  JavaScript: faFileCode,
  VBA: faFileCode,
  'Container Administration Command': faServer,
  'Network Device CLI': faNetworkWired,
  'System Services': faServer,
  'Service Execution': faRunning,
  'Scheduled Task/Job': faClock,
  'Inter-Process Communication': faExchangeAlt,
  'Shared Modules': faFileCode,
  'Software Deployment Tools': faDownload,
  'User Execution': faUser,
  'Abuse Elevation Control Mechanism': faShieldAlt,
  'Bypass User Account Control': faUnlock,
  'Access Token Manipulation': faKey,
  'Account Manipulation': faUserCog,
  'Boot or Logon Autostart Execution': faPowerOff,
  'Boot or Logon Initialization Scripts': faFileCode,
  'Create or Modify System Process': faCogs,
  'Domain or Tenant Policy Modification': faShieldAlt,
  'Event Triggered Execution': faClock,
  'Process Injection': faSyringe
};

const keywordIconMap: Array<{ pattern: RegExp; icon: any }> = [
  { pattern: /phish/i, icon: faEnvelope },
  { pattern: /scan/i, icon: faSearch },
  { pattern: /account/i, icon: faUser },
  { pattern: /credential|password/i, icon: faLock },
  { pattern: /network|dns|domain/i, icon: faNetworkWired },
  { pattern: /cloud/i, icon: faCloud },
  { pattern: /email/i, icon: faEnvelope },
  { pattern: /proxy|protocol|channel/i, icon: faSatelliteDish },
  { pattern: /data|database|storage|repository/i, icon: faDatabase },
  { pattern: /server|service/i, icon: faServer },
  { pattern: /malware|exploit|payload|rootkit/i, icon: faBug },
  { pattern: /log|audit/i, icon: faHistory },
  { pattern: /exfiltration|transfer/i, icon: faCloudDownloadAlt },
  { pattern: /execute|script|code|shell/i, icon: faFileCode },
  { pattern: /video|screen/i, icon: faVideo },
  { pattern: /audio|microphone/i, icon: faMicrophone },
  { pattern: /ai|ml|model|llm|prompt|inference/i, icon: faCogs },
  { pattern: /poison|adversarial|attack.*staging/i, icon: faSitemap },
  { pattern: /rag|retrieval/i, icon: faDatabase },
  { pattern: /agent|tool.*invocation/i, icon: faTools }
];

const toCamelCase = (value: string): string => {
  const segments = value
    .replace(/[^a-zA-Z0-9]+/g, ' ')
    .trim()
    .split(' ')
    .filter(Boolean);

  if (segments.length === 0) {
    return value.toLowerCase();
  }

  return segments
    .map((segment, index) => {
      const lower = segment.toLowerCase();
      if (index === 0) {
        return lower;
      }
      return lower.charAt(0).toUpperCase() + lower.slice(1);
    })
    .join('');
};

const getCategoryId = (tacticName: string) => tacticIdMap[tacticName] ?? toCamelCase(tacticName);

const getIconForName = (name: string, fallbackIcon?: any) => {
  if (nameIconOverrides[name]) {
    return nameIconOverrides[name];
  }

  const keywordMatch = keywordIconMap.find(({ pattern }) => pattern.test(name));
  if (keywordMatch) {
    return keywordMatch.icon;
  }

  return fallbackIcon ?? defaultTechniqueIcon;
};

const mapSubtechniques = (subTactic?: MatrixSubTactic): SubTechnique[] => {
  if (!subTactic || !Array.isArray(subTactic.sub_techniques)) {
    return [];
  }

  return subTactic.sub_techniques.map((subtechnique) => ({
    name: subtechnique.subtechnique_name,
    icon: getIconForName(subtechnique.subtechnique_name, defaultSubTechniqueIcon)
  }));
};

const buildMitreCategories = (): Category[] => {
  if (!Array.isArray(attackMatrixData.techniques)) {
    return [];
  }

  return attackMatrixData.techniques.map((tactic: MatrixTactic) => {
    const subTactics: MatrixSubTactic[] = Array.isArray(tactic.sub_tactics) ? tactic.sub_tactics : [];
    const tacticIcon = tacticIconMap[tactic.tactic] ?? faGhost;

    return {
      id: getCategoryId(tactic.tactic),
      title: tactic.tactic.toUpperCase(),
      icon: tacticIcon,
      techniques: subTactics.map((subTactic) => ({
        name: subTactic.technique_name,
        icon: getIconForName(subTactic.technique_name, tacticIcon),
        subtechniques: mapSubtechniques(subTactic)
      }))
    };
  });
};

const attackHomeCategory: Category = {
  id: "attackHome",
  title: "ATTACK INFRA HOME",
  icon: faHome,
  techniques: [
    {
      name: "Attack Infra Home",
      icon: faHome,
      subtechniques: []
    }
  ]
};

const buildAtlasCategories = (): Category[] => {
  if (!Array.isArray(atlasData.techniques)) {
    return [];
  }

  return atlasData.techniques.map((tactic: MatrixTactic) => {
    const subTactics: MatrixSubTactic[] = Array.isArray(tactic.sub_tactics) ? tactic.sub_tactics : [];
    const tacticIcon = tacticIconMap[tactic.tactic] ?? faGhost;

    return {
      id: getCategoryId(tactic.tactic),
      title: tactic.tactic.toUpperCase(),
      icon: tacticIcon,
      techniques: subTactics.map((subTactic) => ({
        name: subTactic.technique_name,
        icon: getIconForName(subTactic.technique_name, tacticIcon),
        subtechniques: mapSubtechniques(subTactic)
      }))
    };
  });
};

const atlasHomeCategory: Category = {
  id: "atlasHome",
  title: "ATTACK AI HOME",
  icon: faHome,
  techniques: [
    {
      name: "Attack Ai Home",
      icon: faHome,
      subtechniques: []
    },
    {
      name: "Ai Red Teaming",
      icon: faUserNinja,
      subtechniques: []
    }
  ]
};

const dynamicMitreCategories: Category[] = [attackHomeCategory, ...buildMitreCategories()];
const dynamicAtlasCategories: Category[] = [atlasHomeCategory, ...buildAtlasCategories()];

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
        name: "Team Performance",
        icon: faChartLine,
        subtechniques: []
      },
      {
        name: "Attack Ai Scope",
        icon: faSitemap,
        subtechniques: []
      },
      {
        name: "Attack Infra Scope",
        icon: faBug,
        subtechniques: []
      },
      {
        name: "Users",
        icon: faUserCog,
        subtechniques: []
      },
      {
        name: "Audit Logs",
        icon: faHistory,
        subtechniques: []
      },
      {
        name: "Team System Logs",
        icon: faTerminal,
        subtechniques: []
      },
      {
        name: "License",
        icon: faKey,
        subtechniques: []
      },
      {
        name: "Profile 2FA",
        icon: faShieldAlt,
        subtechniques: []
      }
    ]
  },

  {
    id: "mitreAtlas",
    title: "ATTACK AI",
    icon: faSitemap,
    techniques: [],
    categories: dynamicAtlasCategories
  },
  {
    id: "mitreAttack",
    title: "ATTACK INFRA",
    icon: faBug,
    techniques: [],
    categories: dynamicMitreCategories
  },
  {
    id: "chat",
    title: "CHAT",
    icon: faComments,
    techniques: [
      {
        name: "Chat",
        icon: faComments,
        subtechniques: []
      }
    ]
  },
]

