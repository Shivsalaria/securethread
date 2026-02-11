const PREFIX = '/aiatlas';

export const AI_REDTEAMING_API_PATH = {
  CONFIG: {
    BASE: `${PREFIX}/config`,
    DETAIL: `${PREFIX}/config/{name}`,
  },
  HTTP_CONFIG: {
    BASE: `${PREFIX}/http-config`,
    DETAIL: `${PREFIX}/http-config/{name}`,
  },
  SCAN: {
    BASE: `${PREFIX}/scan`,
    DETAIL: `${PREFIX}/scan/{id}`,
    START: `${PREFIX}/scan/start`,
  },
};