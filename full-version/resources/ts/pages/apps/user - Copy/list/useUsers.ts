import type { NewUserPayload, TaughtCourse, TeacherProfile, UpdateTeacherPayload, UserProperties } from '@/pages/apps/user/list/type';
import { computed, ref } from 'vue'

const TEACHERS_API_URL = 'https://credits-management.website/svi/api/admin/teachers'

/**
 * Composable for managing everything related to teachers (fetching, adding, deleting, status).
 */
export function useUsers() {
  // --- State ---
  const searchQuery = ref('')
  const itemsPerPage = ref(10)
  const page = ref(1)
  const sortBy = ref()
  const orderBy = ref()
  
  // --- API Fetching ---
  const { data: usersData, execute: fetchUsers } = useApi<any>(createUrl(TEACHERS_API_URL, {
    query: {
      q: searchQuery,
      itemsPerPage,
      page,
      sortBy,
      orderBy,
    },
  }))

  // --- Computed Data ---
  const users = computed((): UserProperties[] => usersData.value?.data?.data ?? [])
  const totalUsers = computed(() => usersData.value?.data?.total ?? 0)

  // --- Helpers ---
  const resolveUserStatusVariant = (stat: boolean) => (stat ? 'success' : 'error')

  const updateOptions = (options: any) => {
    sortBy.value = options.sortBy[0]?.key
    orderBy.value = options.sortBy[0]?.order
  }
  
  // --- Actions ---

  /**
   * Adds a new teacher.
   * @param userData The new teacher's data.
   */
  const addNewUser = async (userData: NewUserPayload) => {
    try {
      const body = new URLSearchParams()
      Object.entries(userData).forEach(([key, value]) => {
        body.append(key, String(value))
      })

      await $backend_api(TEACHERS_API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body,
      })

      await fetchUsers() // Refetch data to show the new teacher
    } catch (error: any) {
      console.error('Error adding new user:', error)
      // In a real application, a better notification system should be used instead of alert
      alert('Failed to add new teacher. Check console for details.')
    }
  }
  
  /**
   * Deletes a teacher.
   * @param id The ID of the teacher to be deleted.
   */
  const deleteUser = async (id: number) => {
    try {
      await $backend_api(`${TEACHERS_API_URL}/${id}`, {
        method: 'DELETE',
      })
      await fetchUsers() // Refetch data to update the list
    } catch (error) {
      console.error('Error deleting user:', error)
      alert('Failed to delete teacher.')
    }
  }

  // --- Return everything the component needs ---
  return {
    // State
    searchQuery,
    itemsPerPage,
    page,
    
    // Computed Data
    users,
    totalUsers,

    // Functions
    fetchUsers,
    addNewUser,
    deleteUser,
    updateOptions,
    resolveUserStatusVariant,
  }
}
/**
 * Composable to fetch and display a specific teacher's profile with their courses.
 * @param teacherId The ID of the teacher.
 */
export function useTeacherProfile(teacherId: string | number) {
  
  // 1. Fetch data from the single endpoint
  const { data: profileResponse, error, isFetching: isLoading ,  execute: fetchProfile } = useApi<any>(`https://credits-management.website/svi/api/admin/teachers/${teacherId}`)

  // 2. Process teacher data and prepare it for display
  const teacherData = computed((): TeacherProfile | null => {
    const teacher = profileResponse.value?.data?.teacher
    if (!teacher) return null

    // Add helper properties to facilitate binding in the template
    return {
      ...teacher,
      contact: teacher.phone_number, 
      username: teacher.username || '', // Unify the property name to avoid many modifications in the template
    }
  })

  // 3. Extract the list of courses as is
  const courses = computed((): TaughtCourse[] => {
    return profileResponse.value?.data?.courses_taught ?? []
  }) 

 /**
   * Function to update teacher's data.
   * @param payload The new data for the teacher.
   */
  const updateTeacher = async (payload: UpdateTeacherPayload) => {
    try {
      // The API requires x-www-form-urlencoded data
      const body = new URLSearchParams()
      Object.entries(payload).forEach(([key, value]) => {
        body.append(key, String(value))
      })
      
      // Call the API using PUT
      await $backend_api(`https://credits-management.website/svi/api/admin/teachers/${teacherId}`, {
        method: 'PUT',
        body: body,
      })

      // 3. ✨ Most important step: Refetch the profile data to automatically update the UI ✨
      await fetchProfile()
      
    } catch (e) {
      console.error("Failed to update teacher:", e)
      throw e // Throw the error up to be handled in the UI
    }
  }

  // 4. Return the data and states needed by the component
  return {
    teacherData,
    courses,
    isLoading,
    error,
    updateTeacher
  }
}
