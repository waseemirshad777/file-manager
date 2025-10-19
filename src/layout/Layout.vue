<script setup>
import Sidebar from './Sidebar.vue'
import TopNav from './TopNav.vue'
</script>

<template>
    <div class="flex h-screen w-full overflow-hidden bg-gray-50">
        <Sidebar />
        <div class="flex min-w-0 flex-1 flex-col">
            <TopNav />
            <main class="min-w-0 flex-1 overflow-auto">
                <router-view />
            </main>
        </div>
    </div>
</template>

<style scoped></style>