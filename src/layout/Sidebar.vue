<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { Folder, ChevronRight, ChevronDown } from 'lucide-vue-next'

const router = useRouter()

const sections = ref([
    {
        id: 'index',
        title: 'INDEX',
        expanded: true,
        items: [
            {
                id: 'staging',
                label: 'Staging-Ordner',
                expanded: true,
                children: [
                    {
                        id: 'blueprints',
                        label: '(1) 1.6.2_Blueprints',
                        expanded: true,
                        children: [
                            {
                                id: 'ndas',
                                label: '1.1.1 NDAs',
                                expanded: false,
                                children: []
                            }
                        ]
                    },
                    {
                        id: 'contracts',
                        label: '(2) 1.6.3_Contracts-A...',
                        expanded: false,
                        children: []
                    },
                    {
                        id: 'general',
                        label: '(4) 1.6.5_General Cor...',
                        expanded: false,
                        children: []
                    },
                    {
                        id: 'hr',
                        label: '(5) 1.6.6_Human Res...',
                        expanded: false,
                        children: []
                    },
                    {
                        id: 'info',
                        label: '(6) 1.6.8_Information...',
                        expanded: false,
                        children: []
                    },
                    {
                        id: 'realestate',
                        label: '(7) 1.6.10_Real Estate',
                        expanded: false,
                        children: []
                    }
                ]
            }
        ]
    },
    {
        id: 'sandbox',
        title: 'SANDBOX',
        expanded: false,
        items: [
            {
                id: 'staging',
                label: 'Staging-Ordner',
                expanded: true,
                children: [
                    {
                        id: 'blueprints',
                        label: '(1) 1.6.2_Blueprints',
                        expanded: true,
                        children: [
                            {
                                id: 'ndas',
                                label: '1.1.1 NDAs',
                                expanded: false,
                                children: []
                            }
                        ]
                    },
                ]
            }
        ]
    }
])

const activeItemId = ref('blueprints')

function toggleSection(sectionId) {
    const section = sections.value.find(s => s.id === sectionId)
    if (section) {
        section.expanded = !section.expanded
    }
}

function toggleItem(item) {
    item.expanded = !item.expanded
}

function selectItem(item) {
    activeItemId.value = item.id
    router.push(`/folder/${item.id}`)
}
</script>

<template>
    <aside class="h-full w-64 shrink-0 border-r border-gray-200 bg-white">
        <div class="px-3 py-2">
            <div v-for="section in sections" :key="section.id" class="mb-3">
                <!-- Section Header -->
                <button
                    class="flex w-full items-center justify-between rounded-md px-2 py-1 text-[11px] font-semibold tracking-wide text-gray-500 hover:bg-gray-50"
                    @click="toggleSection(section.id)">
                    <span>{{ section.title }}</span>
                    <component :is="section.expanded ? ChevronDown : ChevronRight" class="h-4 w-4 text-gray-800" />
                </button>

                <!-- Section Items -->
                <div v-if="section.expanded" class="mt-1">
                    <!-- Staging-Ordner -->
                    <div class="mb-1">
                        <button @click="toggleItem(section.items[0])"
                            class="group flex w-full items-center gap-2 rounded-lg border border-transparent px-2.5 py-2 text-left text-sm hover:border-gray-200 hover:bg-gray-50"
                            :class="activeItemId === section.items[0].id ? 'bg-indigo-50 border-indigo-200 ring-1 ring-indigo-100' : ''">
                            <component v-if="section.items[0].children && section.items[0].children.length > 0"
                                :is="section.items[0].expanded ? ChevronDown : ChevronRight"
                                class="h-3 w-3 text-gray-600 shrink-0" />
                            <span v-else class="w-3"></span>
                            <Folder class="h-4 w-4 text-blue-500 shrink-0" />
                            <span class="truncate text-gray-700">{{ section.items[0].label }}</span>
                        </button>

                        <!-- Staging-Ordner Children -->
                        <div v-if="section.items[0].expanded" class="ml-4 mt-1 space-y-1">
                            <!-- Blueprints -->
                            <div class="mb-1">
                                <button @click="toggleItem(section.items[0].children[0])"
                                    class="group flex w-full items-center gap-2 rounded-lg border border-transparent px-2.5 py-2 text-left text-sm hover:border-gray-200 hover:bg-gray-50"
                                    :class="activeItemId === section.items[0].children[0].id ? 'bg-indigo-50 border-indigo-200 ring-1 ring-indigo-100' : ''">
                                    <component
                                        v-if="section.items[0].children[0].children && section.items[0].children[0].children.length > 0"
                                        :is="section.items[0].children[0].expanded ? ChevronDown : ChevronRight"
                                        class="h-3 w-3 text-gray-600 shrink-0" />
                                    <span v-else class="w-3"></span>
                                    <Folder class="h-4 w-4 text-blue-500 shrink-0" />
                                    <span class="truncate text-gray-700">{{ section.items[0].children[0].label }}</span>
                                </button>

                                <!-- Blueprints Children -->
                                <div v-if="section.items[0].children[0].expanded" class="ml-4 mt-1">
                                    <button @click="selectItem(section.items[0].children[0].children[0])"
                                        class="group flex w-full items-center gap-2 rounded-lg border border-transparent px-2.5 py-2 text-left text-sm hover:border-gray-200 hover:bg-gray-50"
                                        :class="activeItemId === section.items[0].children[0].children[0].id ? 'bg-indigo-50 border-indigo-200 ring-1 ring-indigo-100' : ''">
                                        <span class="w-3"></span>
                                        <Folder class="h-4 w-4 text-blue-500 shrink-0" />
                                        <span class="truncate text-gray-700">{{
                                            section.items[0].children[0].children[0].label }}</span>
                                    </button>
                                </div>
                            </div>

                            <!-- Other folders -->
                            <div v-for="child in section.items[0].children.slice(1)" :key="child.id" class="mb-1">
                                <button @click="selectItem(child)"
                                    class="group flex w-full items-center gap-2 rounded-lg border border-transparent px-2.5 py-2 text-left text-sm hover:border-gray-200 hover:bg-gray-50"
                                    :class="activeItemId === child.id ? 'bg-indigo-50 border-indigo-200 ring-1 ring-indigo-100' : ''">
                                    <component v-if="child.children && child.children.length > 0"
                                        :is="child.expanded ? ChevronDown : ChevronRight"
                                        class="h-3 w-3 text-gray-400 shrink-0" />
                                    <span v-else class="w-3"></span>
                                    <Folder class="h-4 w-4 text-blue-500 shrink-0" />
                                    <span class="truncate text-gray-700">{{ child.label }}</span>
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </aside>
</template>

<style scoped>
.fade-enter-active,
.fade-leave-active {
    transition: opacity .12s ease;
}

.fade-enter-from,
.fade-leave-to {
    opacity: 0;
}
</style>