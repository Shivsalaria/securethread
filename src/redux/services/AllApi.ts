export const PROFILE_API_PATH = {
  PROFILE: {
    CREATE: '/profile',
    GET: '/profile',
    DELETE: '/profile',
  },
};

export const SUB_PROFILE_API_PATH = {
  SUB_PROFILE: {
    CREATE: '/subprofiles',
    GET: '/subprofiles',
    DELETE: '/subprofiles',
  },
};


export const NOTES_API_PATH = {
  NOTES: {
    CREATE: '/finding',
    UPDATE: '/finding/{id}',
    GET_ALL_FINDINGS: '/finding/{profileId}/{subprofileId}?path=all&page=1&limit=10&attackProfile={attackProfile}',
    DELETE: '/finding/{id}',
    GET_FINDINGS_BY_TACTIC: '/finding/{profileId}/{subprofileId}?path={path}&page={page}&limit={limit}&attackProfile={attackProfile}',
    GET_FINDINGS_BY_TECHNIQUE: '/finding/{profileId}/{subprofileId}?path={path}&page={page}&limit={limit}&attackProfile={attackProfile}',
    GET_FINDINGS_BY_SUBTECHNIQUE: '/finding/{profileId}/{subprofileId}?path={path}&page={page}&limit={limit}&attackProfile={attackProfile}',
  },
};


export const MD_API_PATH = {
  MD: {
    CREATE: '/md',
    UPDATE: '/md/{id}',
    GET: '/md/{profileId}/{subprofileId}?pathName={pathName}',
  }
}


export const MITRE_API_PATH = {
  MITRE: {
    GET: '/mitre/attack/{profileName}',
    PUT: '/mitre/attack/{profileName}',
  }
}

export const ATLAS_API_PATH = {
  ATLAS: {
    GET: '/mitre/atlas/{profileName}',
    PUT: '/mitre/atlas/{profileName}',
  }
}



export const ANALYTICS_API_PATH = {
  ANALYTICS: {
    GET: '/analytics/dashboard/{profileId}',
  }
}


export const C2_FRAMEWORK_API_PATH = {
  C2_FRAMEWORK: {
    GET: '/c2/frameworks?profileId={profileId}',
    POST: '/c2/frameworks/initialize',
    CREATE: '/c2/frameworks',
    DELETE: '/c2/frameworks/{frameworkId}?profileId={profileId}&subprofileId={subprofileId}',
    
  },
  C2_NODES: {
    GET: '/c2/nodes?profileId={profileId}&frameworkId={frameworkId}&originIp={originIp}',
    POST: '/c2/nodes',
  },
  C2_ORIGINS: {
    GET: '/c2/origins?profileId={profileId}&frameworkId={frameworkId}',
  },
  C2_STATISTICS: {
    GET: '/c2/statistics?profileId={profileId}&frameworkId={frameworkId}',
  },
}


export const SYSTEM_API_PATH = {
  SYSTEM: {
    GET_SYSTEM_LOGS: '/system-logs',
  },
}