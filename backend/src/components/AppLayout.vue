

<template>
  <div class="flex min-h-screen bg-gray-200 ">
    <!-- side bar -->
    <Sidebar :class="{'-ml-[200px]' : !sidebarOpened}"/>
    <!-- side bar -->
    <div class="flex-1">

      <Navbar @toggle-sidebar="toggleSidebar"></Navbar>
      <!-- Content -->
      <main class="p-6">
        <router-view></router-view>
      </main>
      <!-- content -->
    </div>


  </div>
</template>

<script setup>
import {ref, onMounted, onUnmounted }  from 'vue';
import Sidebar from "./Sidebar.vue";
import Navbar from "./Navbar.vue";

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

const sidebarOpened = ref (true);

function toggleSidebar() {
  sidebarOpened.value = !sidebarOpened.value;
 }

 onMounted( () => {
 handleSidebarOpened();
  window.addEventListener('resize',handleSidebarOpened )
 })

 onUnmounted( () => {
  window.removeEventListener( 'resize', handleSidebarOpened)
 })

 function handleSidebarOpened(){
 if ( window.outerWidth <= 768 ) {
    sidebarOpened.value = false
  } else {
    sidebarOpened.value = true
  }
 }

</script>