
export const mockDashboardData = {
  success: true,
  data: {
    // 1. TOTAL FINDINGS (Top Left Card)
    totalFindings: {
      total: 156,
      completed: 89,
      inProgress: 67,
      percentComplete: 57,
      vsLastPeriod: "+12%",
      weeklyTrend: [12, 15, 18, 22, 28, 35, 42],
      byFramework: {
        "mitre-attack": { total: 98, completed: 56, inProgress: 42 },
        "mitre-atlas": { total: 58, completed: 33, inProgress: 25 }
      }
    },

    // 2. TOP TOOLS (Top Tools Card)
    topTools: [
      {
        toolName: "Nmap",
        usageCount: 247,
        category: "Reconnaissance",
        linkedFindings: 12,
        lastUsed: "2024-01-20T10:30:00Z"
      },
      {
        toolName: "Cobalt Strike",
        usageCount: 189,
        category: "C2",
        linkedFindings: 8,
        lastUsed: "2024-01-20T15:22:00Z"
      },
      {
        toolName: "Metasploit",
        usageCount: 156,
        category: "Exploitation",
        linkedFindings: 15,
        lastUsed: "2024-01-20T14:10:00Z"
      },
      {
        toolName: "Burp Suite",
        usageCount: 142,
        category: "Web Application",
        linkedFindings: 10,
        lastUsed: "2024-01-20T16:45:00Z"
      },
      {
        toolName: "BloodHound",
        usageCount: 98,
        category: "Active Directory",
        linkedFindings: 7,
        lastUsed: "2024-01-20T13:20:00Z"
      }
    ],

    // 3. TOOL CATEGORY BAR CHART
    toolCategoriesChart: [
      { category: "Reconnaissance", count: 45, percentage: 22 },
      { category: "Initial Access", count: 38, percentage: 18 },
      { category: "Execution", count: 32, percentage: 16 },
      { category: "Persistence", count: 28, percentage: 14 },
      { category: "Privilege Escalation", count: 25, percentage: 12 },
      { category: "Defense Evasion", count: 20, percentage: 10 },
      { category: "Other", count: 17, percentage: 8 }
    ],

    // 4. FINDING COVERAGE (Top Right Card)
    findingCoverage: {
      "mitre-attack": {
        totalFindings: 98,
        completed: 56,
        incomplete: 42,
        completionRate: 57,
        tacticsCount: 14,
        tacticsCovered: 10,
        tacticsCoveragePercent: 71,
        techniquesCount: 193,
        techniquesCovered: 45,
        techniquesCoveragePercent: 23
      },
      "mitre-atlas": {
        totalFindings: 58,
        completed: 33,
        incomplete: 25,
        completionRate: 57,
        tacticsCount: 12,
        tacticsCovered: 8,
        tacticsCoveragePercent: 67,
        techniquesCount: 156,
        techniquesCovered: 28,
        techniquesCoveragePercent: 18
      },
      overall: {
        totalFindings: 156,
        completed: 89,
        incomplete: 67,
        completionRate: 57
      }
    },

    // 5. TOTAL C2 FRAMEWORKS
    c2Infrastructure: {
      totalFrameworks: 8,
      active: 5,
      inactive: 3,
      frameworks: [
        { name: "Cobalt Strike", status: "active", agents: 12 },
        { name: "Sliver", status: "active", agents: 8 },
        { name: "Empire", status: "inactive", agents: 0 },
        { name: "Covenant", status: "active", agents: 5 },
        { name: "Mythic", status: "active", agents: 3 },
        { name: "PoshC2", status: "inactive", agents: 0 },
        { name: "Havoc", status: "active", agents: 2 },
        { name: "Brute Ratel", status: "inactive", agents: 0 }
      ],
      totalAgents: 20
    },

    // 6. RECENT ACTIVITY
    recentActivity: [
      {
        id: "finding_123",
        type: "finding",
        title: "SQL Injection found in login",
        path: "Initial Access/Exploit Public-Facing Application",
        status: "completed",
        attackProfile: "mitre-attack",
        timestamp: "2024-01-20T15:30:00Z",
        relativeTime: "2 hours ago",
        actor: "John Doe"
      },
      {
        id: "finding_122",
        type: "finding",
        title: "Privilege escalation via sudo",
        path: "Privilege Escalation/Sudo and Sudo Caching",
        status: "in_progress",
        attackProfile: "mitre-attack",
        timestamp: "2024-01-20T14:15:00Z",
        relativeTime: "3 hours ago",
        actor: "Jane Smith"
      },
      {
        id: "finding_121",
        type: "tool",
        title: "Nmap scan completed",
        path: "Reconnaissance/Active Scanning",
        status: "completed",
        attackProfile: "mitre-attack",
        timestamp: "2024-01-20T13:45:00Z",
        relativeTime: "4 hours ago",
        actor: "John Doe"
      },
      {
        id: "finding_120",
        type: "finding",
        title: "Credential dumping via Mimikatz",
        path: "Credential Access/OS Credential Dumping",
        status: "completed",
        attackProfile: "mitre-attack",
        timestamp: "2024-01-20T12:30:00Z",
        relativeTime: "5 hours ago",
        actor: "Jane Smith"
      },
      {
        id: "finding_119",
        type: "c2",
        title: "Cobalt Strike beacon deployed",
        path: "Command and Control/Application Layer Protocol",
        status: "in_progress",
        attackProfile: "mitre-attack",
        timestamp: "2024-01-20T11:20:00Z",
        relativeTime: "6 hours ago",
        actor: "John Doe"
      }
    ],

    // 7. FINDING COMPLETION TIMELINE (Timeline History)
    completionTimeline: {
      daily: [
        { date: "2024-01-01", completed: 2, inProgress: 5 },
        { date: "2024-01-02", completed: 3, inProgress: 4 },
        { date: "2024-01-03", completed: 2, inProgress: 6 },
        { date: "2024-01-04", completed: 4, inProgress: 5 },
        { date: "2024-01-05", completed: 3, inProgress: 7 },
        { date: "2024-01-06", completed: 2, inProgress: 6 },
        { date: "2024-01-07", completed: 5, inProgress: 8 },
        { date: "2024-01-08", completed: 3, inProgress: 7 },
        { date: "2024-01-09", completed: 4, inProgress: 6 },
        { date: "2024-01-10", completed: 3, inProgress: 9 }
      ],
      weekly: [
        { week: "Week 1", completed: 12, inProgress: 18 },
        { week: "Week 2", completed: 15, inProgress: 22 },
        { week: "Week 3", completed: 18, inProgress: 20 },
        { week: "Week 4", completed: 20, inProgress: 25 }
      ],
      monthly: [
        { month: "Jan", completed: 45, inProgress: 67 },
        { month: "Feb", completed: 52, inProgress: 72 },
        { month: "Mar", completed: 48, inProgress: 65 }
      ],
      cumulative: [
        { date: "2024-01-01", totalCompleted: 2 },
        { date: "2024-01-02", totalCompleted: 5 },
        { date: "2024-01-03", totalCompleted: 8 },
        { date: "2024-01-04", totalCompleted: 12 },
        { date: "2024-01-05", totalCompleted: 15 },
        { date: "2024-01-06", totalCompleted: 18 },
        { date: "2024-01-07", totalCompleted: 23 },
        { date: "2024-01-08", totalCompleted: 26 },
        { date: "2024-01-09", totalCompleted: 30 },
        { date: "2024-01-10", totalCompleted: 33 }
      ]
    },

    // 8. TOP 7 TACTICS BY COVERAGE (Bottom Right)
    topTacticsCoverage: {
      "mitre-attack": [
        {
          tacticName: "Reconnaissance",
          completionCount: 18,
          inProgressCount: 12,
          totalFindings: 30,
          completionRate: 60,
          recentItems: [
            {
              name: "Network Scanning",
              technique: "Active_Scanning",
              subTechnique: "Scanning_IP_Blocks",
              status: "completed",
              updatedAt: "2024-01-20T15:30:00Z"
            },
            {
              name: "Port Enumeration",
              technique: "Active_Scanning",
              subTechnique: "Scanning_Ports",
              status: "completed",
              updatedAt: "2024-01-20T14:20:00Z"
            },
            {
              name: "Service Discovery",
              technique: "Active_Scanning",
              subTechnique: "Scanning_Services",
              status: "in_progress",
              updatedAt: "2024-01-20T13:10:00Z"
            }
          ]
        },
        {
          tacticName: "Initial Access",
          completionCount: 15,
          inProgressCount: 8,
          totalFindings: 23,
          completionRate: 65,
          recentItems: [
            {
              name: "Phishing Campaign",
              technique: "Phishing",
              subTechnique: "Spearphishing_Link",
              status: "completed",
              updatedAt: "2024-01-20T16:00:00Z"
            },
            {
              name: "SQL Injection",
              technique: "Exploit_Public_Facing_Application",
              subTechnique: "",
              status: "completed",
              updatedAt: "2024-01-20T15:30:00Z"
            }
          ]
        },
        {
          tacticName: "Execution",
          completionCount: 12,
          inProgressCount: 10,
          totalFindings: 22,
          completionRate: 55,
          recentItems: []
        },
        {
          tacticName: "Persistence",
          completionCount: 10,
          inProgressCount: 8,
          totalFindings: 18,
          completionRate: 56,
          recentItems: []
        },
        {
          tacticName: "Privilege Escalation",
          completionCount: 8,
          inProgressCount: 7,
          totalFindings: 15,
          completionRate: 53,
          recentItems: []
        },
        {
          tacticName: "Defense Evasion",
          completionCount: 6,
          inProgressCount: 9,
          totalFindings: 15,
          completionRate: 40,
          recentItems: []
        },
        {
          tacticName: "Credential Access",
          completionCount: 5,
          inProgressCount: 6,
          totalFindings: 11,
          completionRate: 45,
          recentItems: []
        }
      ],
      "mitre-atlas": [
        {
          tacticName: "ML Model Access",
          completionCount: 10,
          inProgressCount: 5,
          totalFindings: 15,
          completionRate: 67,
          recentItems: []
        },
        {
          tacticName: "ML Attack Staging",
          completionCount: 8,
          inProgressCount: 6,
          totalFindings: 14,
          completionRate: 57,
          recentItems: []
        }
      ],
      combined: []
    },

    // 9. ATTACK COVERAGE HEATMAP
    coverageHeatmap: {
      "mitre-attack": [
        {
          tactic: "Reconnaissance",
          techniques: [
            {
              techniqueName: "Active Scanning",
              techniqueId: "T1595",
              findingsCount: 3,
              status: "completed",
              intensity: 100
            },
            {
              techniqueName: "Gather Victim Identity Information",
              techniqueId: "T1589",
              findingsCount: 0,
              status: "none",
              intensity: 0
            },
            {
              techniqueName: "Gather Victim Network Information",
              techniqueId: "T1590",
              findingsCount: 2,
              status: "in_progress",
              intensity: 66
            }
          ]
        }
      ],
      "mitre-atlas": [],
      summary: {
        totalCells: 400,
        coveredCells: 85,
        completedCells: 48,
        gapsCells: 315,
        coveragePercent: 21
      }
    },

    // 10. ADDITIONAL USEFUL METRICS
    additionalMetrics: {
      totalNotes: 245,
      totalEvidence: 89,
      avgFindingsPerDay: 3.2,
      avgCompletionTime: "2.5 days",
      mostActiveTactic: "Reconnaissance",
      leastCoveredTactic: "Impact",
      engagementDuration: 45,
      velocityTrend: "+15%"
    },

    // 11. FRAMEWORK COMPARISON
    frameworkComparison: {
      chart: [
        { metric: "Total Findings", attack: 98, atlas: 58 },
        { metric: "Completed", attack: 56, atlas: 33 },
        { metric: "Coverage %", attack: 23, atlas: 18 }
      ]
    },

    // 12. METADATA
    metadata: {
      profileId: "673d4c7f0d29e95bc2bf4e88",
      profileName: "Client XYZ Red Team Engagement",
      subprofileId: "673d4c7f0d29e95bc2bf4e89",
      subprofileName: "External Network Assessment",
      generatedAt: "2024-01-20T17:30:00Z",
      periodDays: 30,
      dataFreshness: "real-time"
    }
  }
};
