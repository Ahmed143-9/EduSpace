export const ROUTES = {
  // Public routes
  HOME: '/',
  ABOUT: '/about',
  CONTACT: '/contact',
  COURSES: '/courses',
  COURSE_DETAIL: '/courses/:id',
  LIBRARY: '/library',
  LIBRARY_ITEM: '/library/:id',
  LOGIN: '/login',
  REGISTER: '/register',
  FORGOT_PASSWORD: '/forgot-password',
  RESET_PASSWORD: '/reset-password',
  
  // Dashboard routes
  DASHBOARD: '/dashboard',
  DASHBOARD_HOME: '/dashboard/home',
  DASHBOARD_PROFILE: '/dashboard/profile',
  DASHBOARD_SETTINGS: '/dashboard/settings',
  
  // Admin routes
  ADMIN: '/admin',
  ADMIN_DASHBOARD: '/admin/dashboard',
  ADMIN_USERS: '/admin/users',
  ADMIN_COURSES: '/admin/courses',
  ADMIN_LIBRARY: '/admin/library',
  ADMIN_EXAMS: '/admin/exams',
  ADMIN_PAYMENTS: '/admin/payments',
  
  // Teacher routes
  TEACHER: '/teacher',
  TEACHER_DASHBOARD: '/teacher/dashboard',
  TEACHER_COURSES: '/teacher/courses',
  TEACHER_EXAMS: '/teacher/exams',
  TEACHER_STUDENTS: '/teacher/students',
  
  // Student routes
  STUDENT: '/student',
  STUDENT_DASHBOARD: '/student/dashboard',
  STUDENT_COURSES: '/student/courses',
  STUDENT_EXAMS: '/student/exams',
  STUDENT_LIBRARY: '/student/library',
  STUDENT_PROGRESS: '/student/progress',
  
  // Payment routes
  PAYMENT: '/payment',
  PAYMENT_METHODS: '/payment/methods',
  PAYMENT_HISTORY: '/payment/history',
  CART: '/cart',
  
  // Exam routes
  EXAM_PORTAL: '/exam',
  EXAM_LIST: '/exam/list',
  EXAM_TAKE: '/exam/:id/take',
  EXAM_RESULT: '/exam/:id/result',
  
  // Subscription routes
  SUBSCRIPTION: '/subscription',
  SUBSCRIPTION_PLANS: '/subscription/plans',
  SUBSCRIPTION_CHECKOUT: '/subscription/checkout',
  
  // Notice board
  NOTICE_BOARD: '/notices',
  NOTICE_DETAIL: '/notices/:id',
};

export default ROUTES;