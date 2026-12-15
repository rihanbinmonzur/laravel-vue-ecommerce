<script setup>
import { ref, computed } from 'vue'
import GuestLayout from '../components/GuestLayout.vue'

const password = ref('')
const showPassword = ref(false)
const passwordRepeat = ref('')

const mismatch = computed ( 
  () => passwordRepeat.value !== '' && password.value !== passwordRepeat.value )


function submit() {
    if ( password.value !== passwordRepeat.value) return
    console.log({ password: password.value })
}

</script>

<template>
  <GuestLayout  heading="Set new Password">

    <form
      @submit.prevent="submit"
      class="w-full max-w-sm space-y-5 rounded-xl bg-white p-8 shadow-lg"
    >
       <div>
        <label for="password" class="block text-sm font-medium text-gray-700">New Password</label>
        <div class="relative mt-1">
        <input
          id="password"
          v-model="password"
          :type="showPassword ? 'text' : 'password'"
          required
          placeholder="new password"
           class="block w-full rounded-lg border border-gray-300 px-3 py-2 pr-14 text-sm shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/30"
        />
        <button
            type="button"
            @click="showPassword = !showPassword"
            class="absolute inset-y-0 right-0 px-3 text-xs font-medium text-gray-500 hover:text-gray-700">
            {{ showPassword ? 'Hide' : 'Show' }}
          </button>
         </div>
        </div>

        <div>
        <label for="password-repeat" class="block text-sm font-medium text-gray-700">Password repeat</label>
        <input
          id="password-repeat"
          v-model="passwordRepeat"
          :type="showPassword ? 'text' : 'password' "
          required
          placeholder="Repeat password"
           :class="[
            'mt-1 block w-full rounded-lg border px-3 py-2 text-sm shadow-sm focus:outline-none focus:ring-2',
            mismatch
              ? 'border-red-400 focus:border-red-500 focus:ring-red-500/30'
              : 'border-gray-300 focus:border-indigo-500 focus:ring-indigo-500/30',
          ]"
        />
        <p v-if="mismatch" class="mt-1 text-xs text-red-600">Passwords do not match.</p>    
     
</div>
      <div class="flex items-center justify-between">   
        <router-link :to=" {name: 'login'}" class="text-sm font-medium text-indigo-600 hover:text-indigo-500">
          LOG IN PAGE 
        </router-link>
      </div>

      <button
        type="submit"
        class="w-full rounded-lg bg-indigo-600 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
      >
     create new password 
      </button>
    </form>
  </GuestLayout>
</template>