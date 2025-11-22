export interface UserProperties {
  user_id: number;
  username: string;
  full_name: string;
  email: string;
  phone_number: string;
  role: string;
  is_active: boolean;
  is_profile_complete: boolean;
  created_at: string;
  updated_at: string;
  last_login_at: string | null;
}
export interface NewUserPayload {
  username: string;
  full_name: string;
  email: string;
  phone_number: string;
  is_active: number; 
  password: string;
  password_confirmation: string;
} 
export interface Course {
  id: number;
  name: string;
  subject: string;
  grade_level: string;
  status: 'active' | 'inactive' | 'pending'; // مثال على الحالات الممكنة
}
export interface TeacherProfile {
  user_id: number;
  username: string;
  full_name: string;
  email: string;
  phone_number: string;
  role: string;
  is_active: boolean;
  contact?: string; 
}
export interface TaughtCourse {
  course_id: number;
  teacher_id: string;
  title: string;
  subject_name: string;
  grade_level: string;
  is_published: boolean;
  created_at: string;
}
export interface UpdateTeacherPayload {
  full_name: string;
  username: string;
  email: string;
  phone_number: string;
  is_active: number; 
}
