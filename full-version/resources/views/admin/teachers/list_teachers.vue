<template>
  <v-card>
    <v-card-title>
      <v-text-field v-model="search" label="بحث" append-icon="mdi-magnify"></v-text-field>
      <v-btn color="primary" @click="createDialog = true">
        إضافة معلم جديد
      </v-btn>
    </v-card-title>
    
    <v-data-table
      :headers="headers"
      :items="teachers"
      :search="search"
      :options.sync="options"
      :server-items-length="totalTeachers"
    >
      <template v-slot:item.is_active="{ item }">
        <v-chip :color="item.is_active ? 'success' : 'error'">
          {{ item.is_active ? 'نشط' : 'غير نشط' }}
        </v-chip>
      </template>
      
      <template v-slot:item.actions="{ item }">
        <v-icon small @click="showTeacher(item.id)">mdi-eye</v-icon>
        <v-icon small @click="editTeacher(item.id)">mdi-pencil</v-icon>
        <v-icon small @click="deleteTeacher(item)">mdi-delete</v-icon>
      </template>
    </v-data-table>
    
    <TeacherCreateDialog v-model="createDialog" @created="handleCreated" />
  </v-card>
</template>

<script>
import { mapState, mapActions } from 'vuex';
import TeacherCreateDialog from './Create.vue';

export default {
  components: { TeacherCreateDialog },
  data: () => ({
    search: '',
    createDialog: false,
    options: {},
    headers: [
      { text: 'الاسم', value: 'full_name' },
      { text: 'البريد الإلكتروني', value: 'email' },
      { text: 'رقم الهاتف', value: 'phone_number' },
      { text: 'الحالة', value: 'is_active' },
      { text: 'الإجراءات', value: 'actions', sortable: false }
    ]
  }),
  computed: {
    ...mapState('teachers', ['teachers', 'totalTeachers'])
  },
  watch: {
    options: {
      handler() {
        this.loadTeachers();
      },
      deep: true
    }
  },
  methods: {
    ...mapActions('teachers', ['fetchTeachers', 'deleteTeacher']),
    
    loadTeachers() {
      const { page, itemsPerPage, sortBy, sortDesc } = this.options;
      this.fetchTeachers({
        page,
        per_page: itemsPerPage,
        sort_by: sortBy[0],
        sort_direction: sortDesc[0] ? 'desc' : 'asc'
      });
    },
    
    showTeacher(id) {
      this.$router.push({ name: 'admin-teachers-show', params: { id } });
    },
    
    editTeacher(id) {
      this.$router.push({ name: 'admin-teachers-edit', params: { id } });
    },
    
    handleCreated(newTeacher) {
      this.createDialog = false;
      this.loadTeachers();
    }
  },
  mounted() {
    this.loadTeachers();
  }
};
</script>
