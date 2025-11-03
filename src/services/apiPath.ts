export const API_BASE_URL = 'http://localhost:3000';
// export const API_BASE_URL = 'http://192.168.23.167:3000';

export const PROFILE_API_PATH = {
    PROFILE: {
            CREATE: '/api/profiles/profile',
            GET: '/api/profiles/profile',
            HISTORY: '/api/profiles/profile/history',
            DELETE: '/api/profiles/profile',
            CREATE_SUB_PROFILE: '/api/profiles/profile/subprofile', 
            GET_SUB_PROFILE: '/api/profiles/profile/subprofile',
            DELETE_SUB_PROFILE: '/api/profiles/profile/subprofile', 
    }
}   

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


