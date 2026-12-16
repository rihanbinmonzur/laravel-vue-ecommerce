<template>
    <div class="flex justify-center items-center min-h-screen w-full min-w-full">
      <div class="flex">
          <div class="text-indigo-600 text-7xl px-8 font-bold border-r pb-8 leading-8">404</div>
        <div class="px-8">
            <h1 class="text-5xl font-bold mb-2">page not Found</h1>
            <p class='text-gray-600 mb-8'> Please check the url in address bar and try again </p>
            <div>
                <router-link :to="{name: 'app.dashboard'}"
                    class=" rounded-lg bg-indigo-600 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2">Go back Home
                </router-link>
       
            </div>
        </div>
      </div>
    </div>
</template>

<script setup>

</script>

<style scoped>


</style>