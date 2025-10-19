<script setup>
import { ref, computed, watch } from 'vue'
import FileFolderCard from './Card.vue'
import FiltersNav from './FiltersNav.vue'
import { useRoute } from 'vue-router'

const route = useRoute()
const routeId = ref(route.params.id)

watch(
  () => route.params.id,
  (newId) => {
    routeId.value = newId
    console.log('Route changed to:', newId)
  }
)


function shuffleArray(array) {
  return array
    .map(item => ({ ...item, sort: Math.random() }))
    .sort((a, b) => a.sort - b.sort)
    .map(item => {
      delete item.sort
      return item
    })
}

//  Dummy Data Generators
function generateDummyData(prefix, type, count = 10) {
  const items = []
  for (let i = 1; i <= count; i++) {
    const isFolder = Math.random() > 0.5
    items.push({
      id: `${prefix}-${i}`,
      type: isFolder ? 'folder' : 'file',
      name: `${prefix} ${isFolder ? 'Folder' : 'File'} ${i}${!isFolder ? '.pdf' : ''}`,
      index: isFolder ? `${i}` : `${i}.${Math.ceil(Math.random() * 10)}`,
      size: !isFolder ? Math.floor(Math.random() * 5 * 1024 * 1024) : 0,
      analyzed: !isFolder && Math.random() > 0.7,
    })
  }
  return shuffleArray(items)
}


const ndas = generateDummyData('NDA', 'folder', 20)
const contracts = generateDummyData('Contract', 'folder', 14)
const general = generateDummyData('General', 'folder', 10)
const hr = generateDummyData('HR', 'folder', 5)
const info = generateDummyData('Info', 'folder', 15)
const realestate = generateDummyData('Real Estate', 'folder', 34)


const sample = computed(() => {
  switch (routeId.value) {
    case 'ndas':
      return ndas
    case 'contracts':
      return contracts
    case 'general':
      return general
    case 'hr':
      return hr
    case 'info':
      return info
    case 'realestate':
      return realestate
    default:
      return []
  }
})
</script>

<template>
  <FiltersNav />
  <div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 m-4">
    <FileFolderCard v-for="item in sample" :key="item.id" :data="item" />
  </div>
</template>

<style scoped></style>
