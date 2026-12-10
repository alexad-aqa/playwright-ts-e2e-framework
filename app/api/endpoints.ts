// api/endpoints.ts
export const API_ENDPOINTS = {
  auth: {
    signUp: '/api/auth/sign-up',
    signIn: '/api/auth/sign-in',
    signOut: '/api/auth/sign-out',
  },
  users: {
    byId: (userId: string) => `/api/users/${userId}`,
  },
  courses: {
    list: '/api/courses',
    byId: (courseId: string) => `/api/courses/${courseId}`,
    enroll: (courseId: string) => `/api/courses/${courseId}/enroll`,
    students: (courseId: string) => `/api/courses/${courseId}/students`,
  },
  chapters: {
    list: (courseId: string) => `/api/courses/${courseId}/chapters`,
    byId: (courseId: string, chapterId: string) => `/api/courses/${courseId}/chapters/${chapterId}`,
  },
  exercises: {
    list: (courseId: string, chapterId: string) =>
      `/api/courses/${courseId}/chapters/${chapterId}/exercises`,
    byId: (courseId: string, chapterId: string, exerciseId: string) =>
      `/api/courses/${courseId}/chapters/${chapterId}/exercises/${exerciseId}`,
  },
  reviews: {
    byHWId: (courseId: string, id: string) => `/api/courses/${courseId}/reviews/${id}`,
  },
  learn: {
    progress: (courseId: string, chapterId: string) =>
      `/api/courses/${courseId}/chapters/${chapterId}/progress`,
    homework: (courseId: string, chapterId: string) =>
      `/api/courses/${courseId}/chapters/${chapterId}/homework`,
    attempt: (courseId: string, chapterId: string, exerciseId: string) =>
      `/api/courses/${courseId}/chapters/${chapterId}/exercises/${exerciseId}/attempt`,
  },
} as const;
