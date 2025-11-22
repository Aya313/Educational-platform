<script setup lang="ts">
import { ref, watch } from 'vue'
import type { TeacherProfile, UpdateTeacherPayload } from '@/pages/apps/user/list/type'
interface Props {
  userData: TeacherProfile
  isDialogVisible: boolean
  onUpdate: (payload: UpdateTeacherPayload) => Promise<void>
}

interface Emit {
  (e: 'update:isDialogVisible', val: boolean): void
}

const props = defineProps<Props>()
const emit = defineEmits<Emit>()
const isLoading = ref(false)
const localUserData = ref<TeacherProfile>(JSON.parse(JSON.stringify(props.userData)))
watch(
  () => props.userData,
  () => {
    localUserData.value = JSON.parse(JSON.stringify(props.userData))
  },
  { deep: true },
)
const onFormSubmit = async () => {
  isLoading.value = true
  const payload: UpdateTeacherPayload = {
    full_name: localUserData.value.full_name,
    username: localUserData.value.username,
    email: localUserData.value.email,
    phone_number: localUserData.value.contact || '',
    is_active: localUserData.value.is_active ? 1 : 0, 
  }

  try {
    await props.onUpdate(payload)
    emit('update:isDialogVisible', false)
  }
  catch (error) {
    console.error('Failed to update teacher from dialog:', error)
  }
  finally {
    isLoading.value = false
  }
}

const onFormReset = () => {
  emit('update:isDialogVisible', false)
}
</script>

<template>
  <VDialog
    :width="$vuetify.display.smAndDown ? 'auto' : 900"
    :model-value="props.isDialogVisible"
    @update:model-value="onFormReset"
  >
    <DialogCloseBtn @click="onFormReset" />

    <VCard class="pa-sm-8 pa-2">
      <VCardText>
        <h4 class="text-h4 text-center mb-2">
          Edit Teacher Information
        </h4>
        <p class="text-body-1 text-center mb-6">
          Updating Teacher details will receive a privacy audit.
        </p>

        <VForm
          class="mt-6"
          @submit.prevent="onFormSubmit"
        >
          <VRow>
            <VCol
              cols="12"
              md="6"
            >
              <AppTextField
                v-model="localUserData.full_name"
                label="Fullname"
                placeholder="John Doe"
              />
            </VCol>

            <VCol
              cols="12"
              md="6"
            >
              <AppTextField
                v-model="localUserData.username"
                label="Username"
                placeholder="john.doe.007"
              />
            </VCol>

            <VCol
              cols="12"
              md="6"
            >
              <AppTextField
                v-model="localUserData.email"
                label="Email"
                placeholder="johndoe@email.com"
              />
            </VCol>

            <VCol
              cols="12"
              md="6"
            >
              <AppTextField
                v-model="localUserData.contact"
                label="Phone Number"
                placeholder="0912345678"
              />
            </VCol>

            <VCol cols="12">
              <AppSelect
                v-model="localUserData.is_active"
                label="Status"
                :items="[{title: 'Active', value: true}, {title: 'Inactive', value: false}]"
              />
            </VCol>
            <VCol
              cols="12"
              class="d-flex flex-wrap justify-center gap-4 mt-4"
            >
              <VBtn
                type="submit"
                :loading="isLoading"
                :disabled="isLoading"
              >
                Submit
              </VBtn>
              <VBtn
                color="secondary"
                variant="tonal"
                @click="onFormReset"
              >
                Cancel
              </VBtn>
            </VCol>
          </VRow>
        </VForm>
      </VCardText>
    </VCard>
  </VDialog>
</template>
