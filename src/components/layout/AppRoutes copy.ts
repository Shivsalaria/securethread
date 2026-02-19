export const attackMatrixData = {
    "name": "Complete Enterprise ATT&CK Matrix",
    "techniques": [
      {
        "tactic": "Reconnaissance",
        "sub_tactics": [
          {
            "techniqueId": "T1595",
            "technique_name": "Active Scanning",
            "state": true,
            "progress": 0,
            "totalSubtechniques": 3,
            "sub_techniques": [
              {
                "subtechniqueId": "T1595.001",
                "subtechnique_name": "Scanning IP Blocks",
                "state": false
              },
              {
                "subtechniqueId": "T1595.002",
                "subtechnique_name": "Vulnerability Scanning",
                "state": false
              },
              {
                "subtechniqueId": "T1595.003",
                "subtechnique_name": "Wordlist Scanning",
                "state": false
              }
            ]
          },
          {
            "techniqueId": "T1592",
            "technique_name": "Gather Victim Host Information",
            "state": false,
            "progress": 100,
            "totalSubtechniques": 4,
            "sub_techniques": [
              {
                "subtechniqueId": "T1592.004",
                "subtechnique_name": "Client Configuration",
                "state": true
              },
              {
                "subtechniqueId": "T1592.003",
                "subtechnique_name": "Firmware",
                "state": true
              },
              {
                "subtechniqueId": "T1592.001",
                "subtechnique_name": "Hardware",
                "state": true
              },
              {
                "subtechniqueId": "T1592.002",
                "subtechnique_name": "Software",
                "state": true
              }
            ]
          },
          {
            "techniqueId": "T1589",
            "technique_name": "Gather Victim Identity Information",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 3,
            "sub_techniques": [
              {
                "subtechniqueId": "T1589.002",
                "subtechnique_name": "Email Addresses",
                "state": false
              },
              {
                "subtechniqueId": "T1589.001",
                "subtechnique_name": "Credentials",
                "state": false
              },
              {
                "subtechniqueId": "T1589.003",
                "subtechnique_name": "Employee Names",
                "state": false
              }
            ]
          },
          {
            "techniqueId": "T1590",
            "technique_name": "Gather Victim Network Information",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 6,
            "sub_techniques": [
              {
                "subtechniqueId": "T1590.001",
                "subtechnique_name": "Domain Properties",
                "state": false
              },
              {
                "subtechniqueId": "T1590.002",
                "subtechnique_name": "DNS",
                "state": false
              },
              {
                "subtechniqueId": "T1590.003",
                "subtechnique_name": "Network Trust Dependencies",
                "state": false
              },
              {
                "subtechniqueId": "T1590.004",
                "subtechnique_name": "Network Topology",
                "state": false
              },
              {
                "subtechniqueId": "T1590.005",
                "subtechnique_name": "IP Addresses",
                "state": false
              },
              {
                "subtechniqueId": "T1590.006",
                "subtechnique_name": "Network Security Appliances",
                "state": false
              }
            ]
          },
          {
            "techniqueId": "T1591",
            "technique_name": "Gather Victim Org Information",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 4,
            "sub_techniques": [
              {
                "subtechniqueId": "T1591.002",
                "subtechnique_name": "Business Relationships",
                "state": false
              },
              {
                "subtechniqueId": "T1591.001",
                "subtechnique_name": "Determine Physical Locations",
                "state": false
              },
              {
                "subtechniqueId": "T1591.003",
                "subtechnique_name": "Identity Business Tempo",
                "state": false
              },
              {
                "subtechniqueId": "T1591.004",
                "subtechnique_name": "Identity  Roles",
                "state": false
              }
            ]
          },
          {
            "techniqueId": "T1598",
            "technique_name": "Phishing for Information",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 4,
            "sub_techniques": [
              {
                "subtechniqueId": "T1598.002",
                "subtechnique_name": "Spearphishing Attachment",
                "state": false
              },
              {
                "subtechniqueId": "T1598.003",
                "subtechnique_name": "Spearphishing Link",
                "state": false
              },
              {
                "subtechniqueId": "T1598.001",
                "subtechnique_name": "Spearphishing via Service",
                "state": false
              },
              {
                "subtechniqueId": "T1598.004",
                "subtechnique_name": "Spearphishing Voice",
                "state": false
              }
            ]
          },
          {
            "techniqueId": "T1597",
            "technique_name": "Search Closed Sources",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 2,
            "sub_techniques": [
              {
                "subtechniqueId": "T1597.001",
                "subtechnique_name": "Threat Intel Vendors",
                "state": false
              },
              {
                "subtechniqueId": "T1597.002",
                "subtechnique_name": "Purchase Technical Data",
                "state": false
              }
            ]
          },
          {
            "techniqueId": "T1596",
            "technique_name": "Search Open Technical Databases",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 5,
            "sub_techniques": [
              {
                "subtechniqueId": "T1596.002",
                "subtechnique_name": "WHOIS",
                "state": false
              },
              {
                "subtechniqueId": "T1596.001",
                "subtechnique_name": "DNS/Passive DNS",
                "state": false
              },
              {
                "subtechniqueId": "T1596.003",
                "subtechnique_name": "Digital Certificates",
                "state": false
              },
              {
                "subtechniqueId": "T1596.004",
                "subtechnique_name": "CDNs",
                "state": false
              },
              {
                "subtechniqueId": "T1596.005",
                "subtechnique_name": "Scan Databases",
                "state": false
              }
            ]
          },
          {
            "techniqueId": "T1593",
            "technique_name": "Search Open Website/Domians",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 3,
            "sub_techniques": [
              {
                "subtechniqueId": "T1593.001",
                "subtechnique_name": "Social Media",
                "state": false
              },
              {
                "subtechniqueId": "T1593.002",
                "subtechnique_name": "Search Engines",
                "state": false
              },
              {
                "subtechniqueId": "T1593.003",
                "subtechnique_name": "Code Repositories",
                "state": false
              }
            ]
          },
          {
            "techniqueId": "T1681",
            "technique_name": "Search Threat Vendor Data",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 1
          },
          {
            "techniqueId": "T1594",
            "technique_name": "Search Victim-Owned Websites",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 0
          }
        ],
        "totalSubtechniques": 11,
        "state": true,
        "progress": 9
      },
      {
        "tactic": "Resource Development",
        "sub_tactics": [
          {
            "techniqueId": "T1650",
            "technique_name": "Acquire Access",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 0
          },
          {
            "techniqueId": "T1583",
            "technique_name": "Acquire Infrastructure",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 8,
            "sub_techniques": [
              {
                "subtechniqueId": "T1583.001",
                "subtechnique_name": "Domains",
                "state": false
              },
              {
                "subtechniqueId": "T1583.002",
                "subtechnique_name": "DNS Server",
                "state": false
              },
              {
                "subtechniqueId": "T1583.003",
                "subtechnique_name": "Virtual Private Server",
                "state": false
              },
              {
                "subtechniqueId": "T1583.004",
                "subtechnique_name": "Server",
                "state": false
              },
              {
                "subtechniqueId": "T1583.005",
                "subtechnique_name": "Botnet",
                "state": false
              },
              {
                "subtechniqueId": "T1583.006",
                "subtechnique_name": "Web Services",
                "state": false
              },
              {
                "subtechniqueId": "T1583.007",
                "subtechnique_name": "Serverless",
                "state": false
              },
              {
                "subtechniqueId": "T1583.008",
                "subtechnique_name": "Malvertising",
                "state": false
              }
            ]
          },
          {
            "techniqueId": "T1586",
            "technique_name": "Comporomise Accounts",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 3,
            "sub_techniques": [
              {
                "subtechniqueId": "T1586.002",
                "subtechnique_name": "Email Accounts",
                "state": false
              },
              {
                "subtechniqueId": "T1586.001",
                "subtechnique_name": "Social Media Accounts",
                "state": false
              },
              {
                "subtechniqueId": "T1586.003",
                "subtechnique_name": "Cloud Accounts",
                "state": false
              }
            ]
          },
          {
            "techniqueId": "T1584",
            "technique_name": "Comporomise Infrastructure",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 8,
            "sub_techniques": [
              {
                "subtechniqueId": "T1854.001",
                "subtechnique_name": "Domains",
                "state": false
              },
              {
                "subtechniqueId": "T1854.002",
                "subtechnique_name": "DNS Server",
                "state": false
              },
              {
                "subtechniqueId": "T1854.003",
                "subtechnique_name": "Virtual Private Server",
                "state": false
              },
              {
                "subtechniqueId": "T1854.004",
                "subtechnique_name": "Server",
                "state": false
              },
              {
                "subtechniqueId": "T1854.005",
                "subtechnique_name": "Botnet",
                "state": false
              },
              {
                "subtechniqueId": "T1854.006",
                "subtechnique_name": "Web Services",
                "state": false
              },
              {
                "subtechniqueId": "T1854.007",
                "subtechnique_name": "Serverless",
                "state": false
              },
              {
                "subtechniqueId": "T1854.008",
                "subtechnique_name": "Network Devices",
                "state": false
              }
            ]
          },
          {
            "techniqueId": "T1587",
            "technique_name": "Develop Capabilities",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 4,
            "sub_techniques": [
              {
                "subtechniqueId": "T1587.001",
                "subtechnique_name": "Malware",
                "state": false
              },
              {
                "subtechniqueId": "T1587.002",
                "subtechnique_name": "Code Signing Certificates",
                "state": false
              },
              {
                "subtechniqueId": "T1587.003",
                "subtechnique_name": "Digital Certificates",
                "state": false
              },
              {
                "subtechniqueId": "T1587.004",
                "subtechnique_name": "Exploits",
                "state": false
              }
            ]
          },
          {
            "techniqueId": "Establish Accounts",
            "technique_name": "T1585",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 3,
            "sub_techniques": [
              {
                "subtechniqueId": "Email Accounts",
                "subtechnique_name": "T1585.002",
                "state": false
              },
              {
                "subtechniqueId": "T1585.001",
                "subtechnique_name": "Social Media Accounts",
                "state": false
              },
              {
                "subtechniqueId": "T1585.003",
                "subtechnique_name": "Cloud Accounts",
                "state": false
              }
            ]
          },
          {
            "techniqueId": "Obtain Capabilities",
            "technique_name": "T1588",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 7,
            "sub_techniques": [
              {
                "subtechniqueId": "T1588.001",
                "subtechnique_name": "Malware",
                "state": false
              },
              {
                "subtechniqueId": "T1588.002",
                "subtechnique_name": "Tool",
                "state": false
              },
              {
                "subtechniqueId": "T1588.003",
                "subtechnique_name": "Code Signing Certificates",
                "state": false
              },
              {
                "subtechniqueId": "T1588.004",
                "subtechnique_name": "Digital Certificates",
                "state": false
              },
              {
                "subtechniqueId": "T1588.005",
                "subtechnique_name": "Exploits",
                "state": false
              },
              {
                "subtechniqueId": "T1588.006",
                "subtechnique_name": "Vulnerability",
                "state": false
              },
              {
                "subtechniqueId": "T1588.007",
                "subtechnique_name": "Artificial Intelligence",
                "state": false
              }
            ]
          },
          {
            "techniqueId": "T1608",
            "technique_name": "Stage Capabilities",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 6,
            "sub_techniques": [
              {
                "subtechniqueId": "T1608.001",
                "subtechnique_name": "Upload Malware",
                "state": false
              },
              {
                "subtechniqueId": "T1608.002",
                "subtechnique_name": "Upload Tool",
                "state": false
              },
              {
                "subtechniqueId": "T1608.003",
                "subtechnique_name": "Install Digital Certificates",
                "state": false
              },
              {
                "subtechniqueId": "T1608.004",
                "subtechnique_name": "Drive-by Target",
                "state": false
              },
              {
                "subtechniqueId": "T1608.005",
                "subtechnique_name": "Link Target",
                "state": false
              },
              {
                "subtechniqueId": "T1608.006",
                "subtechnique_name": "SEO Positioning",
                "state": false
              }
            ]
          }
        ],
        "totalSubtechniques": 8,
        "state": false,
        "progress": 0
      },
      {
        "tactic": "Initial Access",
        "sub_tactics": [
          {
            "techniqueId": "T1659",
            "technique_name": "Content Injection",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 0
          },
          {
            "techniqueId": "T1189",
            "technique_name": "Drive-by Compromise",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 0
          },
          {
            "techniqueId": "T1190",
            "technique_name": "Exploit Public-Facing Application",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 0
          },
          {
            "techniqueId": "T1133",
            "technique_name": "External Remote Services",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 0
          },
          {
            "techniqueId": "T1200",
            "technique_name": "Hardware Additions",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 0
          },
          {
            "techniqueId": "T1566",
            "technique_name": "Phishing",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 4,
            "sub_techniques": [
              {
                "subtechniqueId": "T1566.001",
                "subtechnique_name": "Spearphishing Attachment",
                "state": false
              },
              {
                "subtechniqueId": "T1566.002",
                "subtechnique_name": "Spearphishing Link",
                "state": false
              },
              {
                "subtechniqueId": "T1566.003",
                "subtechnique_name": "Spearphishing via Service",
                "state": false
              },
              {
                "subtechniqueId": "T1566.004",
                "subtechnique_name": "Spearphishing Voice",
                "state": false
              }
            ]
          },
          {
            "techniqueId": "T1091",
            "technique_name": "Replication Through Removable Media",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 0
          },
          {
            "techniqueId": "T1195",
            "technique_name": "Supply Chain Compromise",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 3,
            "sub_techniques": [
              {
                "subtechniqueId": "T1195.003",
                "subtechnique_name": "Compromise Hardware Supply Chain",
                "state": false
              },
              {
                "subtechniqueId": "T1195.001",
                "subtechnique_name": "Compromise Software Dependencies and Development Tools",
                "state": false
              },
              {
                "subtechniqueId": "T1195.001",
                "subtechnique_name": "Compromise Software Supply Chain",
                "state": false
              }
            ]
          },
          {
            "techniqueId": "T1199",
            "technique_name": "Trusted Relationship",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 0
          },
          {
            "techniqueId": "T1078",
            "technique_name": "Valid Accounts",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 4,
            "sub_techniques": [
              {
                "subtechniqueId": "T1078.001",
                "subtechnique_name": "Default Accounts",
                "state": false
              },
              {
                "subtechniqueId": "T1078.002",
                "subtechnique_name": "Domain Accounts",
                "state": false
              },
              {
                "subtechniqueId": "T1078.003",
                "subtechnique_name": "Local Accounts",
                "state": false
              },
              {
                "subtechniqueId": "T1078.004",
                "subtechnique_name": "Cloud Accounts",
                "state": false
              }
            ]
          },
          {
            "techniqueId": "T1456",
            "technique_name": "Wi-Fi Networks",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 0
          }
        ],
        "totalSubtechniques": 11,
        "state": false,
        "progress": 0
      },
      {
        "tactic": "Execution",
        "sub_tactics": [
          {
            "techniqueId": "T1651",
            "technique_name": "Cloud Administration Command",
            "state": true,
            "progress": 0,
            "totalSubtechniques": 0
          },
          {
            "techniqueId": "T1059",
            "technique_name": "Command and Scripting Interpreter",
            "state": true,
            "progress": 0,
            "totalSubtechniques": 13,
            "sub_techniques": [
              {
                "subtechniqueId": "T1059.002",
                "subtechnique_name": "AppleScript",
                "state": false
              },
              {
                "subtechniqueId": "T1059.010",
                "subtechnique_name": "AutoHotKey & AutoIT",
                "state": false
              },
              {
                "subtechniqueId": "T1059.009",
                "subtechnique_name": "Cloud API",
                "state": false
              },
              {
                "subtechniqueId": "T1059.013",
                "subtechnique_name": "Container CLI/API",
                "state": true
              },
              {
                "subtechniqueId": "T1059.012",
                "subtechnique_name": "Hypervisor CLI",
                "state": true
              },
              {
                "subtechniqueId": "T1059.007",
                "subtechnique_name": "JavaScript",
                "state": true
              },
              {
                "subtechniqueId": "T1059.011",
                "subtechnique_name": "Lua",
                "state": true
              },
              {
                "subtechniqueId": "T1059.008",
                "subtechnique_name": "Network Device CLI",
                "state": true
              },
              {
                "subtechniqueId": "T1059.001",
                "subtechnique_name": "PowerShell",
                "state": true
              },
              {
                "subtechniqueId": "T1059.006",
                "subtechnique_name": "Python",
                "state": true
              },
              {
                "subtechniqueId": "T1059.004",
                "subtechnique_name": "Unix Shell",
                "state": true
              },
              {
                "subtechniqueId": "T1059.005",
                "subtechnique_name": "Visual Basic",
                "state": true
              },
              {
                "subtechniqueId": "T1059.003",
                "subtechnique_name": "Windows Command Shell",
                "state": true
              }
            ]
          },
          {
            "techniqueId": "T1609",
            "technique_name": "Container Administration Command",
            "state": true,
            "progress": 0,
            "totalSubtechniques": 0
          },
          {
            "techniqueId": "T1610",
            "technique_name": "Deploy Container",
            "state": true,
            "progress": 0,
            "totalSubtechniques": 0
          },
          {
            "techniqueId": "T1654",
            "technique_name": "ESXi Administration Command",
            "state": true,
            "progress": 0,
            "totalSubtechniques": 0
          },
          {
            "techniqueId": "T1203",
            "technique_name": "Exploitation for Client Execution",
            "state": true,
            "progress": 0,
            "totalSubtechniques": 0
          },
          {
            "techniqueId": "T1056.004",
            "technique_name": "Input Injection",
            "state": true,
            "progress": 0,
            "totalSubtechniques": 0
          },
          {
            "techniqueId": "T1559",
            "technique_name": "Inter-Process Communication",
            "state": true,
            "progress": 0,
            "totalSubtechniques": 3,
            "sub_techniques": [
              {
                "subtechniqueId": "T1559.001",
                "subtechnique_name": "Component Object Model",
                "state": false
              },
              {
                "subtechniqueId": "T1559.002",
                "subtechnique_name": "Dynamic Data Exchange",
                "state": false
              },
              {
                "subtechniqueId": "T1559.003",
                "subtechnique_name": "XPC Services",
                "state": false
              }
            ]
          },
          {
            "techniqueId": "T1106",
            "technique_name": "Native API",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 0
          },
          {
            "techniqueId": "T1679",
            "technique_name": "Poisoned Pipeline Execution",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 0
          },
          {
            "techniqueId": "T1053",
            "technique_name": "Scheduled Task/Job",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 5,
            "sub_techniques": [
              {
                "subtechniqueId": "T1053.001",
                "subtechnique_name": "At",
                "state": false
              },
              {
                "subtechniqueId": "T1053.007",
                "subtechnique_name": "Container Orchestration Job",
                "state": false
              },
              {
                "subtechniqueId": "T1053.003",
                "subtechnique_name": "Cron",
                "state": false
              },
              {
                "subtechniqueId": "T1053.005",
                "subtechnique_name": "Scheduled Task",
                "state": false
              },
              {
                "subtechniqueId": "T1053.006",
                "subtechnique_name": "Systemd Timers",
                "state": false
              }
            ]
          },
          {
            "techniqueId": "T1648",
            "technique_name": "Serverless Execution",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 0
          },
          {
            "techniqueId": "T1129",
            "technique_name": "Shared Modules",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 0
          },
          {
            "techniqueId": "T1072",
            "technique_name": "Software Deployment Tools",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 0
          },
          {
            "techniqueId": "T1569",
            "technique_name": "System Services",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 3,
            "sub_techniques": [
              {
                "subtechniqueId": "T1569.001",
                "subtechnique_name": "Launchctl",
                "state": false
              },
              {
                "subtechniqueId": "T1569.002",
                "subtechnique_name": "Service Execution",
                "state": false
              },
              {
                "subtechniqueId": "T1569.003",
                "subtechnique_name": "Systemctl",
                "state": false
              }
            ]
          },
          {
            "techniqueId": "T1204",
            "technique_name": "User Execution",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 5,
            "sub_techniques": [
              {
                "subtechniqueId": "T1204.004",
                "subtechnique_name": "Malicious Copy and Paste",
                "state": false
              },
              {
                "subtechniqueId": "T1204.002",
                "subtechnique_name": "Malicious File",
                "state": false
              },
              {
                "subtechniqueId": "T1204.003",
                "subtechnique_name": "Malicious Image",
                "state": false
              },
              {
                "subtechniqueId": "T1204.005",
                "subtechnique_name": "Malicious Library",
                "state": false
              },
              {
                "subtechniqueId": "T1204.001",
                "subtechnique_name": "Malicious Link",
                "state": false
              }
            ]
          },
          {
            "techniqueId": "T1047",
            "technique_name": "Windows Management Instrumentation",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 0
          }
        ],
        "totalSubtechniques": 17,
        "state": true,
        "progress": 47
      },
      {
        "tactic": "Persistence",
        "sub_tactics": [
          {
            "techniqueId": "T1098",
            "technique_name": "Account Manipulation",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 7,
            "sub_techniques": [
              {
                "subtechniqueId": "T1098.001",
                "subtechnique_name": "Additional Cloud Credentials",
                "state": false
              },
              {
                "subtechniqueId": "T1098.003",
                "subtechnique_name": "Additional Cloud Roles",
                "state": false
              },
              {
                "subtechniqueId": "T1098.006",
                "subtechnique_name": "Additional Container Cluster Roles",
                "state": false
              },
              {
                "subtechniqueId": "T1098.002",
                "subtechnique_name": "Additional Email Delegate Permissions",
                "state": false
              },
              {
                "subtechniqueId": "T1098.004",
                "subtechnique_name": "Additional Local or Domain Groups",
                "state": false
              },
              {
                "subtechniqueId": "T1098.005",
                "subtechnique_name": "Device Registration",
                "state": false
              },
              {
                "subtechniqueId": "T1098.004",
                "subtechnique_name": "SSH Authorized Keys",
                "state": false
              }
            ]
          },
          {
            "techniqueId": "T1197",
            "technique_name": "BITS Jobs",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 0
          },
          {
            "techniqueId": "T1547",
            "technique_name": "Boot or Logon Autostart Execution",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 14,
            "sub_techniques": [
              {
                "subtechniqueId": "T1547.014",
                "subtechnique_name": "Active Setup",
                "state": false
              },
              {
                "subtechniqueId": "T1547.002",
                "subtechnique_name": "Authentication Package",
                "state": false
              },
              {
                "subtechniqueId": "T1547.006",
                "subtechnique_name": "Kernel Modules and Extensions",
                "state": false
              },
              {
                "subtechniqueId": "T1547.015",
                "subtechnique_name": "Login Items",
                "state": false
              },
              {
                "subtechniqueId": "T1547.008",
                "subtechnique_name": "LSASS Driver",
                "state": false
              },
              {
                "subtechniqueId": "T1547.010",
                "subtechnique_name": "Port Monitors",
                "state": false
              },
              {
                "subtechniqueId": "T1547.012",
                "subtechnique_name": "Print Processors",
                "state": false
              },
              {
                "subtechniqueId": "T1547.007",
                "subtechnique_name": "Re-opened Applications",
                "state": false
              },
              {
                "subtechniqueId": "T1547.001",
                "subtechnique_name": "Registry Run Keys / Startup Folder",
                "state": false
              },
              {
                "subtechniqueId": "T1547.005",
                "subtechnique_name": "Security Support Provider",
                "state": false
              },
              {
                "subtechniqueId": "T1547.009",
                "subtechnique_name": "Shortcut Modification",
                "state": false
              },
              {
                "subtechniqueId": "T1547.003",
                "subtechnique_name": "Time Providers",
                "state": false
              },
              {
                "subtechniqueId": "T1547.004",
                "subtechnique_name": "Winlogon Helper DLL",
                "state": false
              },
              {
                "subtechniqueId": "T1547.013",
                "subtechnique_name": "XDG Autostart Entries",
                "state": false
              }
            ]
          },
          {
            "techniqueId": "T1037",
            "technique_name": "Boot or Logon Initialization Scripts",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 5,
            "sub_techniques": [
              {
                "subtechniqueId": "T1037.002",
                "subtechnique_name": "Login Hook",
                "state": false
              },
              {
                "subtechniqueId": "T1037.001",
                "subtechnique_name": "Logon Script (Windows)",
                "state": false
              },
              {
                "subtechniqueId": "T1037.003",
                "subtechnique_name": "Network Logon Script",
                "state": false
              },
              {
                "subtechniqueId": "T1037.004",
                "subtechnique_name": "RC Scripts",
                "state": false
              },
              {
                "subtechniqueId": "T1037.005",
                "subtechnique_name": "Startup Items",
                "state": false
              }
            ]
          },
          {
            "techniqueId": "T1671",
            "technique_name": "Cloud Application Integration",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 0
          },
          {
            "techniqueId": "T1554",
            "technique_name": "Compromise Host Software Binary",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 0
          },
          {
            "techniqueId": "T1136",
            "technique_name": "Create Account",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 3,
            "sub_techniques": [
              {
                "subtechniqueId": "T1136.003",
                "subtechnique_name": "Cloud Account",
                "state": false
              },
              {
                "subtechniqueId": "T1136.002",
                "subtechnique_name": "Domain Account",
                "state": false
              },
              {
                "subtechniqueId": "T1136.001",
                "subtechnique_name": "Local Account",
                "state": false
              }
            ]
          },
          {
            "techniqueId": "T1543",
            "technique_name": "Create or Modify System Process",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 5,
            "sub_techniques": [
              {
                "subtechniqueId": "T1543.005",
                "subtechnique_name": "Container Service",
                "state": false
              },
              {
                "subtechniqueId": "T1543.001",
                "subtechnique_name": "Launch Agent",
                "state": false
              },
              {
                "subtechniqueId": "T1543.004",
                "subtechnique_name": "Launch Daemon",
                "state": false
              },
              {
                "subtechniqueId": "T1543.002",
                "subtechnique_name": "Systemd Service",
                "state": false
              },
              {
                "subtechniqueId": "T1543.003",
                "subtechnique_name": "Windows Service",
                "state": false
              }
            ]
          },
          {
            "techniqueId": "T1546",
            "technique_name": "Event Triggered Execution",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 18,
            "sub_techniques": [
              {
                "subtechniqueId": "T1546.008",
                "subtechnique_name": "Accessibility Features",
                "state": false
              },
              {
                "subtechniqueId": "T1546.009",
                "subtechnique_name": "AppCert DLLs",
                "state": false
              },
              {
                "subtechniqueId": "T1546.010",
                "subtechnique_name": "AppInit DLLs",
                "state": false
              },
              {
                "subtechniqueId": "T1546.011",
                "subtechnique_name": "Application Shimming",
                "state": false
              },
              {
                "subtechniqueId": "T1546.001",
                "subtechnique_name": "Change Default File Association",
                "state": false
              },
              {
                "subtechniqueId": "T1546.015",
                "subtechnique_name": "Component Object Model Hijacking",
                "state": false
              },
              {
                "subtechniqueId": "T1546.014",
                "subtechnique_name": "Emond",
                "state": false
              },
              {
                "subtechniqueId": "T1546.012",
                "subtechnique_name": "Image File Execution Options Injection",
                "state": false
              },
              {
                "subtechniqueId": "T1546.016",
                "subtechnique_name": "Installer Packages",
                "state": false
              },
              {
                "subtechniqueId": "T1546.006",
                "subtechnique_name": "LC_LOAD_DYLIB Addition",
                "state": false
              },
              {
                "subtechniqueId": "T1546.007",
                "subtechnique_name": "Netsh Helper DLL",
                "state": false
              },
              {
                "subtechniqueId": "T1546.013",
                "subtechnique_name": "PowerShell Profile",
                "state": false
              },
              {
                "subtechniqueId": "T1546.018",
                "subtechnique_name": "Python Startup Hooks",
                "state": false
              },
              {
                "subtechniqueId": "T1546.002",
                "subtechnique_name": "Screensaver",
                "state": false
              },
              {
                "subtechniqueId": "T1546.005",
                "subtechnique_name": "Trap",
                "state": false
              },
              {
                "subtechniqueId": "T1546.017",
                "subtechnique_name": "Udev Rules",
                "state": false
              },
              {
                "subtechniqueId": "T1546.004",
                "subtechnique_name": "Unix Shell Configuration Modification",
                "state": false
              },
              {
                "subtechniqueId": "T1546.003",
                "subtechnique_name": "Windows Management Instrumentation Event Subscription",
                "state": false
              }
            ]
          },
          {
            "techniqueId": "T1680",
            "technique_name": "Exclusive Control",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 0
          },
          {
            "techniqueId": "T1133",
            "technique_name": "External Remote Services",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 0
          },
          {
            "techniqueId": "T1574",
            "technique_name": "Hijack Execution Flow",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 12,
            "sub_techniques": [
              {
                "subtechniqueId": "T1574.014",
                "subtechnique_name": "AppDomainManager",
                "state": false
              },
              {
                "subtechniqueId": "T1574.012",
                "subtechnique_name": "COR_PROFILER",
                "state": false
              },
              {
                "subtechniqueId": "T1574.001",
                "subtechnique_name": "DLL",
                "state": false
              },
              {
                "subtechniqueId": "T1574.004",
                "subtechnique_name": "Dylib Hijacking",
                "state": false
              },
              {
                "subtechniqueId": "T1574.006",
                "subtechnique_name": "Dynamic Linker Hijacking",
                "state": false
              },
              {
                "subtechniqueId": "T1574.005",
                "subtechnique_name": "Executable Installer File Permissions Weakness",
                "state": false
              },
              {
                "subtechniqueId": "T1574.013",
                "subtechnique_name": "KernelCallbackTable",
                "state": false
              },
              {
                "subtechniqueId": "T1574.007",
                "subtechnique_name": "Path Interception by PATH Environment Variable",
                "state": false
              },
              {
                "subtechniqueId": "T1574.008",
                "subtechnique_name": "Path Interception by Search Order Hijacking",
                "state": false
              },
              {
                "subtechniqueId": "T1574.009",
                "subtechnique_name": "Path Interception by Unquoted Path",
                "state": false
              },
              {
                "subtechniqueId": "T1574.010",
                "subtechnique_name": "Services File Permissions Weakness",
                "state": false
              },
              {
                "subtechniqueId": "T1574.011",
                "subtechnique_name": "Services Registry Permissions Weakness",
                "state": false
              }
            ]
          },
          {
            "techniqueId": "T1525",
            "technique_name": "Implant Internal Image",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 0
          },
          {
            "techniqueId": "T1556",
            "technique_name": "Modify Authentication Process",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 9,
            "sub_techniques": [
              {
                "subtechniqueId": "T1556.009",
                "subtechnique_name": "Conditional Access Policies",
                "state": false
              },
              {
                "subtechniqueId": "T1556.001",
                "subtechnique_name": "Domain Controller Authentication",
                "state": false
              },
              {
                "subtechniqueId": "T1556.007",
                "subtechnique_name": "Hybrid Identity",
                "state": false
              },
              {
                "subtechniqueId": "T1556.006",
                "subtechnique_name": "Multi-Factor Authentication",
                "state": false
              },
              {
                "subtechniqueId": "T1556.004",
                "subtechnique_name": "Network Device Authentication",
                "state": false
              },
              {
                "subtechniqueId": "T1556.008",
                "subtechnique_name": "Network Provider DLL",
                "state": false
              },
              {
                "subtechniqueId": "T1556.002",
                "subtechnique_name": "Password Filter DLL",
                "state": false
              },
              {
                "subtechniqueId": "T1556.003",
                "subtechnique_name": "Pluggable Authentication Modules",
                "state": false
              },
              {
                "subtechniqueId": "T1556.005",
                "subtechnique_name": "Reversible Encryption",
                "state": false
              }
            ]
          },
          {
            "techniqueId": "T1112",
            "technique_name": "Modify Registry",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 0
          },
          {
            "techniqueId": "T1137",
            "technique_name": "Office Application Startup",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 6,
            "sub_techniques": [
              {
                "subtechniqueId": "T1137.006",
                "subtechnique_name": "Add-ins",
                "state": false
              },
              {
                "subtechniqueId": "T1137.001",
                "subtechnique_name": "Office Template Macros",
                "state": false
              },
              {
                "subtechniqueId": "T1137.002",
                "subtechnique_name": "Office Test",
                "state": false
              },
              {
                "subtechniqueId": "T1137.003",
                "subtechnique_name": "Outlook Forms",
                "state": false
              },
              {
                "subtechniqueId": "T1137.004",
                "subtechnique_name": "Outlook Home Page",
                "state": false
              },
              {
                "subtechniqueId": "T1137.005",
                "subtechnique_name": "Outlook Rules",
                "state": false
              }
            ]
          },
          {
            "techniqueId": "T1653",
            "technique_name": "Power Settings",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 0
          },
          {
            "techniqueId": "T1542",
            "technique_name": "Pre-OS Boot",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 5,
            "sub_techniques": [
              {
                "subtechniqueId": "T1542.003",
                "subtechnique_name": "Bootkit",
                "state": false
              },
              {
                "subtechniqueId": "T1542.002",
                "subtechnique_name": "Component Firmware",
                "state": false
              },
              {
                "subtechniqueId": "T1542.004",
                "subtechnique_name": "ROMMONkit",
                "state": false
              },
              {
                "subtechniqueId": "T1542.001",
                "subtechnique_name": "System Firmware",
                "state": false
              },
              {
                "subtechniqueId": "T1542.005",
                "subtechnique_name": "TFTP Boot",
                "state": false
              }
            ]
          },
          {
            "techniqueId": "T1053",
            "technique_name": "Scheduled Task/Job",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 5,
            "sub_techniques": [
              {
                "subtechniqueId": "T1053.001",
                "subtechnique_name": "At",
                "state": false
              },
              {
                "subtechniqueId": "T1053.007",
                "subtechnique_name": "Container Orchestration Job",
                "state": false
              },
              {
                "subtechniqueId": "T1053.003",
                "subtechnique_name": "Cron",
                "state": false
              },
              {
                "subtechniqueId": "T1053.005",
                "subtechnique_name": "Scheduled Task",
                "state": false
              },
              {
                "subtechniqueId": "T1053.006",
                "subtechnique_name": "Systemd Timers",
                "state": false
              }
            ]
          },
          {
            "techniqueId": "T1505",
            "technique_name": "Server Software Component",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 6,
            "sub_techniques": [
              {
                "subtechniqueId": "T1505.004",
                "subtechnique_name": "IIS Components",
                "state": false
              },
              {
                "subtechniqueId": "T1505.001",
                "subtechnique_name": "SQL Stored Procedures",
                "state": false
              },
              {
                "subtechniqueId": "T1505.005",
                "subtechnique_name": "Terminal Services DLL",
                "state": false
              },
              {
                "subtechniqueId": "T1505.002",
                "subtechnique_name": "Transport Agent",
                "state": false
              },
              {
                "subtechniqueId": "T1505.006",
                "subtechnique_name": "vSphere Installation Bundles",
                "state": false
              },
              {
                "subtechniqueId": "T1505.003",
                "subtechnique_name": "Web Shell",
                "state": false
              }
            ]
          },
          {
            "techniqueId": "T1658",
            "technique_name": "Software Extensions",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 2,
            "sub_techniques": [
              {
                "subtechniqueId": "T1658.001",
                "subtechnique_name": "Browser Extensions",
                "state": false
              },
              {
                "subtechniqueId": "T1658.002",
                "subtechnique_name": "IDE Extensions",
                "state": false
              }
            ]
          },
          {
            "techniqueId": "T1205",
            "technique_name": "Traffic Signaling",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 2,
            "sub_techniques": [
              {
                "subtechniqueId": "T1205.001",
                "subtechnique_name": "Port Knocking",
                "state": false
              },
              {
                "subtechniqueId": "T1205.002",
                "subtechnique_name": "Socket Filters",
                "state": false
              }
            ]
          },
          {
            "techniqueId": "T1078",
            "technique_name": "Valid Accounts",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 4,
            "sub_techniques": [
              {
                "subtechniqueId": "T1078.004",
                "subtechnique_name": "Cloud Accounts",
                "state": false
              },
              {
                "subtechniqueId": "T1078.001",
                "subtechnique_name": "Default Accounts",
                "state": false
              },
              {
                "subtechniqueId": "T1078.002",
                "subtechnique_name": "Domain Accounts",
                "state": false
              },
              {
                "subtechniqueId": "T1078.003",
                "subtechnique_name": "Local Accounts",
                "state": false
              }
            ]
          }
        ],
        "totalSubtechniques": 23,
        "state": false,
        "progress": 0
      },
      {
        "tactic": "Privilege Escalation",
        "sub_tactics": [
          {
            "techniqueId": "T1548",
            "technique_name": "Abuse Elevation Control Mechanism",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 6,
            "sub_techniques": [
              {
                "subtechniqueId": "T1548.002",
                "subtechnique_name": "Bypass User Account Control",
                "state": false
              },
              {
                "subtechniqueId": "T1548.004",
                "subtechnique_name": "Elevated Execution with Prompt",
                "state": false
              },
              {
                "subtechniqueId": "T1548.001",
                "subtechnique_name": "Setuid and Setgid",
                "state": false
              },
              {
                "subtechniqueId": "T1548.003",
                "subtechnique_name": "Sudo and Sudo Caching",
                "state": false
              },
              {
                "subtechniqueId": "T1548.006",
                "subtechnique_name": "TCC Manipulation",
                "state": false
              },
              {
                "subtechniqueId": "T1548.005",
                "subtechnique_name": "Temporary Elevated Cloud Access",
                "state": false
              }
            ]
          },
          {
            "techniqueId": "T1134",
            "technique_name": "Access Token Manipulation",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 5,
            "sub_techniques": [
              {
                "subtechniqueId": "T1134.002",
                "subtechnique_name": "Create Process with Token",
                "state": false
              },
              {
                "subtechniqueId": "T1134.001",
                "subtechnique_name": "Make and Impersonate Token",
                "state": false
              },
              {
                "subtechniqueId": "T1134.004",
                "subtechnique_name": "Parent PID Spoofing",
                "state": false
              },
              {
                "subtechniqueId": "T1134.005",
                "subtechnique_name": "SID-History Injection",
                "state": false
              },
              {
                "subtechniqueId": "T1134.003",
                "subtechnique_name": "Token Impersonation/Theft",
                "state": false
              }
            ]
          },
          {
            "techniqueId": "T1098",
            "technique_name": "Account Manipulation",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 7,
            "sub_techniques": [
              {
                "subtechniqueId": "T1098.001",
                "subtechnique_name": "Additional Cloud Credentials",
                "state": false
              },
              {
                "subtechniqueId": "T1098.003",
                "subtechnique_name": "Additional Cloud Roles",
                "state": false
              },
              {
                "subtechniqueId": "T1098.006",
                "subtechnique_name": "Additional Container Cluster Roles",
                "state": false
              },
              {
                "subtechniqueId": "T1098.002",
                "subtechnique_name": "Additional Email Delegate Permissions",
                "state": false
              },
              {
                "subtechniqueId": "T1098.004",
                "subtechnique_name": "Additional Local or Domain Groups",
                "state": false
              },
              {
                "subtechniqueId": "T1098.005",
                "subtechnique_name": "Device Registration",
                "state": false
              },
              {
                "subtechniqueId": "T1098.004",
                "subtechnique_name": "SSH Authorized Keys",
                "state": false
              }
            ]
          },
          {
            "techniqueId": "T1547",
            "technique_name": "Boot or Logon Autostart Execution",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 14,
            "sub_techniques": [
              {
                "subtechniqueId": "T1547.014",
                "subtechnique_name": "Active Setup",
                "state": false
              },
              {
                "subtechniqueId": "T1547.002",
                "subtechnique_name": "Authentication Package",
                "state": false
              },
              {
                "subtechniqueId": "T1547.006",
                "subtechnique_name": "Kernel Modules and Extensions",
                "state": false
              },
              {
                "subtechniqueId": "T1547.015",
                "subtechnique_name": "Login Items",
                "state": false
              },
              {
                "subtechniqueId": "T1547.008",
                "subtechnique_name": "LSASS Driver",
                "state": false
              },
              {
                "subtechniqueId": "T1547.010",
                "subtechnique_name": "Port Monitors",
                "state": false
              },
              {
                "subtechniqueId": "T1547.012",
                "subtechnique_name": "Print Processors",
                "state": false
              },
              {
                "subtechniqueId": "T1547.007",
                "subtechnique_name": "Re-opened Applications",
                "state": false
              },
              {
                "subtechniqueId": "T1547.001",
                "subtechnique_name": "Registry Run Keys / Startup Folder",
                "state": false
              },
              {
                "subtechniqueId": "T1547.005",
                "subtechnique_name": "Security Support Provider",
                "state": false
              },
              {
                "subtechniqueId": "T1547.009",
                "subtechnique_name": "Shortcut Modification",
                "state": false
              },
              {
                "subtechniqueId": "T1547.003",
                "subtechnique_name": "Time Providers",
                "state": false
              },
              {
                "subtechniqueId": "T1547.004",
                "subtechnique_name": "Winlogon Helper DLL",
                "state": false
              },
              {
                "subtechniqueId": "T1547.013",
                "subtechnique_name": "XDG Autostart Entries",
                "state": false
              }
            ]
          },
          {
            "techniqueId": "T1037",
            "technique_name": "Boot or Logon Initialization Scripts",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 5,
            "sub_techniques": [
              {
                "subtechniqueId": "T1037.002",
                "subtechnique_name": "Login Hook",
                "state": false
              },
              {
                "subtechniqueId": "T1037.001",
                "subtechnique_name": "Logon Script (Windows)",
                "state": false
              },
              {
                "subtechniqueId": "T1037.003",
                "subtechnique_name": "Network Logon Script",
                "state": false
              },
              {
                "subtechniqueId": "T1037.004",
                "subtechnique_name": "RC Scripts",
                "state": false
              },
              {
                "subtechniqueId": "T1037.005",
                "subtechnique_name": "Startup Items",
                "state": false
              }
            ]
          },
          {
            "techniqueId": "T1543",
            "technique_name": "Create or Modify System Process",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 5,
            "sub_techniques": [
              {
                "subtechniqueId": "T1543.005",
                "subtechnique_name": "Container Service",
                "state": false
              },
              {
                "subtechniqueId": "T1543.001",
                "subtechnique_name": "Launch Agent",
                "state": false
              },
              {
                "subtechniqueId": "T1543.004",
                "subtechnique_name": "Launch Daemon",
                "state": false
              },
              {
                "subtechniqueId": "T1543.002",
                "subtechnique_name": "Systemd Service",
                "state": false
              },
              {
                "subtechniqueId": "T1543.003",
                "subtechnique_name": "Windows Service",
                "state": false
              }
            ]
          },
          {
            "techniqueId": "T1484",
            "technique_name": "Domain or Tenant Policy Modification",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 2,
            "sub_techniques": [
              {
                "subtechniqueId": "T1484.001",
                "subtechnique_name": "Group Policy Modification",
                "state": false
              },
              {
                "subtechniqueId": "T1484.002",
                "subtechnique_name": "Trust Modification",
                "state": false
              }
            ]
          },
          {
            "techniqueId": "T1611",
            "technique_name": "Escape to Host",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 0
          },
          {
            "techniqueId": "T1546",
            "technique_name": "Event Triggered Execution",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 18,
            "sub_techniques": [
              {
                "subtechniqueId": "T1546.008",
                "subtechnique_name": "Accessibility Features",
                "state": false
              },
              {
                "subtechniqueId": "T1546.009",
                "subtechnique_name": "AppCert DLLs",
                "state": false
              },
              {
                "subtechniqueId": "T1546.010",
                "subtechnique_name": "AppInit DLLs",
                "state": false
              },
              {
                "subtechniqueId": "T1546.011",
                "subtechnique_name": "Application Shimming",
                "state": false
              },
              {
                "subtechniqueId": "T1546.001",
                "subtechnique_name": "Change Default File Association",
                "state": false
              },
              {
                "subtechniqueId": "T1546.015",
                "subtechnique_name": "Component Object Model Hijacking",
                "state": false
              },
              {
                "subtechniqueId": "T1546.014",
                "subtechnique_name": "Emond",
                "state": false
              },
              {
                "subtechniqueId": "T1546.012",
                "subtechnique_name": "Image File Execution Options Injection",
                "state": false
              },
              {
                "subtechniqueId": "T1546.016",
                "subtechnique_name": "Installer Packages",
                "state": false
              },
              {
                "subtechniqueId": "T1546.006",
                "subtechnique_name": "LC_LOAD_DYLIB Addition",
                "state": false
              },
              {
                "subtechniqueId": "T1546.007",
                "subtechnique_name": "Netsh Helper DLL",
                "state": false
              },
              {
                "subtechniqueId": "T1546.013",
                "subtechnique_name": "PowerShell Profile",
                "state": false
              },
              {
                "subtechniqueId": "T1546.018",
                "subtechnique_name": "Python Startup Hooks",
                "state": false
              },
              {
                "subtechniqueId": "T1546.002",
                "subtechnique_name": "Screensaver",
                "state": false
              },
              {
                "subtechniqueId": "T1546.005",
                "subtechnique_name": "Trap",
                "state": false
              },
              {
                "subtechniqueId": "T1546.017",
                "subtechnique_name": "Udev Rules",
                "state": false
              },
              {
                "subtechniqueId": "T1546.004",
                "subtechnique_name": "Unix Shell Configuration Modification",
                "state": false
              },
              {
                "subtechniqueId": "T1546.003",
                "subtechnique_name": "Windows Management Instrumentation Event Subscription",
                "state": false
              }
            ]
          },
          {
            "techniqueId": "T1068",
            "technique_name": "Exploitation for Privilege Escalation",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 0
          },
          {
            "techniqueId": "T1574",
            "technique_name": "Hijack Execution Flow",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 12,
            "sub_techniques": [
              {
                "subtechniqueId": "T1574.014",
                "subtechnique_name": "AppDomainManager",
                "state": false
              },
              {
                "subtechniqueId": "T1574.012",
                "subtechnique_name": "COR_PROFILER",
                "state": false
              },
              {
                "subtechniqueId": "T1574.001",
                "subtechnique_name": "DLL",
                "state": false
              },
              {
                "subtechniqueId": "T1574.004",
                "subtechnique_name": "Dylib Hijacking",
                "state": false
              },
              {
                "subtechniqueId": "T1574.006",
                "subtechnique_name": "Dynamic Linker Hijacking",
                "state": false
              },
              {
                "subtechniqueId": "T1574.005",
                "subtechnique_name": "Executable Installer File Permissions Weakness",
                "state": false
              },
              {
                "subtechniqueId": "T1574.013",
                "subtechnique_name": "KernelCallbackTable",
                "state": false
              },
              {
                "subtechniqueId": "T1574.007",
                "subtechnique_name": "Path Interception by PATH Environment Variable",
                "state": false
              },
              {
                "subtechniqueId": "T1574.008",
                "subtechnique_name": "Path Interception by Search Order Hijacking",
                "state": false
              },
              {
                "subtechniqueId": "T1574.009",
                "subtechnique_name": "Path Interception by Unquoted Path",
                "state": false
              },
              {
                "subtechniqueId": "T1574.010",
                "subtechnique_name": "Services File Permissions Weakness",
                "state": false
              },
              {
                "subtechniqueId": "T1574.011",
                "subtechnique_name": "Services Registry Permissions Weakness",
                "state": false
              }
            ]
          },
          {
            "techniqueId": "T1055",
            "technique_name": "Process Injection",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 12,
            "sub_techniques": [
              {
                "subtechniqueId": "T1055.004",
                "subtechnique_name": "Asynchronous Procedure Call",
                "state": false
              },
              {
                "subtechniqueId": "T1055.001",
                "subtechnique_name": "Dynamic-link Library Injection",
                "state": false
              },
              {
                "subtechniqueId": "T1055.011",
                "subtechnique_name": "Extra Window Memory Injection",
                "state": false
              },
              {
                "subtechniqueId": "T1055.014",
                "subtechnique_name": "ListPlanting",
                "state": false
              },
              {
                "subtechniqueId": "T1055.002",
                "subtechnique_name": "Portable Executable Injection",
                "state": false
              },
              {
                "subtechniqueId": "T1055.009",
                "subtechnique_name": "Proc Memory",
                "state": false
              },
              {
                "subtechniqueId": "T1055.013",
                "subtechnique_name": "Process Doppelgänging",
                "state": false
              },
              {
                "subtechniqueId": "T1055.012",
                "subtechnique_name": "Process Hollowing",
                "state": false
              },
              {
                "subtechniqueId": "T1055.008",
                "subtechnique_name": "Ptrace System Calls",
                "state": false
              },
              {
                "subtechniqueId": "T1055.003",
                "subtechnique_name": "Thread Execution Hijacking",
                "state": false
              },
              {
                "subtechniqueId": "T1055.005",
                "subtechnique_name": "Thread Local Storage",
                "state": false
              },
              {
                "subtechniqueId": "T1055.015",
                "subtechnique_name": "VDSO Hijacking",
                "state": false
              }
            ]
          },
          {
            "techniqueId": "T1053",
            "technique_name": "Scheduled Task/Job",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 5,
            "sub_techniques": [
              {
                "subtechniqueId": "T1053.001",
                "subtechnique_name": "At",
                "state": false
              },
              {
                "subtechniqueId": "T1053.007",
                "subtechnique_name": "Container Orchestration Job",
                "state": false
              },
              {
                "subtechniqueId": "T1053.003",
                "subtechnique_name": "Cron",
                "state": false
              },
              {
                "subtechniqueId": "T1053.005",
                "subtechnique_name": "Scheduled Task",
                "state": false
              },
              {
                "subtechniqueId": "T1053.006",
                "subtechnique_name": "Systemd Timers",
                "state": false
              }
            ]
          },
          {
            "techniqueId": "T1078",
            "technique_name": "Valid Accounts",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 4,
            "sub_techniques": [
              {
                "subtechniqueId": "T1078.004",
                "subtechnique_name": "Cloud Accounts",
                "state": false
              },
              {
                "subtechniqueId": "T1078.001",
                "subtechnique_name": "Default Accounts",
                "state": false
              },
              {
                "subtechniqueId": "T1078.002",
                "subtechnique_name": "Domain Accounts",
                "state": false
              },
              {
                "subtechniqueId": "T1078.003",
                "subtechnique_name": "Local Accounts",
                "state": false
              }
            ]
          }
        ],
        "totalSubtechniques": 14,
        "state": false,
        "progress": 0
      },
      {
        "tactic": "Defense Evasion",
        "sub_tactics": [
          {
            "techniqueId": "T1548",
            "technique_name": "Abuse Elevation Control Mechanism",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 6,
            "sub_techniques": [
              {
                "subtechniqueId": "T1548.002",
                "subtechnique_name": "Bypass User Account Control",
                "state": false
              },
              {
                "subtechniqueId": "T1548.004",
                "subtechnique_name": "Elevated Execution with Prompt",
                "state": false
              },
              {
                "subtechniqueId": "T1548.001",
                "subtechnique_name": "Setuid and Setgid",
                "state": false
              },
              {
                "subtechniqueId": "T1548.003",
                "subtechnique_name": "Sudo and Sudo Caching",
                "state": false
              },
              {
                "subtechniqueId": "T1548.006",
                "subtechnique_name": "TCC Manipulation",
                "state": false
              },
              {
                "subtechniqueId": "T1548.005",
                "subtechnique_name": "Temporary Elevated Cloud Access",
                "state": false
              }
            ]
          },
          {
            "techniqueId": "T1134",
            "technique_name": "Access Token Manipulation",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 5,
            "sub_techniques": [
              {
                "subtechniqueId": "T1134.002",
                "subtechnique_name": "Create Process with Token",
                "state": false
              },
              {
                "subtechniqueId": "T1134.001",
                "subtechnique_name": "Make and Impersonate Token",
                "state": false
              },
              {
                "subtechniqueId": "T1134.004",
                "subtechnique_name": "Parent PID Spoofing",
                "state": false
              },
              {
                "subtechniqueId": "T1134.005",
                "subtechnique_name": "SID-History Injection",
                "state": false
              },
              {
                "subtechniqueId": "T1134.003",
                "subtechnique_name": "Token Impersonation/Theft",
                "state": false
              }
            ]
          },
          {
            "techniqueId": "T1197",
            "technique_name": "BITS Jobs",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 0
          },
          {
            "techniqueId": "T1612",
            "technique_name": "Build Image on Host",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 0
          },
          {
            "techniqueId": "T1622",
            "technique_name": "Debugger Evasion",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 0
          },
          {
            "techniqueId": "T1657",
            "technique_name": "Delay Execution",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 0
          },
          {
            "techniqueId": "T1140",
            "technique_name": "Deobfuscate/Decode Files or Information",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 0
          },
          {
            "techniqueId": "T1610",
            "technique_name": "Deploy Container",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 0
          },
          {
            "techniqueId": "T1006",
            "technique_name": "Direct Volume Access",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 0
          },
          {
            "techniqueId": "T1484",
            "technique_name": "Domain or Tenant Policy Modification",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 2,
            "sub_techniques": [
              {
                "subtechniqueId": "T1484.001",
                "subtechnique_name": "Group Policy Modification",
                "state": false
              },
              {
                "subtechniqueId": "T1484.002",
                "subtechnique_name": "Trust Modification",
                "state": false
              }
            ]
          },
          {
            "techniqueId": "T1656",
            "technique_name": "Email Spoofing",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 0
          },
          {
            "techniqueId": "T1480",
            "technique_name": "Execution Guardrails",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 2,
            "sub_techniques": [
              {
                "subtechniqueId": "T1480.001",
                "subtechnique_name": "Environmental Keying",
                "state": false
              },
              {
                "subtechniqueId": "T1480.002",
                "subtechnique_name": "Mutual Exclusion",
                "state": false
              }
            ]
          },
          {
            "techniqueId": "T1211",
            "technique_name": "Exploitation for Defense Evasion",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 0
          },
          {
            "techniqueId": "T1222",
            "technique_name": "File and Directory Permissions Modification",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 2,
            "sub_techniques": [
              {
                "subtechniqueId": "T1222.002",
                "subtechnique_name": "Linux and Mac File and Directory Permissions Modification",
                "state": false
              },
              {
                "subtechniqueId": "T1222.001",
                "subtechnique_name": "Windows File and Directory Permissions Modification",
                "state": false
              }
            ]
          },
          {
            "techniqueId": "T1564",
            "technique_name": "Hide Artifacts",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 14,
            "sub_techniques": [
              {
                "subtechniqueId": "T1564.009",
                "subtechnique_name": "Extended Attributes",
                "state": false
              },
              {
                "subtechniqueId": "T1564.013",
                "subtechnique_name": "File/Path Exclusions",
                "state": false
              },
              {
                "subtechniqueId": "T1564.005",
                "subtechnique_name": "Hidden File System",
                "state": false
              },
              {
                "subtechniqueId": "T1564.001",
                "subtechnique_name": "Hidden Files and Directories",
                "state": false
              },
              {
                "subtechniqueId": "T1564.002",
                "subtechnique_name": "Hidden Users",
                "state": false
              },
              {
                "subtechniqueId": "T1564.003",
                "subtechnique_name": "Hidden Window",
                "state": false
              },
              {
                "subtechniqueId": "T1564.011",
                "subtechnique_name": "Ignore Process Interrupts",
                "state": false
              },
              {
                "subtechniqueId": "T1564.004",
                "subtechnique_name": "NTFS File Attributes",
                "state": false
              },
              {
                "subtechniqueId": "T1564.010",
                "subtechnique_name": "Process Argument Spoofing",
                "state": false
              },
              {
                "subtechniqueId": "T1564.006",
                "subtechnique_name": "Resource Forking",
                "state": false
              },
              {
                "subtechniqueId": "T1564.007",
                "subtechnique_name": "Run Virtual Instance",
                "state": false
              },
              {
                "subtechniqueId": "T1564.008",
                "subtechnique_name": "VBA Stomping",
                "state": false
              }
            ]
          },
          {
            "techniqueId": "T1574",
            "technique_name": "Hijack Execution Flow",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 12,
            "sub_techniques": [
              {
                "subtechniqueId": "T1574.014",
                "subtechnique_name": "AppDomainManager",
                "state": false
              },
              {
                "subtechniqueId": "T1574.012",
                "subtechnique_name": "COR_PROFILER",
                "state": false
              },
              {
                "subtechniqueId": "T1574.001",
                "subtechnique_name": "DLL",
                "state": false
              },
              {
                "subtechniqueId": "T1574.004",
                "subtechnique_name": "Dylib Hijacking",
                "state": false
              },
              {
                "subtechniqueId": "T1574.006",
                "subtechnique_name": "Dynamic Linker Hijacking",
                "state": false
              },
              {
                "subtechniqueId": "T1574.005",
                "subtechnique_name": "Executable Installer File Permissions Weakness",
                "state": false
              },
              {
                "subtechniqueId": "T1574.013",
                "subtechnique_name": "KernelCallbackTable",
                "state": false
              },
              {
                "subtechniqueId": "T1574.007",
                "subtechnique_name": "Path Interception by PATH Environment Variable",
                "state": false
              },
              {
                "subtechniqueId": "T1574.008",
                "subtechnique_name": "Path Interception by Search Order Hijacking",
                "state": false
              },
              {
                "subtechniqueId": "T1574.009",
                "subtechnique_name": "Path Interception by Unquoted Path",
                "state": false
              },
              {
                "subtechniqueId": "T1574.010",
                "subtechnique_name": "Services File Permissions Weakness",
                "state": false
              },
              {
                "subtechniqueId": "T1574.011",
                "subtechnique_name": "Services Registry Permissions Weakness",
                "state": false
              }
            ]
          },
          {
            "techniqueId": "T1562",
            "technique_name": "Impair Defenses",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 12,
            "sub_techniques": [
              {
                "subtechniqueId": "T1562.007",
                "subtechnique_name": "Disable or Modify Cloud Firewall",
                "state": false
              },
              {
                "subtechniqueId": "T1562.008",
                "subtechnique_name": "Disable or Modify Cloud Logs",
                "state": false
              },
              {
                "subtechniqueId": "T1562.012",
                "subtechnique_name": "Disable or Modify Linux Audit System",
                "state": false
              },
              {
                "subtechniqueId": "T1562.011",
                "subtechnique_name": "Disable or Modify Network Device Firewall",
                "state": false
              },
              {
                "subtechniqueId": "T1562.004",
                "subtechnique_name": "Disable or Modify System Firewall",
                "state": false
              },
              {
                "subtechniqueId": "T1562.001",
                "subtechnique_name": "Disable or Modify Tools",
                "state": false
              },
              {
                "subtechniqueId": "T1562.002",
                "subtechnique_name": "Disable Windows Event Logging",
                "state": false
              },
              {
                "subtechniqueId": "T1562.010",
                "subtechnique_name": "Downgrade Attack",
                "state": false
              },
              {
                "subtechniqueId": "T1562.003",
                "subtechnique_name": "Impair Command History Logging",
                "state": false
              },
              {
                "subtechniqueId": "T1562.006",
                "subtechnique_name": "Indicator Blocking",
                "state": false
              },
              {
                "subtechniqueId": "T1562.009",
                "subtechnique_name": "Safe Mode Boot",
                "state": false
              },
              {
                "subtechniqueId": "T1562.005",
                "subtechnique_name": "Spoof Security Alerting",
                "state": false
              }
            ]
          },
          {
            "techniqueId": "T1656",
            "technique_name": "Impersonation",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 0
          },
          {
            "techniqueId": "T1070",
            "technique_name": "Indicator Removal",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 10,
            "sub_techniques": [
              {
                "subtechniqueId": "T1070.003",
                "subtechnique_name": "Clear Command History",
                "state": false
              },
              {
                "subtechniqueId": "T1070.002",
                "subtechnique_name": "Clear Linux or Mac System Logs",
                "state": false
              },
              {
                "subtechniqueId": "T1070.008",
                "subtechnique_name": "Clear Mailbox Data",
                "state": false
              },
              {
                "subtechniqueId": "T1070.007",
                "subtechnique_name": "Clear Network Connection History and Configurations",
                "state": false
              },
              {
                "subtechniqueId": "T1070.009",
                "subtechnique_name": "Clear Persistence",
                "state": false
              },
              {
                "subtechniqueId": "T1070.001",
                "subtechnique_name": "Clear Windows Event Logs",
                "state": false
              },
              {
                "subtechniqueId": "T1070.004",
                "subtechnique_name": "File Deletion",
                "state": false
              },
              {
                "subtechniqueId": "T1070.005",
                "subtechnique_name": "Network Share Connection Removal",
                "state": false
              },
              {
                "subtechniqueId": "T1070.010",
                "subtechnique_name": "Relocate Malware",
                "state": false
              },
              {
                "subtechniqueId": "T1070.006",
                "subtechnique_name": "Timestomp",
                "state": false
              }
            ]
          },
          {
            "techniqueId": "T1202",
            "technique_name": "Indirect Command Execution",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 0
          },
          {
            "techniqueId": "T1036",
            "technique_name": "Masquerading",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 12,
            "sub_techniques": [
              {
                "subtechniqueId": "T1036.009",
                "subtechnique_name": "Break Process Trees",
                "state": false
              },
              {
                "subtechniqueId": "T1036.012",
                "subtechnique_name": "Browser Fingerprint",
                "state": false
              },
              {
                "subtechniqueId": "T1036.007",
                "subtechnique_name": "Double File Extension",
                "state": false
              },
              {
                "subtechniqueId": "T1036.001",
                "subtechnique_name": "Invalid Code Signature",
                "state": false
              },
              {
                "subtechniqueId": "T1036.011",
                "subtechnique_name": "Masquerade Account Name",
                "state": false
              },
              {
                "subtechniqueId": "T1036.008",
                "subtechnique_name": "Masquerade File Type",
                "state": false
              },
              {
                "subtechniqueId": "T1036.004",
                "subtechnique_name": "Masquerade Task or Service",
                "state": false
              },
              {
                "subtechniqueId": "T1036.005",
                "subtechnique_name": "Match Legitimate Resource Name or Location",
                "state": false
              },
              {
                "subtechniqueId": "T1036.010",
                "subtechnique_name": "Overwrite Process Arguments",
                "state": false
              },
              {
                "subtechniqueId": "T1036.003",
                "subtechnique_name": "Rename Legitimate Utilities",
                "state": false
              },
              {
                "subtechniqueId": "T1036.002",
                "subtechnique_name": "Right-to-Left Override",
                "state": false
              },
              {
                "subtechniqueId": "T1036.006",
                "subtechnique_name": "Space after Filename",
                "state": false
              }
            ]
          },
          {
            "techniqueId": "T1556",
            "technique_name": "Modify Authentication Process",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 9,
            "sub_techniques": [
              {
                "subtechniqueId": "T1556.009",
                "subtechnique_name": "Conditional Access Policies",
                "state": false
              },
              {
                "subtechniqueId": "T1556.001",
                "subtechnique_name": "Domain Controller Authentication",
                "state": false
              },
              {
                "subtechniqueId": "T1556.007",
                "subtechnique_name": "Hybrid Identity",
                "state": false
              },
              {
                "subtechniqueId": "T1556.006",
                "subtechnique_name": "Multi-Factor Authentication",
                "state": false
              },
              {
                "subtechniqueId": "T1556.004",
                "subtechnique_name": "Network Device Authentication",
                "state": false
              },
              {
                "subtechniqueId": "T1556.008",
                "subtechnique_name": "Network Provider DLL",
                "state": false
              },
              {
                "subtechniqueId": "T1556.002",
                "subtechnique_name": "Password Filter DLL",
                "state": false
              },
              {
                "subtechniqueId": "T1556.003",
                "subtechnique_name": "Pluggable Authentication Modules",
                "state": false
              },
              {
                "subtechniqueId": "T1556.005",
                "subtechnique_name": "Reversible Encryption",
                "state": false
              }
            ]
          },
          {
            "techniqueId": "T1578",
            "technique_name": "Modify Cloud Compute Infrastructure",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 5,
            "sub_techniques": [
              {
                "subtechniqueId": "T1578.002",
                "subtechnique_name": "Create Cloud Instance",
                "state": false
              },
              {
                "subtechniqueId": "T1578.001",
                "subtechnique_name": "Create Snapshot",
                "state": false
              },
              {
                "subtechniqueId": "T1578.003",
                "subtechnique_name": "Delete Cloud Instance",
                "state": false
              },
              {
                "subtechniqueId": "T1578.005",
                "subtechnique_name": "Modify Cloud Compute Configurations",
                "state": false
              },
              {
                "subtechniqueId": "T1578.004",
                "subtechnique_name": "Revert Cloud Instance",
                "state": false
              }
            ]
          },
          {
            "techniqueId": "T1617",
            "technique_name": "Modify Cloud Resource Hierarchy",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 0
          },
          {
            "techniqueId": "T1112",
            "technique_name": "Modify Registry",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 0
          },
          {
            "techniqueId": "T1601",
            "technique_name": "Modify System Image",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 2,
            "sub_techniques": [
              {
                "subtechniqueId": "T1601.001",
                "subtechnique_name": "Downgrade System Image",
                "state": false
              },
              {
                "subtechniqueId": "T1601.002",
                "subtechnique_name": "Patch System Image",
                "state": false
              }
            ]
          },
          {
            "techniqueId": "T1599",
            "technique_name": "Network Boundary Bridging",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 1,
            "sub_techniques": [
              {
                "subtechniqueId": "T1599.001",
                "subtechnique_name": "Network Address Translation Traversal",
                "state": false
              }
            ]
          },
          {
            "techniqueId": "T1027",
            "technique_name": "Obfuscated Files or Information",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 17,
            "sub_techniques": [
              {
                "subtechniqueId": "T1027.001",
                "subtechnique_name": "Binary Padding",
                "state": false
              },
              {
                "subtechniqueId": "T1027.010",
                "subtechnique_name": "Command Obfuscation",
                "state": false
              },
              {
                "subtechniqueId": "T1027.004",
                "subtechnique_name": "Compile After Delivery",
                "state": false
              },
              {
                "subtechniqueId": "T1027.002",
                "subtechnique_name": "Compression",
                "state": false
              },
              {
                "subtechniqueId": "T1027.007",
                "subtechnique_name": "Dynamic API Resolution",
                "state": false
              },
              {
                "subtechniqueId": "T1027.009",
                "subtechnique_name": "Embedded Payloads",
                "state": false
              },
              {
                "subtechniqueId": "T1027.013",
                "subtechnique_name": "Encrypted/Encoded File",
                "state": false
              },
              {
                "subtechniqueId": "T1027.011",
                "subtechnique_name": "Fileless Storage",
                "state": false
              },
              {
                "subtechniqueId": "T1027.006",
                "subtechnique_name": "HTML Smuggling",
                "state": false
              },
              {
                "subtechniqueId": "T1027.005",
                "subtechnique_name": "Indicator Removal from Tools",
                "state": false
              },
              {
                "subtechniqueId": "T1027.008",
                "subtechnique_name": "Junk Code Insertion",
                "state": false
              },
              {
                "subtechniqueId": "T1027.012",
                "subtechnique_name": "LNK Icon Smuggling",
                "state": false
              },
              {
                "subtechniqueId": "T1027.014",
                "subtechnique_name": "Polymorphic Code",
                "state": false
              },
              {
                "subtechniqueId": "T1027.002",
                "subtechnique_name": "Software Packing",
                "state": false
              },
              {
                "subtechniqueId": "T1027.003",
                "subtechnique_name": "Steganography",
                "state": false
              },
              {
                "subtechniqueId": "T1027.015",
                "subtechnique_name": "Stripped Payloads",
                "state": false
              },
              {
                "subtechniqueId": "T1027.016",
                "subtechnique_name": "SVG Smuggling",
                "state": false
              }
            ]
          },
          {
            "techniqueId": "T1647",
            "technique_name": "Plist File Modification",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 0
          },
          {
            "techniqueId": "T1542",
            "technique_name": "Pre-OS Boot",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 5,
            "sub_techniques": [
              {
                "subtechniqueId": "T1542.003",
                "subtechnique_name": "Bootkit",
                "state": false
              },
              {
                "subtechniqueId": "T1542.002",
                "subtechnique_name": "Component Firmware",
                "state": false
              },
              {
                "subtechniqueId": "T1542.004",
                "subtechnique_name": "ROMMONkit",
                "state": false
              },
              {
                "subtechniqueId": "T1542.001",
                "subtechnique_name": "System Firmware",
                "state": false
              },
              {
                "subtechniqueId": "T1542.005",
                "subtechnique_name": "TFTP Boot",
                "state": false
              }
            ]
          },
          {
            "techniqueId": "T1055",
            "technique_name": "Process Injection",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 12,
            "sub_techniques": [
              {
                "subtechniqueId": "T1055.004",
                "subtechnique_name": "Asynchronous Procedure Call",
                "state": false
              },
              {
                "subtechniqueId": "T1055.001",
                "subtechnique_name": "Dynamic-link Library Injection",
                "state": false
              },
              {
                "subtechniqueId": "T1055.011",
                "subtechnique_name": "Extra Window Memory Injection",
                "state": false
              },
              {
                "subtechniqueId": "T1055.014",
                "subtechnique_name": "ListPlanting",
                "state": false
              },
              {
                "subtechniqueId": "T1055.002",
                "subtechnique_name": "Portable Executable Injection",
                "state": false
              },
              {
                "subtechniqueId": "T1055.009",
                "subtechnique_name": "Proc Memory",
                "state": false
              },
              {
                "subtechniqueId": "T1055.013",
                "subtechnique_name": "Process Doppelgänging",
                "state": false
              },
              {
                "subtechniqueId": "T1055.012",
                "subtechnique_name": "Process Hollowing",
                "state": false
              },
              {
                "subtechniqueId": "T1055.008",
                "subtechnique_name": "Ptrace System Calls",
                "state": false
              },
              {
                "subtechniqueId": "T1055.003",
                "subtechnique_name": "Thread Execution Hijacking",
                "state": false
              },
              {
                "subtechniqueId": "T1055.005",
                "subtechnique_name": "Thread Local Storage",
                "state": false
              },
              {
                "subtechniqueId": "T1055.015",
                "subtechnique_name": "VDSO Hijacking",
                "state": false
              }
            ]
          },
          {
            "techniqueId": "T1620",
            "technique_name": "Reflective Code Loading",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 0
          },
          {
            "techniqueId": "T1207",
            "technique_name": "Rogue Domain Controller",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 0
          },
          {
            "techniqueId": "T1014",
            "technique_name": "Rootkit",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 0
          },
          {
            "techniqueId": "T1562",
            "technique_name": "Selective Exclusion",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 0
          },
          {
            "techniqueId": "T1553",
            "technique_name": "Subvert Trust Controls",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 6,
            "sub_techniques": [
              {
                "subtechniqueId": "T1553.002",
                "subtechnique_name": "Code Signing",
                "state": false
              },
              {
                "subtechniqueId": "T1553.006",
                "subtechnique_name": "Code Signing Policy Modification",
                "state": false
              },
              {
                "subtechniqueId": "T1553.001",
                "subtechnique_name": "Gatekeeper Bypass",
                "state": false
              },
              {
                "subtechniqueId": "T1553.004",
                "subtechnique_name": "Install Root Certificate",
                "state": false
              },
              {
                "subtechniqueId": "T1553.005",
                "subtechnique_name": "Mark-of-the-Web Bypass",
                "state": false
              },
              {
                "subtechniqueId": "T1553.003",
                "subtechnique_name": "SIP and Trust Provider Hijacking",
                "state": false
              }
            ]
          },
          {
            "techniqueId": "T1218",
            "technique_name": "System Binary Proxy Execution",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 16,
            "sub_techniques": [
              {
                "subtechniqueId": "T1218.003",
                "subtechnique_name": "CMSTP",
                "state": false
              },
              {
                "subtechniqueId": "T1218.001",
                "subtechnique_name": "Compiled HTML File",
                "state": false
              },
              {
                "subtechniqueId": "T1218.002",
                "subtechnique_name": "Control Panel",
                "state": false
              },
              {
                "subtechniqueId": "T1218.015",
                "subtechnique_name": "Electron Applications",
                "state": false
              },
              {
                "subtechniqueId": "T1218.004",
                "subtechnique_name": "InstallUtil",
                "state": false
              },
              {
                "subtechniqueId": "T1218.013",
                "subtechnique_name": "Lavinject",
                "state": false
              },
              {
                "subtechniqueId": "T1218.014",
                "subtechnique_name": "MMC",
                "state": false
              },
              {
                "subtechniqueId": "T1218.005",
                "subtechnique_name": "Mshta",
                "state": false
              },
              {
                "subtechniqueId": "T1218.007",
                "subtechnique_name": "Msiexec",
                "state": false
              },
              {
                "subtechniqueId": "T1218.008",
                "subtechnique_name": "Odbcconf",
                "state": false
              },
              {
                "subtechniqueId": "T1218.009",
                "subtechnique_name": "Regsvcs/Regasm",
                "state": false
              },
              {
                "subtechniqueId": "T1218.010",
                "subtechnique_name": "Regsvr32",
                "state": false
              },
              {
                "subtechniqueId": "T1218.011",
                "subtechnique_name": "Rundll32",
                "state": false
              },
              {
                "subtechniqueId": "T1218.012",
                "subtechnique_name": "Verclsid",
                "state": false
              },
              {
                "subtechniqueId": "T1218.001",
                "subtechnique_name": "PubPrn",
                "state": false
              },
              {
                "subtechniqueId": "T1218.016",
                "subtechnique_name": "SyncAppvPublishingServer",
                "state": false
              }
            ]
          },
          {
            "techniqueId": "T1216",
            "technique_name": "System Script Proxy Execution",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 0
          },
          {
            "techniqueId": "T1221",
            "technique_name": "Template Injection",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 0
          },
          {
            "techniqueId": "T1205",
            "technique_name": "Traffic Signaling",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 2,
            "sub_techniques": [
              {
                "subtechniqueId": "T1205.001",
                "subtechnique_name": "Port Knocking",
                "state": false
              },
              {
                "subtechniqueId": "T1205.002",
                "subtechnique_name": "Socket Filters",
                "state": false
              }
            ]
          },
          {
            "techniqueId": "T1127",
            "technique_name": "Trusted Developer Utilities Proxy Execution",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 5,
            "sub_techniques": [
              {
                "subtechniqueId": "T1127.002",
                "subtechnique_name": "ClickOnce",
                "state": false
              },
              {
                "subtechniqueId": "T1127.003",
                "subtechnique_name": "JamPlus",
                "state": false
              },
              {
                "subtechniqueId": "T1127.001",
                "subtechnique_name": "MSBuild",
                "state": false
              }
            ]
          },
          {
            "techniqueId": "T1535",
            "technique_name": "Unused/Unsupported Cloud Regions",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 0
          },
          {
            "techniqueId": "T1550",
            "technique_name": "Use Alternate Authentication Material",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 4,
            "sub_techniques": [
              {
                "subtechniqueId": "T1550.001",
                "subtechnique_name": "Application Access Token",
                "state": false
              },
              {
                "subtechniqueId": "T1550.002",
                "subtechnique_name": "Pass the Hash",
                "state": false
              },
              {
                "subtechniqueId": "T1550.003",
                "subtechnique_name": "Pass the Ticket",
                "state": false
              },
              {
                "subtechniqueId": "T1550.004",
                "subtechnique_name": "Web Session Cookie",
                "state": false
              }
            ]
          },
          {
            "techniqueId": "T1078",
            "technique_name": "Valid Accounts",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 4,
            "sub_techniques": [
              {
                "subtechniqueId": "T1078.004",
                "subtechnique_name": "Cloud Accounts",
                "state": false
              },
              {
                "subtechniqueId": "T1078.001",
                "subtechnique_name": "Default Accounts",
                "state": false
              },
              {
                "subtechniqueId": "T1078.002",
                "subtechnique_name": "Domain Accounts",
                "state": false
              },
              {
                "subtechniqueId": "T1078.003",
                "subtechnique_name": "Local Accounts",
                "state": false
              }
            ]
          },
          {
            "techniqueId": "T1497",
            "technique_name": "Virtualization/Sandbox Evasion",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 5,
            "sub_techniques": [
              {
                "subtechniqueId": "T1497.001",
                "subtechnique_name": "System Checks",
                "state": false
              },
              {
                "subtechniqueId": "T1497.003",
                "subtechnique_name": "Time Based Checks",
                "state": false
              },
              {
                "subtechniqueId": "T1497.002",
                "subtechnique_name": "User Activity Based Checks",
                "state": false
              }
            ]
          },
          {
            "techniqueId": "T1600",
            "technique_name": "Weaken Encryption",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 2,
            "sub_techniques": [
              {
                "subtechniqueId": "T1600.001",
                "subtechnique_name": "Disable Crypto Hardware",
                "state": false
              },
              {
                "subtechniqueId": "T1600.002",
                "subtechnique_name": "Reduce Key Space",
                "state": false
              }
            ]
          },
          {
            "techniqueId": "T1220",
            "technique_name": "XSL Script Processing",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 0
          }
        ],
        "totalSubtechniques": 47,
        "state": false,
        "progress": 0
      },
      {
        "tactic": "Credential Access",
        "sub_tactics": [
          {
            "techniqueId": "T1557",
            "technique_name": "Adversary-in-the-Middle",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 4,
            "sub_techniques": [
              {
                "subtechniqueId": "T1557.001",
                "subtechnique_name": "LLMNR/NBT-NS Poisoning and SMB Relay",
                "state": false
              },
              {
                "subtechniqueId": "T1557.002",
                "subtechnique_name": "ARP Cache Poisoning",
                "state": false
              },
              {
                "subtechniqueId": "T1557.003",
                "subtechnique_name": "DHCP Spoofing",
                "state": false
              },
              {
                "subtechniqueId": "T1557.004",
                "subtechnique_name": "Relay Intercept",
                "state": false
              }
            ]
          },
          {
            "techniqueId": "T1110",
            "technique_name": "Brute Force",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 4,
            "sub_techniques": [
              {
                "subtechniqueId": "T1110.001",
                "subtechnique_name": "Password Guessing",
                "state": false
              },
              {
                "subtechniqueId": "T1110.002",
                "subtechnique_name": "Password Cracking",
                "state": false
              },
              {
                "subtechniqueId": "T1110.003",
                "subtechnique_name": "Password Spraying",
                "state": false
              },
              {
                "subtechniqueId": "T1110.004",
                "subtechnique_name": "Credential Stuffing",
                "state": false
              }
            ]
          },
          {
            "techniqueId": "T1555",
            "technique_name": "Credentials from Password Stores",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 6,
            "sub_techniques": [
              {
                "subtechniqueId": "T1555.001",
                "subtechnique_name": "Keychain",
                "state": false
              },
              {
                "subtechniqueId": "T1555.002",
                "subtechnique_name": "Securityd Memory",
                "state": false
              },
              {
                "subtechniqueId": "T1555.003",
                "subtechnique_name": "Credentials from Web Browsers",
                "state": false
              },
              {
                "subtechniqueId": "T1555.004",
                "subtechnique_name": "Windows Credential Manager",
                "state": false
              },
              {
                "subtechniqueId": "T1555.005",
                "subtechnique_name": "Password Managers",
                "state": false
              },
              {
                "subtechniqueId": "T1555.006",
                "subtechnique_name": "Cloud Secrets Management Stores",
                "state": false
              }
            ]
          },
          {
            "techniqueId": "T1212",
            "technique_name": "Exploitation for Credential Access",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 0,
            "sub_techniques": []
          },
          {
            "techniqueId": "T1187",
            "technique_name": "Forced Authentication",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 0,
            "sub_techniques": []
          },
          {
            "techniqueId": "T1606",
            "technique_name": "Forge Web Credentials",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 2,
            "sub_techniques": [
              {
                "subtechniqueId": "T1606.001",
                "subtechnique_name": "Web Cookies",
                "state": false
              },
              {
                "subtechniqueId": "T1606.002",
                "subtechnique_name": "SAML Tokens",
                "state": false
              }
            ]
          },
          {
            "techniqueId": "T1056",
            "technique_name": "Input Capture",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 4,
            "sub_techniques": [
              {
                "subtechniqueId": "T1056.001",
                "subtechnique_name": "Keylogging",
                "state": false
              },
              {
                "subtechniqueId": "T1056.002",
                "subtechnique_name": "GUI Input Capture",
                "state": false
              },
              {
                "subtechniqueId": "T1056.003",
                "subtechnique_name": "Web Portal Capture",
                "state": false
              },
              {
                "subtechniqueId": "T1056.004",
                "subtechnique_name": "Credential API Hooking",
                "state": false
              }
            ]
          },
          {
            "techniqueId": "T1556",
            "technique_name": "Modify Authentication Process",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 9,
            "sub_techniques": [
              {
                "subtechniqueId": "T1556.001",
                "subtechnique_name": "Domain Controller Authentication",
                "state": false
              },
              {
                "subtechniqueId": "T1556.002",
                "subtechnique_name": "Password Filter DLL",
                "state": false
              },
              {
                "subtechniqueId": "T1556.003",
                "subtechnique_name": "Pluggable Authentication Modules",
                "state": false
              },
              {
                "subtechniqueId": "T1556.004",
                "subtechnique_name": "Network Device Authentication",
                "state": false
              },
              {
                "subtechniqueId": "T1556.005",
                "subtechnique_name": "Reversible Encryption",
                "state": false
              },
              {
                "subtechniqueId": "T1556.006",
                "subtechnique_name": "Multi-Factor Authentication",
                "state": false
              },
              {
                "subtechniqueId": "T1556.007",
                "subtechnique_name": "Hybrid Identity",
                "state": false
              },
              {
                "subtechniqueId": "T1556.008",
                "subtechnique_name": "Network Provider DLL",
                "state": false
              },
              {
                "subtechniqueId": "T1556.009",
                "subtechnique_name": "Conditional Access Policies",
                "state": false
              }
            ]
          },
          {
            "techniqueId": "T1111",
            "technique_name": "Multi-Factor Authentication Interception",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 0,
            "sub_techniques": []
          },
          {
            "techniqueId": "T1621",
            "technique_name": "Multi-Factor Authentication Request Generation",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 0,
            "sub_techniques": []
          },
          {
            "techniqueId": "T1040",
            "technique_name": "Network Sniffing",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 0,
            "sub_techniques": []
          },
          {
            "techniqueId": "T1003",
            "technique_name": "OS Credential Dumping",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 8,
            "sub_techniques": [
              {
                "subtechniqueId": "T1003.001",
                "subtechnique_name": "LSASS Memory",
                "state": false
              },
              {
                "subtechniqueId": "T1003.002",
                "subtechnique_name": "Security Account Manager",
                "state": false
              },
              {
                "subtechniqueId": "T1003.003",
                "subtechnique_name": "NTDS",
                "state": false
              },
              {
                "subtechniqueId": "T1003.004",
                "subtechnique_name": "LSA Secrets",
                "state": false
              },
              {
                "subtechniqueId": "T1003.005",
                "subtechnique_name": "Cached Domain Credentials",
                "state": false
              },
              {
                "subtechniqueId": "T1003.006",
                "subtechnique_name": "DCSync",
                "state": false
              },
              {
                "subtechniqueId": "T1003.007",
                "subtechnique_name": "Proc Filesystem",
                "state": false
              },
              {
                "subtechniqueId": "T1003.008",
                "subtechnique_name": "/etc/passwd and /etc/shadow",
                "state": false
              }
            ]
          },
          {
            "techniqueId": "T1528",
            "technique_name": "Steal Application Access Token",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 0,
            "sub_techniques": []
          },
          {
            "techniqueId": "T1649",
            "technique_name": "Steal or Forge Authentication Certificates",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 0,
            "sub_techniques": []
          },
          {
            "techniqueId": "T1558",
            "technique_name": "Steal or Forge Kerberos Tickets",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 5,
            "sub_techniques": [
              {
                "subtechniqueId": "T1558.001",
                "subtechnique_name": "Golden Ticket",
                "state": false
              },
              {
                "subtechniqueId": "T1558.002",
                "subtechnique_name": "Silver Ticket",
                "state": false
              },
              {
                "subtechniqueId": "T1558.003",
                "subtechnique_name": "Kerberoasting",
                "state": false
              },
              {
                "subtechniqueId": "T1558.004",
                "subtechnique_name": "AS-REP Roasting",
                "state": false
              },
              {
                "subtechniqueId": "T1558.005",
                "subtechnique_name": "Targeted Kerberoasting",
                "state": false
              }
            ]
          },
          {
            "techniqueId": "T1539",
            "technique_name": "Steal Web Session Cookie",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 0,
            "sub_techniques": []
          },
          {
            "techniqueId": "T1552",
            "technique_name": "Unsecured Credentials",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 8,
            "sub_techniques": [
              {
                "subtechniqueId": "T1552.001",
                "subtechnique_name": "Credentials In Files",
                "state": false
              },
              {
                "subtechniqueId": "T1552.002",
                "subtechnique_name": "Credentials in Registry",
                "state": false
              },
              {
                "subtechniqueId": "T1552.003",
                "subtechnique_name": "Bash History",
                "state": false
              },
              {
                "subtechniqueId": "T1552.004",
                "subtechnique_name": "Private Keys",
                "state": false
              },
              {
                "subtechniqueId": "T1552.005",
                "subtechnique_name": "Cloud Instance Metadata API",
                "state": false
              },
              {
                "subtechniqueId": "T1552.006",
                "subtechnique_name": "Group Policy Preferences",
                "state": false
              },
              {
                "subtechniqueId": "T1552.007",
                "subtechnique_name": "Container API",
                "state": false
              },
              {
                "subtechniqueId": "T1552.008",
                "subtechnique_name": "Chat Messages",
                "state": false
              }
            ]
          }
        ],
        "progress": 0,
        "state": false,
        "totalSubtechniques": 17
      },
      {
        "tactic": "Discovery",
        "sub_tactics": [
          {
            "techniqueId": "T1087",
            "technique_name": "Account Discovery",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 4,
            "sub_techniques": [
              {
                "subtechniqueId": "T1087.001",
                "subtechnique_name": "Local Account",
                "state": false
              },
              {
                "subtechniqueId": "T1087.002",
                "subtechnique_name": "Domain Account",
                "state": false
              },
              {
                "subtechniqueId": "T1087.003",
                "subtechnique_name": "Email Account",
                "state": false
              },
              {
                "subtechniqueId": "T1087.004",
                "subtechnique_name": "Cloud Account",
                "state": false
              }
            ]
          },
          {
            "techniqueId": "T1010",
            "technique_name": "Application Window Discovery",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 0,
            "sub_techniques": []
          },
          {
            "techniqueId": "T1217",
            "technique_name": "Browser Information Discovery",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 0,
            "sub_techniques": []
          },
          {
            "techniqueId": "T1580",
            "technique_name": "Cloud Infrastructure Discovery",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 0,
            "sub_techniques": []
          },
          {
            "techniqueId": "T1538",
            "technique_name": "Cloud Service Dashboard",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 0,
            "sub_techniques": []
          },
          {
            "techniqueId": "T1526",
            "technique_name": "Cloud Service Discovery",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 0,
            "sub_techniques": []
          },
          {
            "techniqueId": "T1619",
            "technique_name": "Cloud Storage Object Discovery",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 0,
            "sub_techniques": []
          },
          {
            "techniqueId": "T1613",
            "technique_name": "Container and Resource Discovery",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 0,
            "sub_techniques": []
          },
          {
            "techniqueId": "T1622",
            "technique_name": "Debugger Evasion",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 0,
            "sub_techniques": []
          },
          {
            "techniqueId": "T1652",
            "technique_name": "Device Driver Discovery",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 0,
            "sub_techniques": []
          },
          {
            "techniqueId": "T1482",
            "technique_name": "Domain Trust Discovery",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 0,
            "sub_techniques": []
          },
          {
            "techniqueId": "T1083",
            "technique_name": "File and Directory Discovery",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 0,
            "sub_techniques": []
          },
          {
            "techniqueId": "T1615",
            "technique_name": "Group Policy Discovery",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 0,
            "sub_techniques": []
          },
          {
            "techniqueId": "T1650",
            "technique_name": "Local Storage Discovery",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 0,
            "sub_techniques": []
          },
          {
            "techniqueId": "T1654",
            "technique_name": "Log Enumeration",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 0,
            "sub_techniques": []
          },
          {
            "techniqueId": "T1046",
            "technique_name": "Network Service Discovery",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 0,
            "sub_techniques": []
          },
          {
            "techniqueId": "T1135",
            "technique_name": "Network Share Discovery",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 0,
            "sub_techniques": []
          },
          {
            "techniqueId": "T1040",
            "technique_name": "Network Sniffing",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 0,
            "sub_techniques": []
          },
          {
            "techniqueId": "T1201",
            "technique_name": "Password Policy Discovery",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 0,
            "sub_techniques": []
          },
          {
            "techniqueId": "T1120",
            "technique_name": "Peripheral Device Discovery",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 0,
            "sub_techniques": []
          },
          {
            "techniqueId": "T1069",
            "technique_name": "Permission Groups Discovery",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 3,
            "sub_techniques": [
              {
                "subtechniqueId": "T1069.001",
                "subtechnique_name": "Local Groups",
                "state": false
              },
              {
                "subtechniqueId": "T1069.002",
                "subtechnique_name": "Domain Groups",
                "state": false
              },
              {
                "subtechniqueId": "T1069.003",
                "subtechnique_name": "Cloud Groups",
                "state": false
              }
            ]
          },
          {
            "techniqueId": "T1057",
            "technique_name": "Process Discovery",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 0,
            "sub_techniques": []
          },
          {
            "techniqueId": "T1012",
            "technique_name": "Query Registry",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 0,
            "sub_techniques": []
          },
          {
            "techniqueId": "T1018",
            "technique_name": "Remote System Discovery",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 0,
            "sub_techniques": []
          },
          {
            "techniqueId": "T1518",
            "technique_name": "Software Discovery",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 2,
            "sub_techniques": [
              {
                "subtechniqueId": "T1518.001",
                "subtechnique_name": "Security Software Discovery",
                "state": false
              },
              {
                "subtechniqueId": "T1518.002",
                "subtechnique_name": "Backup Software Discovery",
                "state": false
              }
            ]
          },
          {
            "techniqueId": "T1082",
            "technique_name": "System Information Discovery",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 0,
            "sub_techniques": []
          },
          {
            "techniqueId": "T1614",
            "technique_name": "System Location Discovery",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 3,
            "sub_techniques": [
              {
                "subtechniqueId": "T1614.001",
                "subtechnique_name": "System Language Discovery",
                "state": false
              },
              {
                "subtechniqueId": "T1614.002",
                "subtechnique_name": "Internet Connection Discovery",
                "state": false
              },
              {
                "subtechniqueId": "T1614.003",
                "subtechnique_name": "Wi-Fi Discovery",
                "state": false
              }
            ]
          },
          {
            "techniqueId": "T1016",
            "technique_name": "System Network Configuration Discovery",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 0,
            "sub_techniques": []
          },
          {
            "techniqueId": "T1049",
            "technique_name": "System Network Connections Discovery",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 0,
            "sub_techniques": []
          },
          {
            "techniqueId": "T1033",
            "technique_name": "System Owner/User Discovery",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 0,
            "sub_techniques": []
          },
          {
            "techniqueId": "T1007",
            "technique_name": "System Service Discovery",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 0,
            "sub_techniques": []
          },
          {
            "techniqueId": "T1124",
            "technique_name": "System Time Discovery",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 0,
            "sub_techniques": []
          },
          {
            "techniqueId": "T1497",
            "technique_name": "Virtual Machine Discovery",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 0,
            "sub_techniques": []
          },
          {
            "techniqueId": "T1633",
            "technique_name": "Virtualization/Sandbox Evasion",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 3,
            "sub_techniques": [
              {
                "subtechniqueId": "T1633.001",
                "subtechnique_name": "System Checks",
                "state": false
              },
              {
                "subtechniqueId": "T1633.002",
                "subtechnique_name": "Time Based Checks",
                "state": false
              },
              {
                "subtechniqueId": "T1633.003",
                "subtechnique_name": "User Activity Based Checks",
                "state": false
              }
            ]
          }
        ],
        "progress": 0,
        "state": false,
        "totalSubtechniques": 34
      },
      {
        "tactic": "Lateral Movement",
        "sub_tactics": [
          {
            "techniqueId": "T1210",
            "technique_name": "Exploitation of Remote Services",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 0,
            "sub_techniques": []
          },
          {
            "techniqueId": "T1534",
            "technique_name": "Internal Spearphishing",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 0,
            "sub_techniques": []
          },
          {
            "techniqueId": "T1570",
            "technique_name": "Lateral Tool Transfer",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 0,
            "sub_techniques": []
          },
          {
            "techniqueId": "T1563",
            "technique_name": "Remote Service Session Hijacking",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 2,
            "sub_techniques": [
              {
                "subtechniqueId": "T1563.001",
                "subtechnique_name": "SSH Hijacking",
                "state": false
              },
              {
                "subtechniqueId": "T1563.002",
                "subtechnique_name": "RDP Hijacking",
                "state": false
              }
            ]
          },
          {
            "techniqueId": "T1021",
            "technique_name": "Remote Services",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 8,
            "sub_techniques": [
              {
                "subtechniqueId": "T1021.001",
                "subtechnique_name": "Remote Desktop Protocol",
                "state": false
              },
              {
                "subtechniqueId": "T1021.002",
                "subtechnique_name": "SMB/Windows Admin Shares",
                "state": false
              },
              {
                "subtechniqueId": "T1021.003",
                "subtechnique_name": "Distributed Component Object Model",
                "state": false
              },
              {
                "subtechniqueId": "T1021.004",
                "subtechnique_name": "SSH",
                "state": false
              },
              {
                "subtechniqueId": "T1021.005",
                "subtechnique_name": "VNC",
                "state": false
              },
              {
                "subtechniqueId": "T1021.006",
                "subtechnique_name": "Windows Remote Management",
                "state": false
              },
              {
                "subtechniqueId": "T1021.007",
                "subtechnique_name": "Cloud Services",
                "state": false
              },
              {
                "subtechniqueId": "T1021.008",
                "subtechnique_name": "Direct Cloud VM Connections",
                "state": false
              }
            ]
          },
          {
            "techniqueId": "T1091",
            "technique_name": "Replication Through Removable Media",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 0,
            "sub_techniques": []
          },
          {
            "techniqueId": "T1072",
            "technique_name": "Software Deployment Tools",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 0,
            "sub_techniques": []
          },
          {
            "techniqueId": "T1080",
            "technique_name": "Taint Shared Content",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 0,
            "sub_techniques": []
          },
          {
            "techniqueId": "T1550",
            "technique_name": "Use Alternate Authentication Material",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 4,
            "sub_techniques": [
              {
                "subtechniqueId": "T1550.001",
                "subtechnique_name": "Application Access Token",
                "state": false
              },
              {
                "subtechniqueId": "T1550.002",
                "subtechnique_name": "Pass the Hash",
                "state": false
              },
              {
                "subtechniqueId": "T1550.003",
                "subtechnique_name": "Pass the Ticket",
                "state": false
              },
              {
                "subtechniqueId": "T1550.004",
                "subtechnique_name": "Web Session Cookie",
                "state": false
              }
            ]
          }
        ],
        "progress": 0,
        "state": false,
        "totalSubtechniques": 9
      },
      {
        "tactic": "Collection",
        "sub_tactics": [
          {
            "techniqueId": "T1557",
            "technique_name": "Adversary-in-the-Middle",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 4,
            "sub_techniques": [
              {
                "subtechniqueId": "T1557.001",
                "subtechnique_name": "LLMNR/NBT-NS Poisoning and SMB Relay",
                "state": false
              },
              {
                "subtechniqueId": "T1557.002",
                "subtechnique_name": "ARP Cache Poisoning",
                "state": false
              },
              {
                "subtechniqueId": "T1557.003",
                "subtechnique_name": "DHCP Spoofing",
                "state": false
              },
              {
                "subtechniqueId": "T1557.004",
                "subtechnique_name": "Evil Twin",
                "state": false
              }
            ]
          },
          {
            "techniqueId": "T1560",
            "technique_name": "Archive Collected Data",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 3,
            "sub_techniques": [
              {
                "subtechniqueId": "T1560.001",
                "subtechnique_name": "Archive via Utility",
                "state": false
              },
              {
                "subtechniqueId": "T1560.002",
                "subtechnique_name": "Archive via Library",
                "state": false
              },
              {
                "subtechniqueId": "T1560.003",
                "subtechnique_name": "Archive via Custom Method",
                "state": false
              }
            ]
          },
          {
            "techniqueId": "T1123",
            "technique_name": "Audio Capture",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 0,
            "sub_techniques": []
          },
          {
            "techniqueId": "T1119",
            "technique_name": "Automated Collection",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 0,
            "sub_techniques": []
          },
          {
            "techniqueId": "T1185",
            "technique_name": "Browser Session Hijacking",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 0,
            "sub_techniques": []
          },
          {
            "techniqueId": "T1115",
            "technique_name": "Clipboard Data",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 0,
            "sub_techniques": []
          },
          {
            "techniqueId": "T1530",
            "technique_name": "Data from Cloud Storage",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 0,
            "sub_techniques": []
          },
          {
            "techniqueId": "T1602",
            "technique_name": "Data from Configuration Repository",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 2,
            "sub_techniques": [
              {
                "subtechniqueId": "T1602.001",
                "subtechnique_name": "SNMP (MIB Dump)",
                "state": false
              },
              {
                "subtechniqueId": "T1602.002",
                "subtechnique_name": "Network Device Configuration Dump",
                "state": false
              }
            ]
          },
          {
            "techniqueId": "T1213",
            "technique_name": "Data from Information Repositories",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 6,
            "sub_techniques": [
              {
                "subtechniqueId": "T1213.001",
                "subtechnique_name": "Confluence",
                "state": false
              },
              {
                "subtechniqueId": "T1213.002",
                "subtechnique_name": "Sharepoint",
                "state": false
              },
              {
                "subtechniqueId": "T1213.003",
                "subtechnique_name": "Code Repositories",
                "state": false
              },
              {
                "subtechniqueId": "T1213.004",
                "subtechnique_name": "Customer Relationship Management Software",
                "state": false
              },
              {
                "subtechniqueId": "T1213.005",
                "subtechnique_name": "Databases",
                "state": false
              },
              {
                "subtechniqueId": "T1213.006",
                "subtechnique_name": "Messaging Applications",
                "state": false
              }
            ]
          },
          {
            "techniqueId": "T1005",
            "technique_name": "Data from Local System",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 0,
            "sub_techniques": []
          },
          {
            "techniqueId": "T1039",
            "technique_name": "Data from Network Shared Drive",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 0,
            "sub_techniques": []
          },
          {
            "techniqueId": "T1025",
            "technique_name": "Data from Removable Media",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 0,
            "sub_techniques": []
          },
          {
            "techniqueId": "T1074",
            "technique_name": "Data Staged",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 2,
            "sub_techniques": [
              {
                "subtechniqueId": "T1074.001",
                "subtechnique_name": "Local Data Staging",
                "state": false
              },
              {
                "subtechniqueId": "T1074.002",
                "subtechnique_name": "Remote Data Staging",
                "state": false
              }
            ]
          },
          {
            "techniqueId": "T1114",
            "technique_name": "Email Collection",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 3,
            "sub_techniques": [
              {
                "subtechniqueId": "T1114.001",
                "subtechnique_name": "Local Email Collection",
                "state": false
              },
              {
                "subtechniqueId": "T1114.002",
                "subtechnique_name": "Remote Email Collection",
                "state": false
              },
              {
                "subtechniqueId": "T1114.003",
                "subtechnique_name": "Email Forwarding Rule",
                "state": false
              }
            ]
          },
          {
            "techniqueId": "T1056",
            "technique_name": "Input Capture",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 4,
            "sub_techniques": [
              {
                "subtechniqueId": "T1056.001",
                "subtechnique_name": "Keylogging",
                "state": false
              },
              {
                "subtechniqueId": "T1056.002",
                "subtechnique_name": "GUI Input Capture",
                "state": false
              },
              {
                "subtechniqueId": "T1056.003",
                "subtechnique_name": "Web Portal Capture",
                "state": false
              },
              {
                "subtechniqueId": "T1056.004",
                "subtechnique_name": "Credential API Hooking",
                "state": false
              }
            ]
          },
          {
            "techniqueId": "T1113",
            "technique_name": "Screen Capture",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 0,
            "sub_techniques": []
          },
          {
            "techniqueId": "T1125",
            "technique_name": "Video Capture",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 0,
            "sub_techniques": []
          }
        ],
        "progress": 0,
        "state": false,
        "totalSubtechniques": 17
      },
      {
        "tactic": "Command and Control",
        "sub_tactics": [
          {
            "techniqueId": "T1071",
            "technique_name": "Application Layer Protocol",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 5,
            "sub_techniques": [
              {
                "subtechniqueId": "T1071.001",
                "subtechnique_name": "Web Protocols",
                "state": false
              },
              {
                "subtechniqueId": "T1071.002",
                "subtechnique_name": "File Transfer Protocols",
                "state": false
              },
              {
                "subtechniqueId": "T1071.003",
                "subtechnique_name": "Mail Protocols",
                "state": false
              },
              {
                "subtechniqueId": "T1071.004",
                "subtechnique_name": "DNS",
                "state": false
              },
              {
                "subtechniqueId": "T1071.005",
                "subtechnique_name": "Publish/Subscribe Protocols",
                "state": false
              }
            ]
          },
          {
            "techniqueId": "T1092",
            "technique_name": "Communication Through Removable Media",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 0,
            "sub_techniques": []
          },
          {
            "techniqueId": "T1659",
            "technique_name": "Content Injection",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 0,
            "sub_techniques": []
          },
          {
            "techniqueId": "T1132",
            "technique_name": "Data Encoding",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 2,
            "sub_techniques": [
              {
                "subtechniqueId": "T1132.001",
                "subtechnique_name": "Standard Encoding",
                "state": false
              },
              {
                "subtechniqueId": "T1132.002",
                "subtechnique_name": "Non-Standard Encoding",
                "state": false
              }
            ]
          },
          {
            "techniqueId": "T1001",
            "technique_name": "Data Obfuscation",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 3,
            "sub_techniques": [
              {
                "subtechniqueId": "T1001.001",
                "subtechnique_name": "Junk Data",
                "state": false
              },
              {
                "subtechniqueId": "T1001.002",
                "subtechnique_name": "Steganography",
                "state": false
              },
              {
                "subtechniqueId": "T1001.003",
                "subtechnique_name": "Protocol or Service Impersonation",
                "state": false
              }
            ]
          },
          {
            "techniqueId": "T1568",
            "technique_name": "Dynamic Resolution",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 3,
            "sub_techniques": [
              {
                "subtechniqueId": "T1568.001",
                "subtechnique_name": "Fast Flux DNS",
                "state": false
              },
              {
                "subtechniqueId": "T1568.002",
                "subtechnique_name": "Domain Generation Algorithms",
                "state": false
              },
              {
                "subtechniqueId": "T1568.003",
                "subtechnique_name": "DNS Calculation",
                "state": false
              }
            ]
          },
          {
            "techniqueId": "T1573",
            "technique_name": "Encrypted Channel",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 2,
            "sub_techniques": [
              {
                "subtechniqueId": "T1573.001",
                "subtechnique_name": "Symmetric Cryptography",
                "state": false
              },
              {
                "subtechniqueId": "T1573.002",
                "subtechnique_name": "Asymmetric Cryptography",
                "state": false
              }
            ]
          },
          {
            "techniqueId": "T1008",
            "technique_name": "Fallback Channels",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 0,
            "sub_techniques": []
          },
          {
            "techniqueId": "T1105",
            "technique_name": "Ingress Tool Transfer",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 0,
            "sub_techniques": []
          },
          {
            "techniqueId": "T1104",
            "technique_name": "Multi-Stage Channels",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 0,
            "sub_techniques": []
          },
          {
            "techniqueId": "T1095",
            "technique_name": "Non-Application Layer Protocol",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 0,
            "sub_techniques": []
          },
          {
            "techniqueId": "T1571",
            "technique_name": "Non-Standard Port",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 0,
            "sub_techniques": []
          },
          {
            "techniqueId": "T1572",
            "technique_name": "Protocol Tunneling",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 0,
            "sub_techniques": []
          },
          {
            "techniqueId": "T1090",
            "technique_name": "Proxy",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 4,
            "sub_techniques": [
              {
                "subtechniqueId": "T1090.001",
                "subtechnique_name": "Internal Proxy",
                "state": false
              },
              {
                "subtechniqueId": "T1090.002",
                "subtechnique_name": "External Proxy",
                "state": false
              },
              {
                "subtechniqueId": "T1090.003",
                "subtechnique_name": "Multi-hop Proxy",
                "state": false
              },
              {
                "subtechniqueId": "T1090.004",
                "subtechnique_name": "Domain Fronting",
                "state": false
              }
            ]
          },
          {
            "techniqueId": "T1219",
            "technique_name": "Remote Access Tools",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 3,
            "sub_techniques": [
              {
                "subtechniqueId": "T1219.001",
                "subtechnique_name": "Remote Desktop Software",
                "state": false
              },
              {
                "subtechniqueId": "T1219.002",
                "subtechnique_name": "Remote Access Hardware",
                "state": false
              },
              {
                "subtechniqueId": "T1219.003",
                "subtechnique_name": "IDE Tunneling",
                "state": false
              }
            ]
          },
          {
            "techniqueId": "T1205",
            "technique_name": "Traffic Signaling",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 2,
            "sub_techniques": [
              {
                "subtechniqueId": "T1205.001",
                "subtechnique_name": "Port Knocking",
                "state": false
              },
              {
                "subtechniqueId": "T1205.002",
                "subtechnique_name": "Socket Filters",
                "state": false
              }
            ]
          },
          {
            "techniqueId": "T1102",
            "technique_name": "Web Service",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 3,
            "sub_techniques": [
              {
                "subtechniqueId": "T1102.001",
                "subtechnique_name": "Dead Drop Resolver",
                "state": false
              },
              {
                "subtechniqueId": "T1102.002",
                "subtechnique_name": "Bidirectional Communication",
                "state": false
              },
              {
                "subtechniqueId": "T1102.003",
                "subtechnique_name": "One-Way Communication",
                "state": false
              }
            ]
          }
        ],
        "progress": 0,
        "state": false,
        "totalSubtechniques": 17
      },
      {
        "tactic": "Exfiltration",
        "sub_tactics": [
          {
            "techniqueId": "T1020",
            "technique_name": "Automated Exfiltration",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 1,
            "sub_techniques": [
              {
                "subtechniqueId": "T1020.001",
                "subtechnique_name": "Traffic Duplication",
                "state": false
              }
            ]
          },
          {
            "techniqueId": "T1030",
            "technique_name": "Data Transfer Size Limits",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 0,
            "sub_techniques": []
          },
          {
            "techniqueId": "T1048",
            "technique_name": "Exfiltration Over Alternative Protocol",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 3,
            "sub_techniques": [
              {
                "subtechniqueId": "T1048.001",
                "subtechnique_name": "Exfiltration Over Symmetric Encrypted Non-C2 Protocol",
                "state": false
              },
              {
                "subtechniqueId": "T1048.002",
                "subtechnique_name": "Exfiltration Over Asymmetric Encrypted Non-C2 Protocol",
                "state": false
              },
              {
                "subtechniqueId": "T1048.003",
                "subtechnique_name": "Exfiltration Over Unencrypted Non-C2 Protocol",
                "state": false
              }
            ]
          },
          {
            "techniqueId": "T1041",
            "technique_name": "Exfiltration Over C2 Channel",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 0,
            "sub_techniques": []
          },
          {
            "techniqueId": "T1011",
            "technique_name": "Exfiltration Over Other Network Medium",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 1,
            "sub_techniques": [
              {
                "subtechniqueId": "T1011.001",
                "subtechnique_name": "Exfiltration Over Bluetooth",
                "state": false
              }
            ]
          },
          {
            "techniqueId": "T1052",
            "technique_name": "Exfiltration Over Physical Medium",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 1,
            "sub_techniques": [
              {
                "subtechniqueId": "T1052.001",
                "subtechnique_name": "Exfiltration over USB",
                "state": false
              }
            ]
          },
          {
            "techniqueId": "T1567",
            "technique_name": "Exfiltration Over Web Service",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 4,
            "sub_techniques": [
              {
                "subtechniqueId": "T1567.001",
                "subtechnique_name": "Exfiltration to Cloud Storage",
                "state": false
              },
              {
                "subtechniqueId": "T1567.002",
                "subtechnique_name": "Exfiltration to Code Repository",
                "state": false
              },
              {
                "subtechniqueId": "T1567.003",
                "subtechnique_name": "Exfiltration to Text Storage Sites",
                "state": false
              },
              {
                "subtechniqueId": "T1567.004",
                "subtechnique_name": "Exfiltration Over Webhook",
                "state": false
              }
            ]
          },
          {
            "techniqueId": "T1029",
            "technique_name": "Scheduled Transfer",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 0,
            "sub_techniques": []
          },
          {
            "techniqueId": "T1537",
            "technique_name": "Transfer Data to Cloud Account",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 0,
            "sub_techniques": []
          }
        ],
        "progress": 0,
        "state": false,
        "totalSubtechniques": 9
      },
      {
        "tactic": "Impact",
        "sub_tactics": [
          {
            "techniqueId": "T1531",
            "technique_name": "Account Access Removal",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 0,
            "sub_techniques": []
          },
          {
            "techniqueId": "T1485",
            "technique_name": "Data Destruction",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 1,
            "sub_techniques": [
              {
                "subtechniqueId": "T1485.001",
                "subtechnique_name": "Lifecycle-Triggered Deletion",
                "state": false
              }
            ]
          },
          {
            "techniqueId": "T1486",
            "technique_name": "Data Encrypted for Impact",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 0,
            "sub_techniques": []
          },
          {
            "techniqueId": "T1565",
            "technique_name": "Data Manipulation",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 3,
            "sub_techniques": [
              {
                "subtechniqueId": "T1565.001",
                "subtechnique_name": "Stored Data Manipulation",
                "state": false
              },
              {
                "subtechniqueId": "T1565.002",
                "subtechnique_name": "Transmitted Data Manipulation",
                "state": false
              },
              {
                "subtechniqueId": "T1565.003",
                "subtechnique_name": "Runtime Data Manipulation",
                "state": false
              }
            ]
          },
          {
            "techniqueId": "T1491",
            "technique_name": "Defacement",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 2,
            "sub_techniques": [
              {
                "subtechniqueId": "T1491.001",
                "subtechnique_name": "Internal Defacement",
                "state": false
              },
              {
                "subtechniqueId": "T1491.002",
                "subtechnique_name": "External Defacement",
                "state": false
              }
            ]
          },
          {
            "techniqueId": "T1561",
            "technique_name": "Disk Wipe",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 2,
            "sub_techniques": [
              {
                "subtechniqueId": "T1561.001",
                "subtechnique_name": "Disk Content Wipe",
                "state": false
              },
              {
                "subtechniqueId": "T1561.002",
                "subtechnique_name": "Disk Structure Wipe",
                "state": false
              }
            ]
          },
          {
            "techniqueId": "T1654",
            "technique_name": "Email Bombing",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 0,
            "sub_techniques": []
          },
          {
            "techniqueId": "T1499",
            "technique_name": "Endpoint Denial of Service",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 4,
            "sub_techniques": [
              {
                "subtechniqueId": "T1499.001",
                "subtechnique_name": "OS Exhaustion Flood",
                "state": false
              },
              {
                "subtechniqueId": "T1499.002",
                "subtechnique_name": "Service Exhaustion Flood",
                "state": false
              },
              {
                "subtechniqueId": "T1499.003",
                "subtechnique_name": "Application Exhaustion Flood",
                "state": false
              },
              {
                "subtechniqueId": "T1499.004",
                "subtechnique_name": "Application or System Exploitation",
                "state": false
              }
            ]
          },
          {
            "techniqueId": "T1657",
            "technique_name": "Financial Theft",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 0,
            "sub_techniques": []
          },
          {
            "techniqueId": "T1495",
            "technique_name": "Firmware Corruption",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 0,
            "sub_techniques": []
          },
          {
            "techniqueId": "T1490",
            "technique_name": "Inhibit System Recovery",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 0,
            "sub_techniques": []
          },
          {
            "techniqueId": "T1498",
            "technique_name": "Network Denial of Service",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 3,
            "sub_techniques": [
              {
                "subtechniqueId": "T1498.001",
                "subtechnique_name": "Direct Network Flood",
                "state": false
              },
              {
                "subtechniqueId": "T1498.002",
                "subtechnique_name": "Reflection Amplification",
                "state": false
              },
              {
                "subtechniqueId": "T1498.003",
                "subtechnique_name": "Bandwidth Hijacking",
                "state": false
              }
            ]
          },
          {
            "techniqueId": "T1496",
            "technique_name": "Resource Hijacking",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 4,
            "sub_techniques": [
              {
                "subtechniqueId": "T1496.001",
                "subtechnique_name": "Compute Hijacking",
                "state": false
              },
              {
                "subtechniqueId": "T1496.002",
                "subtechnique_name": "Cloud Service Hijacking",
                "state": false
              },
              {
                "subtechniqueId": "T1496.003",
                "subtechnique_name": "SMS Pumping",
                "state": false
              },
              {
                "subtechniqueId": "T1496.004",
                "subtechnique_name": "Bandwidth Hijacking",
                "state": false
              }
            ]
          },
          {
            "techniqueId": "T1489",
            "technique_name": "Service Stop",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 0,
            "sub_techniques": []
          },
          {
            "techniqueId": "T1529",
            "technique_name": "System Shutdown/Reboot",
            "state": false,
            "progress": 0,
            "totalSubtechniques": 0,
            "sub_techniques": []
          }
        ],
        "progress": 0,
        "state": false,
        "totalSubtechniques": 15
      }
    ],
    "legendItems": [],
    "metadata": [],
    "showTacticRowBackground": false,
    "tacticRowBackground": "#dddddd",
  "selectTechniquesAcrossTactics": true
} as const;

export type AttackMatrix = typeof attackMatrixData;

export default attackMatrixData;