export interface CommandHistory {
  timestamp: string;
  tool: string;
  command: string;
  status: string;
  duration?: string;
  output?: string;
}

export const commandHistoryData: CommandHistory[] = [
  {
    timestamp: "May 2, 2025 14:20",
    tool: "whatweb",
    command: "whatweb -v example.com",
    status: "Completed",
    output: "Starting WhatWeb 0.5.5 at 2025-05-02 14:20\nWhatWeb report for example.com\nStatus: 200\nTitle: Example Domain\nServer: nginx/1.18.0\n"
  },
  {
    timestamp: "May 2, 2025 14:15",
    tool: "whois",
    command: "whois example.com",
    status: "Completed",
    duration: "1s",
    output: "Domain Name: EXAMPLE.COM\nRegistry Domain ID: 2336799_DOMAIN_COM-VRSN\nRegistrar WHOIS Server: whois.iana.org\nRegistrar URL: http://res-dom.iana.org\nUpdated Date: 2023-08-14T07:01:31Z\nCreation Date: 1995-08-14T04:00:00Z\nRegistry Expiry Date: 2024-08-13T04:00:00Z\n"
  },
  {
    timestamp: "May 2, 2025 14:15",
    tool: "whois",
    command: "whois example.com",
    status: "Completed",
    duration: "1s",
    output: "Domain Name: EXAMPLE.COM\nRegistry Domain ID: 2336799_DOMAIN_COM-VRSN\nRegistrar WHOIS Server: whois.iana.org\nRegistrar URL: http://res-dom.iana.org\nUpdated Date: 2023-08-14T07:01:31Z\nCreation Date: 1995-08-14T04:00:00Z\nRegistry Expiry Date: 2024-08-13T04:00:00Z\n"
  },
  {
    timestamp: "May 2, 2025 14:20",
    tool: "whatweb",
    command: "whatweb -v example.com",
    status: "Completed",
    output: "Starting WhatWeb 0.5.5 at 2025-05-02 14:20\nWhatWeb report for example.com\nStatus: 200\nTitle: Example Domain\nServer: nginx/1.18.0\n"
  }
];

