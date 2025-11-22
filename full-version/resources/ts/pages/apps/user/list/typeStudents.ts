
// يمثل خصائص الطالب في جدول العرض الرئيسي
export interface StudentProperties {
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
// يمثل بيانات الملف الشخصي للطالب عند عرضه بشكل مفصل
export interface StudentProfile {
  user_id: number;
  username: string;
  full_name: string;
  email: string;
  phone_number: string;
  role: string;
  is_active: boolean;
  contact?: string; // خاصية مساعدة لتسهيل الربط في الواجهة
}

// يمثل بيانات الدورة التي سجل بها الطالب
export interface EnrolledCourse {
  course_id: number;
  title: string;
  subject_name: string;
  grade_level: string;
  activated_via_code: string;
  activation_type: string;
}

// البيانات المطلوبة عند تحديث معلومات الطالب
export interface UpdateStudentPayload {
  full_name: string;
  username: string;
  email: string;
  phone_number: string;
  is_active: number; // 1 for active, 0 for inactive
}
