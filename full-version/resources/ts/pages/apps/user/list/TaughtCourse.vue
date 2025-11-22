<script lang="ts" setup>
import type { TaughtCourse } from '@/pages/apps/user/list/type';
const props = defineProps<{
  courses: TaughtCourse[]
}>()
const options = ref({ itemsPerPage: 5, page: 1 })
const courseHeaders = [
  { title: 'COURSE', key: 'title' },
  { title: 'SUBJECT', key: 'subject_name' },
  { title: 'GRADE LEVEL', key: 'grade_level' },
  { title: 'STATUS', key: 'is_published' },
]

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
</script>

<template>
  <VCard title="Courses List">
    <VCardItem class="pt-0">
      <div class="d-flex justify-space-between align-center flex-wrap gap-4">
        <AppSelect
          :model-value="options.itemsPerPage"
          :items="[{ value: 5, title: '5' }, { value: 10, title: '10' }, { value: -1, title: 'All' }]"
          style="inline-size: 5rem;"
          @update:model-value="options.itemsPerPage = parseInt($event, 10)"
        />
       
      </div>
    </VCardItem>
    <VDivider />

    <VDataTable
      v-model:page="options.page"
      :headers="courseHeaders"
      :items-per-page="options.itemsPerPage"
      :items="props.courses"
      item-value="course_id"
      hide-default-footer
      class="text-no-wrap"
    >
      <!-- Course -->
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
          </div>
        </div>
      </template>

      <!-- Status -->
      <template #item.is_published="{ item }">
        <VChip
          :color="item.is_published ? 'success' : 'warning'"
          size="small"
          label
        >
          {{ item.is_published ? 'Published' : 'Draft' }}
        </VChip>
      </template>
      
      <!-- Actions -->
      <template #item.actions>
        <IconBtn>
          <VIcon icon="bx-dots-vertical-rounded" />
        </IconBtn>
      </template>

      <!-- Pagination -->
      <template #bottom>
        <TablePagination
          v-model:page="options.page"
          :items-per-page="options.itemsPerPage"
          :total-items="props.courses.length"
        />
      </template>
    </VDataTable>
  </VCard>
</template>
