// pages/routes.ts
export const ROUTES = {
  auth: {
    signIn: '/sign-in',
    signUp: '/sign-up',
  },
  dashboard: '/dashboard',
  courses: {
    list: '/courses',
    byId: (courseId: string) => `/courses/${courseId}`,
  },
  learn: {
    course: (courseId: string) => `/learn/${courseId}`,
    chapter: (courseId: string, chapterId: string) => `/learn/${courseId}/${chapterId}`,
  },
  admin: {
    courses: {
      list: '/admin/courses',
      byId: (courseId: string) => `/admin/courses/${courseId}`,
    },
    chapters: {
      byId: (courseId: string, chapterId: string) =>
        `/admin/courses/${courseId}/chapters/${chapterId}`,
    },
  },
} as const;
