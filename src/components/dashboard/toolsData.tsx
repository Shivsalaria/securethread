export interface ToolCommand {
  usage: string;
  examples: string[];
}

export interface ToolCommands {
  [key: string]: ToolCommand;
}

export const toolCommands: ToolCommands = {
  nmap: {
    usage: 'nmap [options] target',
    examples: ['nmap -sV -p 1-1000 192.168.1.1', 'nmap -A -T4 example.com']
  },
  whatweb: {
    usage: 'whatweb [options] target',
    examples: ['whatweb -v example.com', 'whatweb -a 3 example.com']
  },
  whois: {
    usage: 'whois [options] domain',
    examples: ['whois example.com', 'whois -h whois.verisign-grs.com example.com']
  },
  dnsrecon: {
    usage: 'dnsrecon [options] -d domain',
    examples: ['dnsrecon -d example.com -t std', 'dnsrecon -d example.com -t axfr']
  }
};

export const toolCategories = ['Network', 'Web', 'System', 'Database'];

export const tools = [
  { name: 'nmap', category: 'Network', description: 'Network mapper for security scanning' },
  { name: 'whatweb', category: 'Web', description: 'Web technology identifier' },
  { name: 'whois', category: 'Web', description: 'Domain information lookup' },
  { name: 'dnsrecon', category: 'Network', description: 'DNS enumeration tool' }
];
