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
        CREATE: '/api/profiles/profile/notes',
        UPDATE: '/api/profiles/profile/notes',
        DELETE: '/api/profiles/profile/notes',
        GET_BY_ID: '/api/profiles/profile/notes',
        ALL: '/api/profiles/profile/notes/all',
        CREATE_SUB_PROFILE_NOTES: '/api/profiles/profile/notes/subprofile',
        GET_SUB_PROFILE_NOTES: '/api/profiles/profile/notes/subprofile/all',
    }          
}   

export const MD_API_PATH = {
MD: {
    CREATE: '/api/profiles/profile/md',
    UPDATE: '/api/profiles/profile/md',
    GET: '/api/profiles/profile/md',
}          
}
   