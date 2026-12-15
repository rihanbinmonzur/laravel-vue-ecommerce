<script setup>

defineProps({
  heading: {
    type: String,
    default: ''
  },
  title: {
    type: String,
    default: ''
  }

})

</script>

<template>
  <div class="flex min-h-screen flex-col items-center justify-center bg-gray-100 px-4">

    <div class="w-full max-w-sm rounded-xl bg-white p-8 shadow-lg">

    <div class="mb-6 text-center">
      <h1 v-if="heading" class="text-2xl font-bold text-gray-900">
        {{ heading }}
      </h1>
      <p v-if="title" class="mt-1 text-sm text-gray-500">
        {{ title }}
      </p>
    </div>
    <slot />
  </div>
</div>
</template>