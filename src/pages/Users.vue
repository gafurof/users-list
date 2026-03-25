<template>
  <section class="d-flex justify-space-between align-center pa-3 mb-4"
    style="border-radius: 25px; box-shadow: 0 4px 6px rgba(0,0,0,0.1); background-color: #f5f5f5;">
    <h1 class="text-h3">Users</h1>
    <v-btn type="submit" color="secondary" @click="$router.push('/add-user')">Add User</v-btn>
    <input v-model="search" type="text" placeholder="Find your user"
      style="width: 200px; padding: 8px; border-radius: 4px; border: 1px solid #ccc;" />
  </section>

  <v-simple-table>
    <thead style="background-color: #e0e0e0;">
      <tr style="background-color: #f5f5f5;">
        <th>Name</th>
        <th>Email</th>
        <th>Actions</th>
      </tr>
    </thead>
    <tbody>
      <tr v-if="isLoading">
        <td colspan="3">Loading...</td>
      </tr>
      <tr v-else-if="error">
        <td colspan="3">Xatolik yuz berdi</td>
      </tr>
      <tr v-for="user in filteredUsers" :key="user.id" style="background-color: #f9f9f9;">
        <td>{{ user.name }}</td>
        <td>{{ user.email }}</td>
        <td>
          <v-btn color="red" small @click="handleDelete(user.id)">
            Delete
          </v-btn>
        </td>
      </tr>
    </tbody>
  </v-simple-table>
</template>

<script lang="ts" setup>
import { ref, computed } from 'vue'
import { useUsers, useDeleteUser } from '@/queries/user'

const search = ref('')

const { data: users, isLoading, error } = useUsers()

const deleteMutation = useDeleteUser()
const handleDelete = (id: string) => {
  deleteMutation.mutate(id)
}

const filteredUsers = computed(() => {
  if (!users.value) return []
  return users.value.filter(
    u =>
      u.name.toLowerCase().includes(search.value.toLowerCase()) ||
      u.email.toLowerCase().includes(search.value.toLowerCase())
  )
})
</script>

<style scoped>
th,
td {
  padding: 12px;
  text-align: left;
}
</style>