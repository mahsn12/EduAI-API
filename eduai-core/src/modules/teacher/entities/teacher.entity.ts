export type TeacherStatus = 'active' | 'inactive';

export interface Teacher {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string | null;
  title: string | null;
  bio: string | null;
  avatarUrl: string | null;
  department: string | null;
  status: TeacherStatus;
  createdAt: string;
  updatedAt: string;
}
