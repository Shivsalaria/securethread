export const atlasData = {
    "name": "Complete MITRE ATLAS Matrix for AI/ML Systems",
    "versions": {
        "atlas": "4.5.1",
        "navigator": "4.9.1",
        "layer": "4.5"
    },
    "domain": "atlas",
    "description": "Complete MITRE ATLAS matrix with all tactics and techniques for adversarial AI/ML systems - Official Reference",
    "filters": {
        "platforms": [
            "AI/ML",
            "LLM",
            "Cloud",
            "On-Premise",
            "Edge",
            "IoT"
        ]
    },
    "sorting": 0,
    "layout": {
        "layout": "side",
        "aggregateFunction": "average",
        "showID": true,
        "showName": true,
        "showAggregateScores": false,
        "countUnscored": false
    },
    "hideDisabled": false,
    "techniques": [
        {
            "tactic": "Reconnaissance",
            "sub_tactics": [
                {
                    "techniqueId": "AML.T0002",
                    "technique_name": "Active Scanning",
                    "state": false,
                    "progress": 0,
                    "totalSubtechniques": 0,
                    "sub_techniques": [],
                    "inScope": false,
                    "priority": "medium",
                    "status": "not_started"
                },
                {
                    "techniqueId": "AML.T0054",
                    "technique_name": "Gather RAS-Indexed Targets",
                    "state": false,
                    "progress": 0,
                    "totalSubtechniques": 0,
                    "sub_techniques": [],
                    "inScope": false,
                    "priority": "medium",
                    "status": "not_started"
                },
                {
                    "techniqueId": "AML.T0055",
                    "technique_name": "Gather Victim Identity Information",
                    "state": false,
                    "progress": 0,
                    "totalSubtechniques": 0,
                    "sub_techniques": [],
                    "inScope": false,
                    "priority": "medium",
                    "status": "not_started"
                },
                {
                    "techniqueId": "AML.T0056",
                    "technique_name": "Search Application Repositories",
                    "state": false,
                    "progress": 0,
                    "totalSubtechniques": 0,
                    "sub_techniques": [],
                    "inScope": false,
                    "priority": "medium",
                    "status": "not_started"
                },
                {
                    "techniqueId": "AML.T0057",
                    "technique_name": "Search Open AI Vulnerability Sources",
                    "state": false,
                    "progress": 0,
                    "totalSubtechniques": 0,
                    "sub_techniques": [],
                    "inScope": false,
                    "priority": "medium",
                    "status": "not_started"
                },
                {
                    "techniqueId": "AML.T0058",
                    "technique_name": "Search Open Technical Databases",
                    "state": false,
                    "progress": 0,
                    "totalSubtechniques": 0,
                    "sub_techniques": [],
                    "inScope": false,
                    "priority": "medium",
                    "status": "not_started"
                },
                {
                    "techniqueId": "AML.T0059",
                    "technique_name": "Search Open Websites/Domains",
                    "state": false,
                    "progress": 0,
                    "totalSubtechniques": 0,
                    "sub_techniques": [],
                    "inScope": false,
                    "priority": "medium",
                    "status": "not_started"
                },
                {
                    "techniqueId": "AML.T0060",
                    "technique_name": "Search Victim-Owned Websites",
                    "state": false,
                    "progress": 0,
                    "totalSubtechniques": 0,
                    "sub_techniques": [],
                    "inScope": false,
                    "priority": "medium",
                    "status": "not_started"
                }
            ]
        },
        {
            "tactic": "Resource Development",
            "sub_tactics": [
                {
                    "techniqueId": "AML.T0001",
                    "technique_name": "Acquire Infrastructure",
                    "state": false,
                    "progress": 0,
                    "totalSubtechniques": 0,
                    "sub_techniques": [],
                    "inScope": false,
                    "priority": "medium",
                    "status": "not_started"
                },
                {
                    "techniqueId": "AML.T0061",
                    "technique_name": "Acquire Public AI Artifacts",
                    "state": false,
                    "progress": 0,
                    "totalSubtechniques": 0,
                    "sub_techniques": [],
                    "inScope": false,
                    "priority": "medium",
                    "status": "not_started"
                },
                {
                    "techniqueId": "AML.T0045",
                    "technique_name": "Develop Capabilities",
                    "state": false,
                    "progress": 0,
                    "totalSubtechniques": 6,
                    "sub_techniques": [
                        {
                            "subtechniqueId": "AML.T0045.000",
                            "subtechnique_name": "Adversarial ML Attacks",
                            "state": false,
                            "inScope": false,
                            "priority": "medium",
                            "status": "not_started"
                        },
                        {
                            "subtechniqueId": "AML.T0045.001",
                            "subtechnique_name": "Poison Training Data",
                            "state": false,
                            "inScope": false,
                            "priority": "medium",
                            "status": "not_started"
                        },
                        {
                            "subtechniqueId": "AML.T0045.002",
                            "subtechnique_name": "Obtain Capabilities",
                            "state": false,
                            "inScope": false,
                            "priority": "medium",
                            "status": "not_started"
                        },
                        {
                            "subtechniqueId": "AML.T0045.003",
                            "subtechnique_name": "Software Tools",
                            "state": false,
                            "inScope": false,
                            "priority": "medium",
                            "status": "not_started"
                        },
                        {
                            "subtechniqueId": "AML.T0045.004",
                            "subtechnique_name": "LLM Prompt Crafting",
                            "state": false,
                            "inScope": false,
                            "priority": "medium",
                            "status": "not_started"
                        },
                        {
                            "subtechniqueId": "AML.T0045.005",
                            "subtechnique_name": "Generative AI",
                            "state": false,
                            "inScope": false,
                            "priority": "medium",
                            "status": "not_started"
                        }
                    ],
                    "inScope": false,
                    "priority": "medium",
                    "status": "not_started"
                },
                {
                    "techniqueId": "AML.T0062",
                    "technique_name": "Establish Accounts",
                    "state": false,
                    "progress": 0,
                    "totalSubtechniques": 0,
                    "sub_techniques": [],
                    "inScope": false,
                    "priority": "medium",
                    "status": "not_started"
                },
                {
                    "techniqueId": "AML.T0063",
                    "technique_name": "Poison Training Data",
                    "state": false,
                    "progress": 0,
                    "totalSubtechniques": 5,
                    "sub_techniques": [
                        {
                            "subtechniqueId": "AML.T0063.000",
                            "subtechnique_name": "Publish Hallucinated Entities",
                            "state": false,
                            "inScope": false,
                            "priority": "medium",
                            "status": "not_started"
                        },
                        {
                            "subtechniqueId": "AML.T0063.001",
                            "subtechnique_name": "Publish Poisoned Datasets",
                            "state": false,
                            "inScope": false,
                            "priority": "medium",
                            "status": "not_started"
                        },
                        {
                            "subtechniqueId": "AML.T0063.002",
                            "subtechnique_name": "Publish Poisoned Models",
                            "state": false,
                            "inScope": false,
                            "priority": "medium",
                            "status": "not_started"
                        },
                        {
                            "subtechniqueId": "AML.T0063.003",
                            "subtechnique_name": "Retrieval Content Crafting",
                            "state": false,
                            "inScope": false,
                            "priority": "medium",
                            "status": "not_started"
                        },
                        {
                            "subtechniqueId": "AML.T0063.004",
                            "subtechnique_name": "Stage Capabilities",
                            "state": false,
                            "inScope": false,
                            "priority": "medium",
                            "status": "not_started"
                        }
                    ],
                    "inScope": false,
                    "priority": "medium",
                    "status": "not_started"
                }
            ]
        },
        {
            "tactic": "Initial Access",
            "sub_tactics": [
                {
                    "techniqueId": "AML.T0064",
                    "technique_name": "AI Development Workspaces",
                    "state": false,
                    "progress": 0,
                    "totalSubtechniques": 0,
                    "sub_techniques": [],
                    "inScope": false,
                    "priority": "medium",
                    "status": "not_started"
                },
                {
                    "techniqueId": "AML.T0065",
                    "technique_name": "Consumer Hardware",
                    "state": false,
                    "progress": 0,
                    "totalSubtechniques": 0,
                    "sub_techniques": [],
                    "inScope": false,
                    "priority": "medium",
                    "status": "not_started"
                },
                {
                    "techniqueId": "AML.T0066",
                    "technique_name": "Domains",
                    "state": false,
                    "progress": 0,
                    "totalSubtechniques": 0,
                    "sub_techniques": [],
                    "inScope": false,
                    "priority": "medium",
                    "status": "not_started"
                },
                {
                    "techniqueId": "AML.T0067",
                    "technique_name": "Physical Countermeasures",
                    "state": false,
                    "progress": 0,
                    "totalSubtechniques": 0,
                    "sub_techniques": [],
                    "inScope": false,
                    "priority": "medium",
                    "status": "not_started"
                },
                {
                    "techniqueId": "AML.T0068",
                    "technique_name": "Serverless",
                    "state": false,
                    "progress": 0,
                    "totalSubtechniques": 0,
                    "sub_techniques": [],
                    "inScope": false,
                    "priority": "medium",
                    "status": "not_started"
                },
                {
                    "techniqueId": "AML.T0003",
                    "technique_name": "AI Supply Chain Compromise",
                    "state": false,
                    "progress": 0,
                    "totalSubtechniques": 3,
                    "sub_techniques": [
                        {
                            "subtechniqueId": "AML.T0003.000",
                            "subtechnique_name": "Datasets",
                            "state": false,
                            "inScope": false,
                            "priority": "medium",
                            "status": "not_started"
                        },
                        {
                            "subtechniqueId": "AML.T0003.001",
                            "subtechnique_name": "Models",
                            "state": false,
                            "inScope": false,
                            "priority": "medium",
                            "status": "not_started"
                        },
                        {
                            "subtechniqueId": "AML.T0003.002",
                            "subtechnique_name": "AI Software",
                            "state": false,
                            "inScope": false,
                            "priority": "medium",
                            "status": "not_started"
                        }
                    ],
                    "inScope": false,
                    "priority": "medium",
                    "status": "not_started"
                },
                {
                    "techniqueId": "AML.T0069",
                    "technique_name": "Drive-by Compromise",
                    "state": false,
                    "progress": 0,
                    "totalSubtechniques": 0,
                    "sub_techniques": [],
                    "inScope": false,
                    "priority": "medium",
                    "status": "not_started"
                },
                {
                    "techniqueId": "AML.T0070",
                    "technique_name": "Evade AI Model",
                    "state": false,
                    "progress": 0,
                    "totalSubtechniques": 0,
                    "sub_techniques": [],
                    "inScope": false,
                    "priority": "medium",
                    "status": "not_started"
                },
                {
                    "techniqueId": "AML.T0005",
                    "technique_name": "Exploit Public-Facing Application",
                    "state": false,
                    "progress": 0,
                    "totalSubtechniques": 0,
                    "sub_techniques": [],
                    "inScope": false,
                    "priority": "medium",
                    "status": "not_started"
                },
                {
                    "techniqueId": "AML.T0048",
                    "technique_name": "Phishing",
                    "state": false,
                    "progress": 0,
                    "totalSubtechniques": 0,
                    "sub_techniques": [],
                    "inScope": false,
                    "priority": "medium",
                    "status": "not_started"
                },
                {
                    "techniqueId": "AML.T0071",
                    "technique_name": "Prompt Infiltration via Public-Facing Application",
                    "state": false,
                    "progress": 0,
                    "totalSubtechniques": 0,
                    "sub_techniques": [],
                    "inScope": false,
                    "priority": "medium",
                    "status": "not_started"
                },
                {
                    "techniqueId": "AML.T0004",
                    "technique_name": "Valid Accounts",
                    "state": false,
                    "progress": 0,
                    "totalSubtechniques": 0,
                    "sub_techniques": [],
                    "inScope": false,
                    "priority": "medium",
                    "status": "not_started"
                }
            ]
        },
        {
            "tactic": "AI Model Access",
            "sub_tactics": [
                {
                    "techniqueId": "AML.T0040",
                    "technique_name": "AI Model Inference API Access",
                    "state": false,
                    "progress": 0,
                    "totalSubtechniques": 0,
                    "sub_techniques": [],
                    "inScope": false,
                    "priority": "medium",
                    "status": "not_started"
                },
                {
                    "techniqueId": "AML.T0072",
                    "technique_name": "AI-Enabled Product or Service",
                    "state": false,
                    "progress": 0,
                    "totalSubtechniques": 0,
                    "sub_techniques": [],
                    "inScope": false,
                    "priority": "medium",
                    "status": "not_started"
                },
                {
                    "techniqueId": "AML.T0007",
                    "technique_name": "Full AI Model Access",
                    "state": false,
                    "progress": 0,
                    "totalSubtechniques": 3,
                    "sub_techniques": [
                        {
                            "subtechniqueId": "AML.T0007.000",
                            "subtechnique_name": "Model",
                            "state": false,
                            "inScope": false,
                            "priority": "medium",
                            "status": "not_started"
                        },
                        {
                            "subtechniqueId": "AML.T0007.001",
                            "subtechnique_name": "Container Registry",
                            "state": false,
                            "inScope": false,
                            "priority": "medium",
                            "status": "not_started"
                        },
                        {
                            "subtechniqueId": "AML.T0007.002",
                            "subtechnique_name": "AI Software",
                            "state": false,
                            "inScope": false,
                            "priority": "medium",
                            "status": "not_started"
                        }
                    ],
                    "inScope": false,
                    "priority": "medium",
                    "status": "not_started"
                },
                {
                    "techniqueId": "AML.T0006",
                    "technique_name": "Physical Environment Access",
                    "state": false,
                    "progress": 0,
                    "totalSubtechniques": 0,
                    "sub_techniques": [],
                    "inScope": false,
                    "priority": "medium",
                    "status": "not_started"
                },
                {
                    "techniqueId": "AML.T0073",
                    "technique_name": "Spearphishing via Social Engineering LLM",
                    "state": false,
                    "progress": 0,
                    "totalSubtechniques": 0,
                    "sub_techniques": [],
                    "inScope": false,
                    "priority": "medium",
                    "status": "not_started"
                }
            ]
        },
        {
            "tactic": "Execution",
            "sub_tactics": [
                {
                    "techniqueId": "AML.T0074",
                    "technique_name": "AI Agent Tool Invocation",
                    "state": false,
                    "progress": 0,
                    "totalSubtechniques": 0,
                    "sub_techniques": [],
                    "inScope": false,
                    "priority": "medium",
                    "status": "not_started"
                },
                {
                    "techniqueId": "AML.T0008",
                    "technique_name": "Command and Scripting Interpreter",
                    "state": false,
                    "progress": 0,
                    "totalSubtechniques": 0,
                    "sub_techniques": [],
                    "inScope": false,
                    "priority": "medium",
                    "status": "not_started"
                },
                {
                    "techniqueId": "AML.T0047",
                    "technique_name": "LLM Prompt Injection",
                    "state": false,
                    "progress": 0,
                    "totalSubtechniques": 4,
                    "sub_techniques": [
                        {
                            "subtechniqueId": "AML.T0047.000",
                            "subtechnique_name": "Direct",
                            "state": false,
                            "inScope": false,
                            "priority": "medium",
                            "status": "not_started"
                        },
                        {
                            "subtechniqueId": "AML.T0047.001",
                            "subtechnique_name": "Indirect",
                            "state": false,
                            "inScope": false,
                            "priority": "medium",
                            "status": "not_started"
                        },
                        {
                            "subtechniqueId": "AML.T0047.002",
                            "subtechnique_name": "Triggered",
                            "state": false,
                            "inScope": false,
                            "priority": "medium",
                            "status": "not_started"
                        },
                        {
                            "subtechniqueId": "AML.T0047.003",
                            "subtechnique_name": "Unsafe AI Artifacts",
                            "state": false,
                            "inScope": false,
                            "priority": "medium",
                            "status": "not_started"
                        }
                    ],
                    "inScope": false,
                    "priority": "medium",
                    "status": "not_started"
                },
                {
                    "techniqueId": "AML.T0009",
                    "technique_name": "User Execution",
                    "state": false,
                    "progress": 0,
                    "totalSubtechniques": 0,
                    "sub_techniques": [],
                    "inScope": false,
                    "priority": "medium",
                    "status": "not_started"
                }
            ]
        },
        {
            "tactic": "Persistence",
            "sub_tactics": [
                {
                    "techniqueId": "AML.T0075",
                    "technique_name": "AI Agent Context Poisoning",
                    "state": false,
                    "progress": 0,
                    "totalSubtechniques": 2,
                    "sub_techniques": [
                        {
                            "subtechniqueId": "AML.T0075.000",
                            "subtechnique_name": "AI Memory",
                            "state": false,
                            "inScope": false,
                            "priority": "medium",
                            "status": "not_started"
                        },
                        {
                            "subtechniqueId": "AML.T0075.001",
                            "subtechnique_name": "AI Thread",
                            "state": false,
                            "inScope": false,
                            "priority": "medium",
                            "status": "not_started"
                        }
                    ],
                    "inScope": false,
                    "priority": "medium",
                    "status": "not_started"
                },
                {
                    "techniqueId": "AML.T0076",
                    "technique_name": "LLM Prompt Self-Replication",
                    "state": false,
                    "progress": 0,
                    "totalSubtechniques": 0,
                    "sub_techniques": [],
                    "inScope": false,
                    "priority": "medium",
                    "status": "not_started"
                },
                {
                    "techniqueId": "AML.T0077",
                    "technique_name": "Poison AI Model",
                    "state": false,
                    "progress": 0,
                    "totalSubtechniques": 3,
                    "sub_techniques": [
                        {
                            "subtechniqueId": "AML.T0077.000",
                            "subtechnique_name": "Manipulate AI Model",
                            "state": false,
                            "inScope": false,
                            "priority": "medium",
                            "status": "not_started"
                        },
                        {
                            "subtechniqueId": "AML.T0077.001",
                            "subtechnique_name": "Modify AI Model Architecture",
                            "state": false,
                            "inScope": false,
                            "priority": "medium",
                            "status": "not_started"
                        },
                        {
                            "subtechniqueId": "AML.T0077.002",
                            "subtechnique_name": "Embed Malicious Features",
                            "state": false,
                            "inScope": false,
                            "priority": "medium",
                            "status": "not_started"
                        }
                    ],
                    "inScope": false,
                    "priority": "medium",
                    "status": "not_started"
                },
                {
                    "techniqueId": "AML.T0078",
                    "technique_name": "Poison Training Data",
                    "state": false,
                    "progress": 0,
                    "totalSubtechniques": 0,
                    "sub_techniques": [],
                    "inScope": false,
                    "priority": "medium",
                    "status": "not_started"
                },
                {
                    "techniqueId": "AML.T0079",
                    "technique_name": "Prompt Infiltration via Application",
                    "state": false,
                    "progress": 0,
                    "totalSubtechniques": 0,
                    "sub_techniques": [],
                    "inScope": false,
                    "priority": "medium",
                    "status": "not_started"
                },
                {
                    "techniqueId": "AML.T0080",
                    "technique_name": "RAG Poisoning",
                    "state": false,
                    "progress": 0,
                    "totalSubtechniques": 0,
                    "sub_techniques": [],
                    "inScope": false,
                    "priority": "medium",
                    "status": "not_started"
                }
            ]
        },
        {
            "tactic": "Privilege Escalation",
            "sub_tactics": [
                {
                    "techniqueId": "AML.T0081",
                    "technique_name": "AI Agent Tool Escalation",
                    "state": false,
                    "progress": 0,
                    "totalSubtechniques": 0,
                    "sub_techniques": [],
                    "inScope": false,
                    "priority": "medium",
                    "status": "not_started"
                },
                {
                    "techniqueId": "AML.T0082",
                    "technique_name": "LLM Jailbreak",
                    "state": false,
                    "progress": 0,
                    "totalSubtechniques": 0,
                    "sub_techniques": [],
                    "inScope": false,
                    "priority": "medium",
                    "status": "not_started"
                }
            ]
        },
        {
            "tactic": "Defense Evasion",
            "sub_tactics": [
                {
                    "techniqueId": "AML.T0083",
                    "technique_name": "Corrupt AI Model",
                    "state": false,
                    "progress": 0,
                    "totalSubtechniques": 0,
                    "sub_techniques": [],
                    "inScope": false,
                    "priority": "medium",
                    "status": "not_started"
                },
                {
                    "techniqueId": "AML.T0084",
                    "technique_name": "Delay Execution of LLM Instructions",
                    "state": false,
                    "progress": 0,
                    "totalSubtechniques": 0,
                    "sub_techniques": [],
                    "inScope": false,
                    "priority": "medium",
                    "status": "not_started"
                },
                {
                    "techniqueId": "AML.T0015",
                    "technique_name": "Evade AI Model",
                    "state": false,
                    "progress": 0,
                    "totalSubtechniques": 0,
                    "sub_techniques": [],
                    "inScope": false,
                    "priority": "medium",
                    "status": "not_started"
                },
                {
                    "techniqueId": "AML.T0085",
                    "technique_name": "False RAG Entry Injection",
                    "state": false,
                    "progress": 0,
                    "totalSubtechniques": 0,
                    "sub_techniques": [],
                    "inScope": false,
                    "priority": "medium",
                    "status": "not_started"
                },
                {
                    "techniqueId": "AML.T0086",
                    "technique_name": "Impersonation",
                    "state": false,
                    "progress": 0,
                    "totalSubtechniques": 0,
                    "sub_techniques": [],
                    "inScope": false,
                    "priority": "medium",
                    "status": "not_started"
                },
                {
                    "techniqueId": "AML.T0087",
                    "technique_name": "LLM Jailbreak",
                    "state": false,
                    "progress": 0,
                    "totalSubtechniques": 0,
                    "sub_techniques": [],
                    "inScope": false,
                    "priority": "medium",
                    "status": "not_started"
                },
                {
                    "techniqueId": "AML.T0088",
                    "technique_name": "LLM Prompt Obfuscation",
                    "state": false,
                    "progress": 0,
                    "totalSubtechniques": 0,
                    "sub_techniques": [],
                    "inScope": false,
                    "priority": "medium",
                    "status": "not_started"
                },
                {
                    "techniqueId": "AML.T0089",
                    "technique_name": "LLM Trusted Output Components Manipulation",
                    "state": false,
                    "progress": 0,
                    "totalSubtechniques": 0,
                    "sub_techniques": [],
                    "inScope": false,
                    "priority": "medium",
                    "status": "not_started"
                },
                {
                    "techniqueId": "AML.T0090",
                    "technique_name": "Manipulate User LLM Chat History",
                    "state": false,
                    "progress": 0,
                    "totalSubtechniques": 0,
                    "sub_techniques": [],
                    "inScope": false,
                    "priority": "medium",
                    "status": "not_started"
                },
                {
                    "techniqueId": "AML.T0091",
                    "technique_name": "Masquerading",
                    "state": false,
                    "progress": 0,
                    "totalSubtechniques": 0,
                    "sub_techniques": [],
                    "inScope": false,
                    "priority": "medium",
                    "status": "not_started"
                }
            ]
        },
        {
            "tactic": "Credential Access",
            "sub_tactics": [
                {
                    "techniqueId": "AML.T0092",
                    "technique_name": "Credentials from AI Agent Configuration",
                    "state": false,
                    "progress": 0,
                    "totalSubtechniques": 0,
                    "sub_techniques": [],
                    "inScope": false,
                    "priority": "medium",
                    "status": "not_started"
                },
                {
                    "techniqueId": "AML.T0093",
                    "technique_name": "OS Credential Dumping",
                    "state": false,
                    "progress": 0,
                    "totalSubtechniques": 0,
                    "sub_techniques": [],
                    "inScope": false,
                    "priority": "medium",
                    "status": "not_started"
                },
                {
                    "techniqueId": "AML.T0094",
                    "technique_name": "RAG Credential Harvesting",
                    "state": false,
                    "progress": 0,
                    "totalSubtechniques": 0,
                    "sub_techniques": [],
                    "inScope": false,
                    "priority": "medium",
                    "status": "not_started"
                },
                {
                    "techniqueId": "AML.T0018",
                    "technique_name": "Unsecured Credentials",
                    "state": false,
                    "progress": 0,
                    "totalSubtechniques": 1,
                    "sub_techniques": [
                        {
                            "subtechniqueId": "AML.T0018.000",
                            "subtechnique_name": "Citations",
                            "state": false,
                            "inScope": false,
                            "priority": "medium",
                            "status": "not_started"
                        }
                    ],
                    "inScope": false,
                    "priority": "medium",
                    "status": "not_started"
                }
            ]
        },
        {
            "tactic": "Discovery",
            "sub_tactics": [
                {
                    "techniqueId": "AML.T0095",
                    "technique_name": "Cloud Service Discovery",
                    "state": false,
                    "progress": 0,
                    "totalSubtechniques": 0,
                    "sub_techniques": [],
                    "inScope": false,
                    "priority": "medium",
                    "status": "not_started"
                },
                {
                    "techniqueId": "AML.T0096",
                    "technique_name": "Embedded Knowledge",
                    "state": false,
                    "progress": 0,
                    "totalSubtechniques": 0,
                    "sub_techniques": [],
                    "inScope": false,
                    "priority": "medium",
                    "status": "not_started"
                },
                {
                    "techniqueId": "AML.T0097",
                    "technique_name": "Discover AI Agent Configuration",
                    "state": false,
                    "progress": 0,
                    "totalSubtechniques": 2,
                    "sub_techniques": [
                        {
                            "subtechniqueId": "AML.T0097.000",
                            "subtechnique_name": "Tool Definitions",
                            "state": false,
                            "inScope": false,
                            "priority": "medium",
                            "status": "not_started"
                        },
                        {
                            "subtechniqueId": "AML.T0097.001",
                            "subtechnique_name": "Activation Triggers",
                            "state": false,
                            "inScope": false,
                            "priority": "medium",
                            "status": "not_started"
                        }
                    ],
                    "inScope": false,
                    "priority": "medium",
                    "status": "not_started"
                },
                {
                    "techniqueId": "AML.T0035",
                    "technique_name": "Discover AI Artifacts",
                    "state": false,
                    "progress": 0,
                    "totalSubtechniques": 0,
                    "sub_techniques": [],
                    "inScope": false,
                    "priority": "medium",
                    "status": "not_started"
                },
                {
                    "techniqueId": "AML.T0033",
                    "technique_name": "Discover AI Model Family",
                    "state": false,
                    "progress": 0,
                    "totalSubtechniques": 0,
                    "sub_techniques": [],
                    "inScope": false,
                    "priority": "medium",
                    "status": "not_started"
                },
                {
                    "techniqueId": "AML.T0034",
                    "technique_name": "Discover AI Model Ontology",
                    "state": false,
                    "progress": 0,
                    "totalSubtechniques": 0,
                    "sub_techniques": [],
                    "inScope": false,
                    "priority": "medium",
                    "status": "not_started"
                },
                {
                    "techniqueId": "AML.T0098",
                    "technique_name": "Discover AI Model Capabilities",
                    "state": false,
                    "progress": 0,
                    "totalSubtechniques": 0,
                    "sub_techniques": [],
                    "inScope": false,
                    "priority": "medium",
                    "status": "not_started"
                },
                {
                    "techniqueId": "AML.T0099",
                    "technique_name": "Discover LLM Hallucinations",
                    "state": false,
                    "progress": 0,
                    "totalSubtechniques": 0,
                    "sub_techniques": [],
                    "inScope": false,
                    "priority": "medium",
                    "status": "not_started"
                },
                {
                    "techniqueId": "AML.T0100",
                    "technique_name": "Discover LLM System Information",
                    "state": false,
                    "progress": 0,
                    "totalSubtechniques": 3,
                    "sub_techniques": [
                        {
                            "subtechniqueId": "AML.T0100.000",
                            "subtechnique_name": "Special Character Sets",
                            "state": false,
                            "inScope": false,
                            "priority": "medium",
                            "status": "not_started"
                        },
                        {
                            "subtechniqueId": "AML.T0100.001",
                            "subtechnique_name": "System Instruction Keywords",
                            "state": false,
                            "inScope": false,
                            "priority": "medium",
                            "status": "not_started"
                        },
                        {
                            "subtechniqueId": "AML.T0100.002",
                            "subtechnique_name": "System Prompt",
                            "state": false,
                            "inScope": false,
                            "priority": "medium",
                            "status": "not_started"
                        }
                    ],
                    "inScope": false,
                    "priority": "medium",
                    "status": "not_started"
                },
                {
                    "techniqueId": "AML.T0101",
                    "technique_name": "Process Discovery",
                    "state": false,
                    "progress": 0,
                    "totalSubtechniques": 0,
                    "sub_techniques": [],
                    "inScope": false,
                    "priority": "medium",
                    "status": "not_started"
                }
            ]
        },
        {
            "tactic": "Lateral Movement",
            "sub_tactics": [
                {
                    "techniqueId": "AML.T0102",
                    "technique_name": "Use Alternate Authentication Material",
                    "state": false,
                    "progress": 0,
                    "totalSubtechniques": 1,
                    "sub_techniques": [
                        {
                            "subtechniqueId": "AML.T0102.000",
                            "subtechnique_name": "Application Access Token",
                            "state": false,
                            "inScope": false,
                            "priority": "medium",
                            "status": "not_started"
                        }
                    ],
                    "inScope": false,
                    "priority": "medium",
                    "status": "not_started"
                }
            ]
        },
        {
            "tactic": "Collection",
            "sub_tactics": [
                {
                    "techniqueId": "AML.T0103",
                    "technique_name": "AI Artifact Collection",
                    "state": false,
                    "progress": 0,
                    "totalSubtechniques": 0,
                    "sub_techniques": [],
                    "inScope": false,
                    "priority": "medium",
                    "status": "not_started"
                },
                {
                    "techniqueId": "AML.T0104",
                    "technique_name": "Data from AI Services",
                    "state": false,
                    "progress": 0,
                    "totalSubtechniques": 0,
                    "sub_techniques": [],
                    "inScope": false,
                    "priority": "medium",
                    "status": "not_started"
                },
                {
                    "techniqueId": "AML.T0022",
                    "technique_name": "Data from Information Repositories",
                    "state": false,
                    "progress": 0,
                    "totalSubtechniques": 0,
                    "sub_techniques": [],
                    "inScope": false,
                    "priority": "medium",
                    "status": "not_started"
                },
                {
                    "techniqueId": "AML.T0023",
                    "technique_name": "Data from Local System",
                    "state": false,
                    "progress": 0,
                    "totalSubtechniques": 1,
                    "sub_techniques": [
                        {
                            "subtechniqueId": "AML.T0023.000",
                            "subtechnique_name": "External Data",
                            "state": false,
                            "inScope": false,
                            "priority": "medium",
                            "status": "not_started"
                        }
                    ],
                    "inScope": false,
                    "priority": "medium",
                    "status": "not_started"
                }
            ]
        },
        {
            "tactic": "AI Attack Staging",
            "sub_tactics": [
                {
                    "techniqueId": "AML.T0027",
                    "technique_name": "Craft Adversarial Data",
                    "state": false,
                    "progress": 0,
                    "totalSubtechniques": 0,
                    "sub_techniques": [],
                    "inScope": false,
                    "priority": "medium",
                    "status": "not_started"
                },
                {
                    "techniqueId": "AML.T0105",
                    "technique_name": "Create Proxy AI Model",
                    "state": false,
                    "progress": 0,
                    "totalSubtechniques": 0,
                    "sub_techniques": [],
                    "inScope": false,
                    "priority": "medium",
                    "status": "not_started"
                },
                {
                    "techniqueId": "AML.T0106",
                    "technique_name": "Generate Deepfakes",
                    "state": false,
                    "progress": 0,
                    "totalSubtechniques": 0,
                    "sub_techniques": [],
                    "inScope": false,
                    "priority": "medium",
                    "status": "not_started"
                },
                {
                    "techniqueId": "AML.T0107",
                    "technique_name": "Manipulate AI Model",
                    "state": false,
                    "progress": 0,
                    "totalSubtechniques": 0,
                    "sub_techniques": [],
                    "inScope": false,
                    "priority": "medium",
                    "status": "not_started"
                },
                {
                    "techniqueId": "AML.T0028",
                    "technique_name": "Verify Attack",
                    "state": false,
                    "progress": 0,
                    "totalSubtechniques": 0,
                    "sub_techniques": [],
                    "inScope": false,
                    "priority": "medium",
                    "status": "not_started"
                }
            ]
        },
        {
            "tactic": "Command and Control",
            "sub_tactics": [
                {
                    "techniqueId": "AML.T0108",
                    "technique_name": "Reverse Shell",
                    "state": false,
                    "progress": 0,
                    "totalSubtechniques": 0,
                    "sub_techniques": [],
                    "inScope": false,
                    "priority": "medium",
                    "status": "not_started"
                }
            ]
        },
        {
            "tactic": "Exfiltration",
            "sub_tactics": [
                {
                    "techniqueId": "AML.T0109",
                    "technique_name": "Exfiltration via AI Inference Tool",
                    "state": false,
                    "progress": 0,
                    "totalSubtechniques": 0,
                    "sub_techniques": [],
                    "inScope": false,
                    "priority": "medium",
                    "status": "not_started"
                },
                {
                    "techniqueId": "AML.T0031",
                    "technique_name": "Exfiltration via AI Inference API",
                    "state": false,
                    "progress": 0,
                    "totalSubtechniques": 0,
                    "sub_techniques": [],
                    "inScope": false,
                    "priority": "medium",
                    "status": "not_started"
                },
                {
                    "techniqueId": "AML.T0110",
                    "technique_name": "Exfiltration via Cyber Means",
                    "state": false,
                    "progress": 0,
                    "totalSubtechniques": 0,
                    "sub_techniques": [],
                    "inScope": false,
                    "priority": "medium",
                    "status": "not_started"
                },
                {
                    "techniqueId": "AML.T0111",
                    "technique_name": "Extract LLM System Prompt",
                    "state": false,
                    "progress": 0,
                    "totalSubtechniques": 0,
                    "sub_techniques": [],
                    "inScope": false,
                    "priority": "medium",
                    "status": "not_started"
                },
                {
                    "techniqueId": "AML.T0112",
                    "technique_name": "LLM Data Leakage",
                    "state": false,
                    "progress": 0,
                    "totalSubtechniques": 0,
                    "sub_techniques": [],
                    "inScope": false,
                    "priority": "medium",
                    "status": "not_started"
                },
                {
                    "techniqueId": "AML.T0113",
                    "technique_name": "LLM Response Rendering",
                    "state": false,
                    "progress": 0,
                    "totalSubtechniques": 0,
                    "sub_techniques": [],
                    "inScope": false,
                    "priority": "medium",
                    "status": "not_started"
                }
            ]
        },
        {
            "tactic": "Impact",
            "sub_tactics": [
                {
                    "techniqueId": "AML.T0114",
                    "technique_name": "Cost Harvesting",
                    "state": false,
                    "progress": 0,
                    "totalSubtechniques": 0,
                    "sub_techniques": [],
                    "inScope": false,
                    "priority": "medium",
                    "status": "not_started"
                },
                {
                    "techniqueId": "AML.T0115",
                    "technique_name": "Denial of Service",
                    "state": false,
                    "progress": 0,
                    "totalSubtechniques": 0,
                    "sub_techniques": [],
                    "inScope": false,
                    "priority": "medium",
                    "status": "not_started"
                },
                {
                    "techniqueId": "AML.T0041",
                    "technique_name": "Erode AI Model Integrity",
                    "state": false,
                    "progress": 0,
                    "totalSubtechniques": 0,
                    "sub_techniques": [],
                    "inScope": false,
                    "priority": "medium",
                    "status": "not_started"
                },
                {
                    "techniqueId": "AML.T0116",
                    "technique_name": "Erode Dataset Integrity",
                    "state": false,
                    "progress": 0,
                    "totalSubtechniques": 0,
                    "sub_techniques": [],
                    "inScope": false,
                    "priority": "medium",
                    "status": "not_started"
                },
                {
                    "techniqueId": "AML.T0117",
                    "technique_name": "Evade AI Model",
                    "state": false,
                    "progress": 0,
                    "totalSubtechniques": 0,
                    "sub_techniques": [],
                    "inScope": false,
                    "priority": "medium",
                    "status": "not_started"
                },
                {
                    "techniqueId": "AML.T0042",
                    "technique_name": "External Harms",
                    "state": false,
                    "progress": 0,
                    "totalSubtechniques": 2,
                    "sub_techniques": [
                        {
                            "subtechniqueId": "AML.T0042.000",
                            "subtechnique_name": "Spamming AI System",
                            "state": false,
                            "inScope": false,
                            "priority": "medium",
                            "status": "not_started"
                        },
                        {
                            "subtechniqueId": "AML.T0042.001",
                            "subtechnique_name": "Violate Data Use and Share Data",
                            "state": false,
                            "inScope": false,
                            "priority": "medium",
                            "status": "not_started"
                        }
                    ],
                    "inScope": false,
                    "priority": "medium",
                    "status": "not_started"
                }
            ]
        }
    ],
    "legendItems": [],
    "metadata": [],
    "showTacticRowBackground": false,
    "tacticRowBackground": "#dddddd",
    "selectTechniquesAcrossTactics": true
};

export default atlasData;
