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
    CREATE: '/notes',
    UPDATE: '/notes/{id}',
    GET_ALL_NOTES: '/notes/{profileId}/{subprofileId}?path_name={path_name}&page={page}&limit={limit}',
    DELETE: '/notes/{id}',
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