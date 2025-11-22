<script setup lang="ts">
import AddNewTeacherDrawer from '@/pages/apps/user/list/AddNewTeacherDrawer.vue'
import { useUsers } from '@/pages/apps/user/list/useUsers'
import { headers } from '@/pages/apps/user/list/userTable'
import { ref } from 'vue'

const {
  users,
  totalUsers,
  searchQuery,
  itemsPerPage,
  page,
  updateOptions,
  addNewUser,
  deleteUser,
  resolveUserStatusVariant,
} = useUsers()

const isAddNewUserDrawerVisible = ref(false)
const selectedRows = ref<number[]>([]) 

const widgetData = ref([
  { title: 'Session', value: '21,459', change: 29, desc: 'Total Teachers', icon: 'bx-group', iconColor: 'primary' },
  { title: 'Active Teachers', value: '19,860', change: -14, desc: 'Last Week Analytics', icon: 'bx-user-check', iconColor: 'success' },
  { title: 'Pending Teachers', value: '237', change: 42, desc: 'Last Week Analytics', icon: 'bx-user-voice', iconColor: 'warning' },
])

const prefixWithPlus = (n: number) => n > 0 ? `+${n}` : n
</script>

<template>
  <section>
    <!-- 👉 Widgets -->
    <div class="d-flex mb-6">
      <VRow>
        <template
          v-for="(data, id) in widgetData"
          :key="id"
        >
          <VCol
            cols="12"
            md="4"
            sm="6"
          >
            <VCard>
              <VCardText>
                <div class="d-flex justify-space-between">
                  <div class="d-flex flex-column gap-y-1">
                    <div class="text-body-1 text-high-emphasis">
                      {{ data.title }}
                    </div>
                    <div class="d-flex gap-x-2 align-center">
                      <h4 class="text-h4">
                        {{ data.value }}
                      </h4>
                      <div
                        class="text-base"
                        :class="data.change > 0 ? 'text-success' : 'text-error'"
                      >
                        ({{ prefixWithPlus(data.change) }}%)
                      </div>
                    </div>
                    <div class="text-sm">
                      {{ data.desc }}
                    </div>
                  </div>
                  <VAvatar
                    :color="data.iconColor"
                    variant="tonal"
                    rounded
                    size="40"
                  >
                    <VIcon
                      :icon="data.icon"
                      size="24"
                    />
                  </VAvatar>
                </div>
              </VCardText>
            </VCard>
          </VCol>
        </template>
      </VRow>
    </div>

    <!-- 👉 بطاقة جدول المدرسين -->
    <VCard>
      <VCardText class="d-flex flex-wrap gap-4">
        <!-- عدد العناصر في الصفحة -->
        <div class="me-3 d-flex gap-3">
          <AppSelect
            :model-value="itemsPerPage"
            :items="[
              { value: 10, title: '10' },
              { value: 25, title: '25' },
              { value: 50, title: '50' },
              { value: 100, title: '100' },
              { value: -1, title: 'All' },
            ]"
            style="inline-size: 6.25rem;"
            @update:model-value="itemsPerPage = parseInt($event, 10)"
          />
        </div>
        <VSpacer />

        <div class="app-user-search-filter d-flex align-center flex-wrap gap-4">
         
          <!-- 👉 زر إضافة مدرس جديد -->
          <VBtn
            prepend-icon="bx-plus"
            @click="isAddNewUserDrawerVisible = true"
          >
            Add New Teacher
          </VBtn>
        </div>
      </VCardText>

      <VDivider />

      <!-- SECTION: جدول البيانات -->
      <VDataTableServer
        v-model:items-per-page="itemsPerPage"
        v-model:page="page"
        v-model="selectedRows"
        :items="users"
        :items-length="totalUsers"
        :headers="headers"
        item-value="user_id"
        class="text-no-wrap"
        @update:options="updateOptions"
      >
        <!-- عرض معلومات المدرس -->
        <template #item.user="{ item }">
          <div class="d-flex align-center gap-x-4">
            <VAvatar
              size="36"
              variant="tonal"
              color="primary"
            >
              <VIcon icon="bx-user" />
            </VAvatar>
            <div class="d-flex flex-column">
              <h6 class="text-base">
                <RouterLink
                  :to="{ name: 'apps-user-view-id', params: { id: item.user_id } }"
                  class="font-weight-medium text-link"
                >
                  {{ item.full_name }}
                </RouterLink>
              </h6>
              <div class="text-sm text-disabled">
                {{ item.email }}
              </div>
            </div>
          </div>
        </template>

        <!-- عرض حالة المدرس -->
        <template #item.status="{ item }">
          <VChip
            :color="resolveUserStatusVariant(item.is_active)"
            size="small"
            label
            class="text-capitalize"
          >
            {{ item.is_active ? 'Active' : 'Inactive' }}
          </VChip>
        </template>

        <!-- عرض أزرار الإجراءات -->
        <template #item.actions="{ item }">
          <IconBtn @click="deleteUser(item.user_id)">
            <VIcon icon="bx-trash" />
          </IconBtn>
          <VBtn
            icon
            variant="text"
            size="small"
            color="medium-emphasis"
          >
            <VIcon icon="bx-dots-vertical-rounded" />
            <VMenu activator="parent">
              <VList>
                <VListItem :to="{ name: 'apps-user-view-id', params: { id: item.user_id } }">
                  <template #prepend>
                    <VIcon icon="bx-show" />
                  </template>
                  <VListItemTitle>View</VListItemTitle>
                </VListItem>
              
              </VList>
            </VMenu>
          </VBtn>
        </template>

        <!-- ترقيم الصفحات -->
        <template #bottom>
          <TablePagination
            v-model:page="page"
            :items-per-page="itemsPerPage"
            :total-items="totalUsers"
          />
        </template>
      </VDataTableServer>
      <!-- !SECTION -->
    </VCard>

    <!-- 👉 مكون إضافة مدرس جديد -->
    <AddNewTeacherDrawer
      v-model:is-drawer-open="isAddNewUserDrawerVisible"
      @data="addNewUser"
    />
  </section>
</template>
