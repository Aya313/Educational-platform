<script lang="ts" setup>
const props = defineProps<{ courses: Course[] }>()
const courses = ref<Course[]>(props.courses)

// Project Table Header
const projectTableHeaders = [
  { title: 'Course', key: 'project' },
  { title: 'Students', key: 'team' },
  { title: 'PROGRESS', key: 'progress' },
  { title: 'Action', key: 'Action', sortable: false },
]
const courseHeaders = [
  { title: 'COURSE', key: 'title' },
  { title: 'SUBJECT', key: 'subject_name' },
  { title: 'GRADE LEVEL', key: 'grade_level' },
  { title: 'STATUS', key: 'is_published' },
  { title: 'ACTIONS', key: 'actions', sortable: false }
]
const search = ref('')
interface Course {
  course_id: number
  title: string
  subject_name: string
  grade_level: string
  is_published: boolean
  progress?: number // 
}
const options = ref({ itemsPerPage: 5, page: 1 })
// const courses = [
//   {
//     course_id: 1,
//     title: 'Mathematics - Grade 9',
//     subject_name: 'Mathematics',
//     grade_level: '9th',
//     is_published: true,
//     teacher: 'Youssef Ibrahim',
//     students_enrolled: 42,
//     last_updated: '2023-10-15',
//     progress: 78, // نسبة إكمال المحتوى
//     lessons: [
//       { title: 'Algebra Basics', completed: true },
//       { title: 'Geometry Fundamentals', completed: true },
//       { title: 'Trigonometry Intro', completed: false }
//     ]
//   },
//   {
//     course_id: 2,
//     title: 'Arabic Language - Grade 9',
//     subject_name: 'Arabic',
//     grade_level: '9th',
//     is_published: true,
//     teacher: 'Ahmad Al-Hamad',
//     students_enrolled: 35,
//     last_updated: '2023-09-28',
//     progress: 62,
//     lessons: [
//       { title: 'Grammar Rules', completed: true },
//       { title: 'Poetry Analysis', completed: false }
//     ]
//   },
//   {
//     course_id: 3,
//     title: 'Physics - Grade 12',
//     subject_name: 'Physics',
//     grade_level: '12th',
//     is_published: false,
//     teacher: 'Youssef Ibrahim',
//     students_enrolled: 28,
//     last_updated: '2023-11-05',
//     progress: 25,
//     lessons: [
//       { title: 'Mechanics', completed: false }
//     ]
//   },
//   {
//     course_id: 4,
//     title: 'Chemistry - Grade 10',
//     subject_name: 'Chemistry',
//     grade_level: '10th',
//     is_published: true,
//     teacher: 'Lina Karam',
//     students_enrolled: 39,
//     last_updated: '2023-10-30',
//     progress: 92,
//     lessons: [
//       { title: 'Atomic Structure', completed: true },
//       { title: 'Chemical Bonds', completed: true }
//     ]
//   },
//   {
//     course_id: 5,
//     title: 'English Literature - Grade 11',
//     subject_name: 'English',
//     grade_level: '11th',
//     is_published: true,
//     teacher: 'Samira Nasr',
//     students_enrolled: 31,
//     last_updated: '2023-11-12',
//     progress: 45,
//     lessons: [
//       { title: 'Shakespeare Study', completed: false }
//     ]
//   }
// ]

const getSubjectColor = (subject: string) => {
  const colors: Record<string, string> = {
    'Mathematics': 'primary',
    'Arabic': 'success',
    'Physics': 'error',
    'Chemistry': 'warning',
    'English': 'info'
  }
  return colors[subject] || 'secondary'
}

const getSubjectIcon = (subject: string) => {
  const icons: Record<string, string> = {
    'Mathematics': 'bx-math',
    'Arabic': 'bx-book',
    'Physics': 'bx-atom',
    'Chemistry': 'bx-test-tube',
    'English': 'bx-font'
  }
  return icons[subject] || 'bx-bookmark'
}
const moreList = [
  { title: 'Download', value: 'Download' },
  { title: 'Delete', value: 'Delete' },
  { title: 'View', value: 'View' },
]
</script>

<template>
  <VRow>
    <VCol cols="12">
      <VCard title="Courses List">
        <VCardItem class="pt-0">
          <div class="d-flex justify-space-between align-center flex-wrap gap-4">
            <AppSelect
              :model-value="options.itemsPerPage"
              :items="[
                { value: 5, title: '5' },
                { value: 10, title: '10' },
                { value: 25, title: '25' },
                { value: -1, title: 'All' },
              ]"
              style="inline-size: 5rem;"
              @update:model-value="options.itemsPerPage = parseInt($event, 10)"
            />
            <div style="inline-size: 250px;">
              <AppTextField
                v-model="search"
                placeholder="course Search"
              />
            </div>
          </div>
        </VCardItem>
        <VDivider />
        <!-- 👉 User Project List Table -->

       <!-- SECTION Courses Table -->
<VDataTable
  v-model:page="options.page"
  :headers="courseHeaders"
  :items-per-page="options.itemsPerPage"
  :items="courses"
  item-value="course_id"
  hide-default-footer
  :search="search"
  class="text-no-wrap"
>
  <!-- Course Title -->
  <template #item.title="{ item }">
    <div class="d-flex align-center gap-x-3">
      <VAvatar
        :size="34"
        :color="getSubjectColor(item.subject_name)"
        variant="tonal"
      >
        <VIcon :icon="getSubjectIcon(item.subject_name)" size="20" />
      </VAvatar>
      <div>
        <h6 class="text-h6 text-no-wrap">
          {{ item.title }}
        </h6>
        <div class="text-body-2">
          {{ item.subject_name }} • Grade {{ item.grade_level }}
        </div>
      </div>
    </div>
  </template>

  <!-- Pagination -->
  <template #bottom>
    <TablePagination
      v-model:page="options.page"
      :items-per-page="options.itemsPerPage"
      :total-items="courses.length"
    />
  </template>
</VDataTable>

        <!-- !SECTION -->
      </VCard>
    </VCol>
    <!-- <VCol cols="12">
      <UserInvoiceTable />
    </VCol> -->
  </VRow>
</template>
