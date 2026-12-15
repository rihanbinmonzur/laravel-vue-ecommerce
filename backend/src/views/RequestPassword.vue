<script setup>
import { ref } from 'vue'
import Guestlayout from '../components/GuestLayout.vue'

const email = ref('')
const password = ref('')
const remember = ref(false)
const showPassword = ref(false)

function submit() {
  console.log({ email: email.value, password: password.value, remember: remember.value })
}
</script>

<template>
 <Guestlayout heading="Request Password">
  
   
    <form
      @submit.prevent="submit"
      class="w-full max-w-sm space-y-5 rounded-xl bg-white p-8 shadow-lg"
    >

      <div>
        <label for="email" class="block text-sm font-medium text-gray-700">Email</label>
        <input
          id="email"
          v-model="email"
          type="email"
          required
          autocomplete="email"
          placeholder="you@example.com"
          class="mt-1 block w-full rounded-lg border border-gray-300 px-3 py-2 text-sm shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/30"
        />
      </div>

   
          <button
            type="button"
            @click="showPassword = !showPassword"
            class="absolute inset-y-0 right-0 px-3 text-xs font-medium text-gray-500 hover:text-gray-700"
          >
            {{ showPassword ? 'Hide' : 'Show' }}
          </button>
       

      <div class="flex items-center justify-between">
      
        <router-link :to=" {name: 'login'}" class="text-sm font-medium text-indigo-600 hover:text-indigo-500">
          LOG IN PAGE 
        </router-link>
      </div>

      <button
        type="submit"
        class="w-full rounded-lg bg-indigo-600 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
      >
       request to new password 
      </button>
    </form>

   </Guestlayout>
</template>