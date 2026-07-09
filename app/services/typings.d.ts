// ─── Pagination ────────────────────────────────────────────────
export interface IFilterOptions {
  current: number;
  pageSize: number;
}

export interface IPaginatedResponse<T> {
  message: string | null;
  data: T;
  total: number;
  succeeded: boolean;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
  current: number;
  pageSize: number;
}

// ─── User ───────────────────────────────────────────────────────
export interface IUser {
  id: string;
  name: string;
  userName: string;
  email: string;
  phoneNumber: string;
  avatar: string;
  bio?: string;
  website?: string;
  roles: string[];
}

// ─── Course ─────────────────────────────────────────────────────
export interface ICourseListItem {
  id: number;
  title: string;
  slug: string;
  thumbnail: string;
  price: number;
  salePrice?: number;
  instructorName: string;
  instructorAvatar?: string;
  categoryName: string;
  averageRating: number;
  reviewCount: number;
  enrollmentCount: number;
  level: number; // 0=Beginner,1=Intermediate,2=Advanced
  duration: number; // total seconds
}

export interface ICourseDetail extends ICourseListItem {
  description: string;
  content: string;
  previewVideo?: string;
  instructorId: string;
  instructorBio?: string;
  language: string;
  chapters: IChapter[];
  isEnrolled?: boolean;
}

export interface IChapter {
  id: number;
  title: string;
  sortOrder: number;
  lessons: ILesson[];
}

export interface ILesson {
  id: number;
  title: string;
  duration: number;
  isFree: boolean;
  type: number; // 0=Video,1=Text,2=Quiz
  sortOrder: number;
  videoUrl?: string;
  content?: string;
}

// ─── Category ───────────────────────────────────────────────────
export interface ICategory {
  id: number;
  name: string;
  slug: string;
  icon?: string;
  courseCount: number;
}

// ─── Enrollment ─────────────────────────────────────────────────
export interface IEnrollment {
  id: number;
  courseId: number;
  courseTitle: string;
  courseThumbnail: string;
  enrolledDate: string;
  status: number;
  progress: number;
}

// ─── Review ─────────────────────────────────────────────────────
export interface IReview {
  id: number;
  courseId: number;
  userId: string;
  userName: string;
  userAvatar?: string;
  rating: number;
  content: string;
  createdDate: string;
}

// ─── Order ──────────────────────────────────────────────────────
export interface IOrder {
  id: number;
  totalAmount: number;
  discountAmount: number;
  couponCode?: string;
  status: number;
  paymentMethod?: string;
  createdDate: string;
  items: IOrderItem[];
}

export interface IOrderItem {
  id: number;
  courseId: number;
  courseTitle: string;
  courseThumbnail: string;
  price: number;
}

// ─── Article / Blog ─────────────────────────────────────────────
export interface IArticleListItem {
  id: string;
  title: string;
  slug: string;
  thumbnail: string;
  description?: string;
  viewCount: number;
  createdDate: string;
  createdBy: string;
}

export interface IArticle extends IArticleListItem {
  content: string;
}

// ─── Register ───────────────────────────────────────────────────
export interface IStudentRegister {
  name: string;
  email: string;
  phoneNumber: string;
  username: string;
  password: string;
  confirmPassword: string;
  gender?: boolean;
  dateOfBirth?: string;
}

export interface IInstructorRegister extends IStudentRegister {
  bio: string;
  website?: string;
}
