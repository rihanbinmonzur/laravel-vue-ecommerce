<template>
  <div class="w-[200px] transition-all bg-indigo-700 text-white rounded py-4 px-2">
    <router-link :to="{ name: 'app.dashboard' }"
      class="flex items-center px-2 hover:bg-black/30 transition-colors py-1 px-3 rounded font-light mb-2 ">
      <span class="mr-2">
        <homeIcon class="w-5" />
      </span>
      <span class="text-sm text-white-400"> Dashboard </span>
    </router-link>
    <router-link :to="{ name: 'app.products' }"
      class="flex items-center px-2 hover:bg-black/30 transition-colors py-1 px-3 rounded font-light mb-2">
      <span class="mr-2">
        <ListBulletIcon class="w-5" />
      </span>
      <span class="text-sm text-white-400"> Products </span>
    </router-link>
    <router-link :to="{ name: 'app.dashboard' }"
      class="flex items-center px-2 hover:bg-black/30 transition-colors py-1 px-3 rounded font-light mb-2">
      <span class="mr-2">
        <UsersIcon class="w-5" />
      </span>
      <span class="text-sm text-white-400"> Users </span>
    </router-link>
    <router-link :to="{ name: 'app.dashboard' }"
      class="flex items-center px-2 hover:bg-black/30 transition-colors py-1 px-3 rounded font-light mb-2">
      <span class="mr-2">
        <ChartBarIcon class="w-5" />
      </span>
      <span class="text-sm text-xs"> Reports </span>
    </router-link>
  </div>


</template>

<script setup>
import { HomeIcon, UsersIcon, ListBulletIcon, ChartBarIcon } from '@heroicons/vue/20/solid';

</script>

<style>

</style>