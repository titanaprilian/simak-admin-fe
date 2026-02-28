export const API_URL = process.env.NEXT_PUBLIC_API_URL;

export const API_ENDPOINTS = {
  AUTH: {
    LOGIN: `${API_URL}/auth/login`,
    LOGINID: `${API_URL}/auth/login-id`,
    LOGOUT: `${API_URL}/auth/logout`,
    ME: `${API_URL}/auth/me`,
    REFRESH: `${API_URL}/auth/refresh`,
    LOGOUT_ALL: `${API_URL}/auth/logout/all`,
  },
  USERS: {
    LIST: `${API_URL}/users`,
    OPTIONS: `${API_URL}/users/options`,
    CREATE: `${API_URL}/users`,
    GET_BY_ID: (id: string) => `${API_URL}/users/${id}`,
    UPDATE: (id: string) => `${API_URL}/users/${id}`,
    DELETE: (id: string) => `${API_URL}/users/${id}`,
  },
  RBAC: {
    ROLES_OPTIONS: `${API_URL}/rbac/roles/options`,
    ROLES_LIST: `${API_URL}/rbac/roles`,
    ROLES_GET_BY_ID: (id: string) => `${API_URL}/rbac/roles/${id}`,
    ROLES_CREATE: `${API_URL}/rbac/roles`,
    ROLES_UPDATE: (id: string) => `${API_URL}/rbac/roles/${id}`,
    ROLES_DELETE: (id: string) => `${API_URL}/rbac/roles/${id}`,
    ROLES_ME: `${API_URL}/rbac/roles/me`,
    FEATURES: `${API_URL}/rbac/features`,
  },
  FACULTIES: {
    LIST: `${API_URL}/faculties`,
    OPTIONS: `${API_URL}/faculties/options`,
    CREATE: `${API_URL}/faculties`,
    GET_BY_ID: (id: string) => `${API_URL}/faculties/${id}`,
    UPDATE: (id: string) => `${API_URL}/faculties/${id}`,
    DELETE: (id: string) => `${API_URL}/faculties/${id}`,
  },
  STUDY_PROGRAMS: {
    LIST: `${API_URL}/study-programs`,
    OPTIONS: `${API_URL}/study-programs/options`,
    CREATE: `${API_URL}/study-programs`,
    GET_BY_ID: (id: string) => `${API_URL}/study-programs/${id}`,
    UPDATE: (id: string) => `${API_URL}/study-programs/${id}`,
    DELETE: (id: string) => `${API_URL}/study-programs/${id}`,
  },
  EDUCATIONAL_PROGRAMS: {
    OPTIONS: `${API_URL}/educational-programs/options`,
  },
  LECTURERS: {
    LIST: `${API_URL}/user-lecturers`,
    CREATE: `${API_URL}/user-lecturers`,
    GET_BY_ID: (id: string) => `${API_URL}/user-lecturers/${id}`,
    UPDATE: (id: string) => `${API_URL}/user-lecturers/${id}`,
    DELETE: (id: string) => `${API_URL}/user-lecturers/${id}`,
  },
  USER_STUDENTS: {
    LIST: `${API_URL}/user-students`,
    GET_BY_ID: (id: string) => `${API_URL}/user-students/${id}`,
    CREATE: `${API_URL}/user-students`,
    UPDATE: (id: string) => `${API_URL}/user-students/${id}`,
    DELETE: (id: string) => `${API_URL}/user-students/${id}`,
  },
  USER_LECTURERS: {
    CREATE: `${API_URL}/user-lecturers`,
  },
  DASHBOARD: {
    LIST: `${API_URL}/dashboard`,
  },
  POSITIONS: {
    LIST: `${API_URL}/positions`,
    CREATE: `${API_URL}/positions`,
    GET_BY_ID: (id: string) => `${API_URL}/positions/${id}`,
    UPDATE: (id: string) => `${API_URL}/positions/${id}`,
    DELETE: (id: string) => `${API_URL}/positions/${id}`,
  },
};
