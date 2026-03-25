<template>
  <div>
    <h1 class="text-h4 mb-4">Add New User</h1>
    <v-form @submit.prevent="handleSubmit">
      <v-text-field v-model="name" label="Name" required></v-text-field>
      <v-text-field v-model="email" label="Email" required></v-text-field>
      <v-btn type="submit" color="primary" @click="handleSubmit">Add User</v-btn>
      <v-btn style="margin-left: 15px" @click="router.push('/')">Users List</v-btn>
    </v-form>
  </div>
</template>

<script lang="ts" setup>
import { ref } from 'vue'
import { useAddUser } from '@/queries/user'
import { useRouter } from 'vue-router'
const router = useRouter()
const name = ref('')
const email = ref('')
const addUserMutation = useAddUser()

const handleSubmit = () => {
  if (!name.value || !email.value) {
    alert('Please fill in all fields')
    return
  }
  addUserMutation.mutate({ name: name.value, email: email.value })
  router.push('/')
}
</script>