<script setup lang="ts">
import { useStudentProfile } from '@/pages/apps/user/list/useStudents'; // استيراد تابع ملف الطالب
import { useRoute } from 'vue-router';

// مكونات الواجهة
import StudentBioPanel from '@/pages/apps/user/list/StudentBioPanel.vue'; // تأكد من أن اسم الملف صحيح
import EnrolledCourses from '../list/EnrolledCourses.vue'; // استيراد المكون الجديد للدورات

const route = useRoute()
const userTab = ref(null)
const tabs = [
  { icon: 'bx-book-content', title: 'Enrolled Courses' },
]

// استخدام تابع جلب بيانات الطالب مع دالة التحديث
const { studentData, enrolledCourses, isLoading, error } = useStudentProfile(route.params.id as string)
</script>

<template>
  <div>
    <VAlert
      v-if="isLoading"
      type="info"
      class="mb-4"
    >
      Loading student profile...
    </VAlert>
    <VAlert
      v-if="error"
      type="error"
      class="mb-4"
    >
      Could not load student data. Please try again later.
    </VAlert>
    
    <VRow v-if="studentData">
      <!-- العمود الأول: معلومات الطالب -->
      <VCol
        cols="12"
        md="5"
        lg="4"
      >
        <StudentBioPanel
          :user-data="studentData"
        />
      </VCol>

      <!-- العمود الثاني: الدورات المسجلة -->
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
            <EnrolledCourses :courses="enrolledCourses" />
          </VWindowItem>
        </VWindow>
      </VCol>
    </VRow>
  </div>
</template>
