<script setup lang="ts">
import type { TeacherProfile ,  UpdateTeacherPayload } from '@/pages/apps/user/list/type';
import UserInfoEditDialog2 from './UserInfoEditDialog2.vue';
const props = defineProps<{
  userData: TeacherProfile
    onUpdate: (payload: UpdateTeacherPayload) => Promise<void>

}>()

const isUserInfoEditDialogVisible = ref(false)
</script>

<template>
  <VCard v-if="props.userData">
    <VCardText class="text-center pt-12">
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

      <h5 class="text-h5 mt-4">
        {{ props.userData.full_name }}
      </h5>
    </VCardText>

    <VCardText>  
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
    
    <VCardText class="d-flex justify-center gap-x-4">
    <VBtn
        variant="elevated"
        @click="isUserInfoEditDialogVisible = true"
      >
        Edit
      </VBtn>
    </VCardText>
  </VCard>
   <UserInfoEditDialog2
    v-if="props.userData"
    v-model:is-dialog-visible="isUserInfoEditDialogVisible"
    :user-data="props.userData"
     :on-update="props.onUpdate"
  />
</template>

<style lang="scss" scoped>
.card-list { --v-card-list-gap: 0.5rem; }
</style>
