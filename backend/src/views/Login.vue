<script setup>
import { ref } from 'vue';

import GuestLayout from '../components/GuestLayout.vue'

const email = ref('')
const password = ref('')
const remember = ref(false)
const showPassword = ref(false)

function submit() {
  console.log({ email: email.value, password: password.value, remember: remember.value })
}
</script>

<template>
  <GuestLayout title="sign your Account" heading="welcome back">
 <form
      @submit.prevent="submit"
      class="w-full max-w-sm space-y-5 rounded-xl bg-white p-8 shadow-lg"
    >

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


      <div>
        <label for="password" class="block text-sm font-medium text-gray-700">Password</label>
        <div class="relative mt-1">
          <input
            id="password"
            v-model="password"
            :type="showPassword ? 'text' : 'password'"
            required
            autocomplete="current-password"
            placeholder="••••••••"
            class="block w-full rounded-lg border border-gray-300 px-3 py-2 pr-16 text-sm shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/30"
          />
          <button
            type="button"
            @click="showPassword = !showPassword"
            class="absolute inset-y-0 right-0 px-3 text-xs font-medium text-gray-500 hover:text-gray-700"
          >
            {{ showPassword ? 'Hide' : 'Show' }}
          </button>
        </div>
      </div>

      <div class="flex items-center justify-between">
        <label class="flex items-center gap-2 text-sm text-gray-600">
          <input
            v-model="remember"
            type="checkbox"
            class="h-4 w-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
          />
          Remember me
        </label>
        <router-link :to="{ name:'requestPassword'}" class="text-sm font-medium text-indigo-600 hover:text-indigo-500">
          Forgot password?
        </router-link>
      </div>

      <button
        type="submit"
        class="w-full rounded-lg bg-indigo-600 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
      >
        Sign in
      </button>
    </form>
    </GuestLayout>
</template>