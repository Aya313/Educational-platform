<script setup lang="ts">
import { useTeacherProfile } from '@/pages/apps/user/list/useUsers'
import { useRoute } from 'vue-router'

// مكونات الواجهة
import UserBioPanel2 from '@/pages/apps/user/list/UserBioPanel2.vue'
import TaughtCourse from '../list/TaughtCourse.vue'
const route = useRoute()
const userTab = ref(null)
const tabs = [
  { icon: 'bx-user-detail', title: 'Account' },
]

const { teacherData, courses, isLoading, error , updateTeacher} = useTeacherProfile(route.params.id as string)
</script>

<template>
  <div>
    <VAlert v-if="isLoading" type="info" class="mb-4">
      Loading teacher profile...
    </VAlert>
    <VAlert v-if="error" type="error" class="mb-4">
      Could not load teacher data. Please try again later.
    </VAlert>
    
    <VRow v-if="teacherData">
      <VCol
        cols="12"
        md="5"
        lg="4"
      >
        <UserBioPanel2 :user-data="teacherData"
         :on-update="updateTeacher"  />
      </VCol>

      <VCol
        cols="12"
        md="7"
        lg="8"
      >
        <VTabs
          v-model="userTab"
          class="v-tabs-pill"
        >
          <VTab
            v-for="tab in tabs"
            :key="tab.icon"
          >
            <VIcon
              :size="18"
              :icon="tab.icon"
              class="me-1"
            />
            <span>{{ tab.title }}</span>
          </VTab>
        </VTabs>

        <VWindow
          v-model="userTab"
          class="mt-6 disable-tab-transition"
          :touch="false"
        >
          <VWindowItem>
            <!-- تمرير بيانات الدورات الجاهزة للمكون الفرعي -->
            <TaughtCourse :courses="courses" />
          </VWindowItem>
        </VWindow>
      </VCol>
    </VRow>
  </div>
</template>
