// @/pages/apps/user/list/EnrolledCourses.vue

<script setup lang="ts">
import type { EnrolledCourse } from './type';

interface Props {
  courses: EnrolledCourse[]
}

const props = defineProps<Props>()
</script>

<template>
  <VCard title="Enrolled Courses">
    <VCardText v-if="props.courses.length === 0">
      This student is not enrolled in any courses.
    </VCardText>

    <div v-else class="grid-card">
      <VCard
        v-for="course in props.courses"
        :key="course.course_id"
        border
        flat
      >
        <VCardItem>
          <template #prepend>
            <VAvatar
              rounded
              color="primary"
              variant="tonal"
            >
              <VIcon icon="bx-book-open" />
            </VAvatar>
          </template>
          <VCardTitle>{{ course.title }}</VCardTitle>
          <VCardSubtitle>{{ course.subject_name }}</VCardSubtitle>
        </VCardItem>

        <VCardText>
          <VList class="card-list">
            <VListItem>
              <VListItemTitle>Grade Level</VListItemTitle>
              <template #append>
                <VChip
                  label
                  color="primary"
                  size="small"
                >
                  {{ course.grade_level }}
                </VChip>
              </template>
            </VListItem>

            <VListItem>
              <VListItemTitle>Activation Code</VListItemTitle>
              <template #append>
                <VChip
                  label
                  color="secondary"
                  size="small"
                >
                  {{ course.activated_via_code }}
                </VChip>
              </template>
            </VListItem>

            <VListItem>
              <VListItemTitle>Activation Type</VListItemTitle>
              <template #append>
                <VChip
                  label
                  color="info"
                  size="small"
                >
                  {{ course.activation_type }}
                </VChip>
              </template>
            </VListItem>
          </VList>
        </VCardText>
      </VCard>
    </div>
  </VCard>
</template>

<style lang="scss" scoped>
.grid-card {
  display: grid;
  padding: 1rem;
  gap: 1rem;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
}

.card-list {
  --v-card-list-padding: 0;
}
</style>
