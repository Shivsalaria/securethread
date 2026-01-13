import attackMatrixData from '@/components/layout/AppRoutes';

type MatrixSubTechnique = {
  subtechniqueId?: string;
  subtechnique_name?: string;
};

type MatrixSubTactic = {
  techniqueId?: string;
  technique_name?: string;
  sub_techniques?: MatrixSubTechnique[];
};

type MatrixTactic = {
  tactic: string;
  sub_tactics?: MatrixSubTactic[];
};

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
  Impact: 'impact'
};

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

const normalizeSegment = (value: string): string => {
  return value
    .replace(/([a-z0-9])([A-Z])/g, '$1_$2')
    .replace(/[^a-zA-Z0-9]+/g, '_')
    .replace(/_+/g, '_')
    .toLowerCase()
    .replace(/^_|_$/g, '');
};

type SubTechniqueEntry = {
  slug: string;
  id: string;
  name: string;
};

type TechniqueEntry = {
  slug: string;
  id: string;
  name: string;
  subtechniques: SubTechniqueEntry[];
};

type TacticLookup = {
  tacticId: string;
  tacticName: string;
  normalizedKey: string;
  techniques: TechniqueEntry[];
};

const buildLookup = (): Map<string, TacticLookup> => {
  const map = new Map<string, TacticLookup>();

  const tactics: MatrixTactic[] = Array.isArray(attackMatrixData.techniques)
    ? (attackMatrixData.techniques as MatrixTactic[])
    : [];
  tactics.forEach((tactic) => {
    const tacticName = tactic.tactic;
    const tacticId = tacticIdMap[tacticName] ?? toCamelCase(tacticName);
    const normalizedKey = normalizeSegment(tacticId);
    const subTactics: MatrixSubTactic[] = Array.isArray(tactic.sub_tactics) ? tactic.sub_tactics : [];

    const techniques: TechniqueEntry[] = subTactics.map((technique) => {
      const subTechniques: MatrixSubTechnique[] = Array.isArray(technique.sub_techniques)
        ? technique.sub_techniques
        : [];
      return {
        slug: normalizeSegment(technique.technique_name ?? ''),
        id: technique.techniqueId ?? '',
        name: technique.technique_name ?? '',
        subtechniques: subTechniques.map((sub: MatrixSubTechnique) => ({
          slug: normalizeSegment(sub.subtechnique_name ?? ''),
          id: sub.subtechniqueId ?? '',
          name: sub.subtechnique_name ?? ''
        }))
      };
    });

    map.set(normalizedKey, {
      tacticId,
      tacticName,
      normalizedKey,
      techniques
    });
  });

  return map;
};

const tacticLookup = buildLookup();

export const normalizePathToKey = (pathname: string): string => {
  const trimmed = pathname.replace(/^\/+/, '').replace(/\/+$/, '');
  if (!trimmed) {
    return 'root';
  }

  return trimmed
    .split('/')
    .filter(Boolean)
    .map(normalizeSegment)
    .join('/');
};

const toTitleCase = (value: string) =>
  value.replace(/\b\w/g, (match) => match.toUpperCase());

export interface TechniqueContext {
  pathKey: string;
  tacticId?: string;
  tacticName?: string;
  techniqueId?: string;
  techniqueName?: string;
  displayName?: string;
  fallbackName?: string;
}

export const getTechniqueContextFromPath = (pathname: string): TechniqueContext => {
  const pathKey = normalizePathToKey(pathname);
  const segments = pathKey.split('/').filter(Boolean);

  const context: TechniqueContext = {
    pathKey,
    tacticId: undefined,
    tacticName: undefined,
    techniqueId: undefined,
    techniqueName: undefined,
    displayName: undefined,
    fallbackName: segments.length ? toTitleCase(segments[segments.length - 1].replace(/_/g, ' ')) : undefined
  };

  if (segments.length < 2) {
    return context;
  }

  const [tacticSegment, techniqueSegment, subTechniqueSegment] = segments;
  const tactic = tacticLookup.get(tacticSegment);
  if (!tactic) {
    return context;
  }

  context.tacticId = tactic.tacticId;
  context.tacticName = tactic.tacticName;

  const technique = tactic.techniques.find((tech) => tech.slug === techniqueSegment);
  if (!technique) {
    return context;
  }

  if (subTechniqueSegment) {
    const subTechnique = technique.subtechniques.find((sub) => sub.slug === subTechniqueSegment);
    if (subTechnique) {
      context.techniqueId = subTechnique.id || technique.id;
      context.techniqueName = subTechnique.name;
      context.displayName = `${technique.name} • ${subTechnique.name}`;
      return context;
    }
  }

  context.techniqueId = technique.id;
  context.techniqueName = technique.name;
  context.displayName = technique.name;
  return context;
};

