// @/pages/apps/user/list/useStudents.ts

import type { StudentProfile, EnrolledCourse, StudentProperties } from '@/pages/apps/user/list/typeStudents';
import { computed, ref } from 'vue'

const STUDENTS_API_URL = 'https://credits-management.website/svi/api/admin/students'

/**
 * Composable لإدارة كل ما يتعلق بالطلاب (جلب، إضافة، حذف).
 */
export function useStudents() {
  // --- State ---
  const searchQuery = ref('')
  const itemsPerPage = ref(10)
  const page = ref(1)
  const sortBy = ref()
  const orderBy = ref()

  // --- API Fetching ---
  const { data: studentsData, execute: fetchStudents } = useApi<any>(createUrl(STUDENTS_API_URL, {
    query: {
      q: searchQuery,
      itemsPerPage,
      page,
      sortBy,
      orderBy,
    },
  }))

  // --- Computed Data ---
  const students = computed((): StudentProperties[] => studentsData.value?.data?.data ?? [])
  const totalStudents = computed(() => studentsData.value?.data?.total ?? 0)

  // --- Helpers ---
  const resolveUserStatusVariant = (stat: boolean) => (stat ? 'success' : 'error')

  const updateOptions = (options: any) => {
    sortBy.value = options.sortBy[0]?.key
    orderBy.value = options.sortBy[0]?.order
  }

  // --- Actions ---

  /**
   * حذف طالب.
   * @param id رقم معرف الطالب المراد حذفه.
   */
  const deleteStudent = async (id: number) => {
    try {
      await $backend_api(`${STUDENTS_API_URL}/${id}`, {
        method: 'DELETE',
      })
      await fetchStudents() // إعادة جلب البيانات لتحديث القائمة
    } catch (error) {
      console.error('Error deleting student:', error)
      alert('Failed to delete student.')
    }
  }

  // --- Return ---
  return {
    searchQuery,
    itemsPerPage,
    page,
    students,
    totalStudents,
    fetchStudents,
    deleteStudent,
    updateOptions,
    resolveUserStatusVariant,
  }
}

/**
 * Composable لجلب وعرض ملف طالب معين مع الدورات المسجل بها.
 * @param studentId رقم معرف الطالب.
 */
export function useStudentProfile(studentId: string | number) {
  // --- API Fetching ---
  const { data: profileResponse, error, isFetching: isLoading, execute: fetchProfile } = useApi<any>(`${STUDENTS_API_URL}/${studentId}`)

  // --- Computed Data ---
  const studentData = computed((): StudentProfile | null => {
    const student = profileResponse.value?.data?.student
    if (!student) return null

    return {
      ...student,
      contact: student.phone_number,
    }
  })

  const enrolledCourses = computed((): EnrolledCourse[] => {
    return profileResponse.value?.data?.enrolled_courses ?? []
  })

  // --- Return ---
  return {
    studentData,
    enrolledCourses,
    isLoading,
    error,
  }
}
