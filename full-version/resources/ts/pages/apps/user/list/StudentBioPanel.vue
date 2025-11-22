<script setup lang="ts">
import type { StudentProfile } from '@/pages/apps/user/list/typeStudents';
const props = defineProps<{
  userData: StudentProfile
}>()

const isUserInfoEditDialogVisible = ref(false)
const avatarText = (name: string) => {
  if (!name) return ''
  const [firstName, lastName] = name.split(' ')
  return firstName && lastName ? `${firstName[0]}${lastName[0]}` : firstName[0]
}
</script>

<template>
  <VCard v-if="props.userData">
    <VCardText class="text-center pt-12">
      <!-- Avatar -->
      <VAvatar
        rounded
        :size="120"
        color="primary"
        variant="tonal"
      >
        <span class="text-5xl font-weight-medium">
          {{ avatarText(props.userData.full_name) }}
        </span>
      </VAvatar>

      <!-- اسم الطالب -->
      <h5 class="text-h5 mt-4">
        {{ props.userData.full_name }}
      </h5>
      <p class="text-sm text-disabled">
        @{{ props.userData.username }}
      </p>
    </VCardText>

    <VCardText>
      <!-- تفاصيل الطالب -->
      <h5 class="text-h5">
        Details
      </h5>
      <VDivider class="my-4" />
      <VList class="card-list mt-2">
        <VListItem>
          <VListItemTitle>
            <h6 class="text-h6">
              Email:
              <span class="text-body-1 d-inline-block ml-1">
                {{ props.userData.email }}
              </span>
            </h6>
          </VListItemTitle>
        </VListItem>

        <VListItem>
          <VListItemTitle>
            <h6 class="text-h6">
              Status:
              <VChip
                size="small"
                :color="props.userData.is_active ? 'success' : 'error'"
                class="text-capitalize ml-2"
              >
                {{ props.userData.is_active ? 'Active' : 'Inactive' }}
              </VChip>
            </h6>
          </VListItemTitle>
        </VListItem>

        <VListItem>
          <VListItemTitle>
            <h6 class="text-h6">
              Role:
              <span class="d-inline-block text-capitalize text-body-1 ml-1">
                {{ props.userData.role }}
              </span>
            </h6>
          </VListItemTitle>
        </VListItem>

        <VListItem>
          <VListItemTitle>
            <h6 class="text-h6">
              Phone Number:
              <span class="d-inline-block text-body-1 ml-1">
                {{ props.userData.contact }}
              </span>
            </h6>
          </VListItemTitle>
        </VListItem>
      </VList>
    </VCardText>

    <!-- أزرار الإجراءات -->
    <VCardText class="d-flex justify-center gap-x-4">
    
    </VCardText>
  </VCard>

</template>

<style lang="scss" scoped>
.card-list {
  --v-card-list-gap: 0.5rem;
}
</style>
