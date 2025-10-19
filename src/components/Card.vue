<script setup>
import { computed } from 'vue'
import folderIcon from '../assets/icons/folder.png'
import pdfIcon from '../assets/icons/pdf.png'
import { formatFileSize } from '@/utils/util-functions'

const props = defineProps({
    data: {
        type: Object,
        required: true
    }
})

const cardData = computed(() => props.data)

const isFolder = computed(() => cardData.value?.type === 'folder')
const iconSrc = computed(() => (isFolder.value ? folderIcon : pdfIcon))
const humanSize = computed(() => formatFileSize(cardData.value?.size))
</script>

<template>
    <div
        class="hover-up group relative cursor-pointer rounded-xl border border-gray-200 bg-white p-4 text-left shadow-sm transition hover:border-indigo-400 hover:shadow-md">
        <div class="flex w-full flex-col items-center">
            <div class="flex items-center justify-center bg-gray-100 rounded-xl p-10 w-full">
                <img :src="iconSrc" alt="icon" class="w-20" />
            </div>
            <p class="clamp-2 mt-3 w-full text-sm font-medium leading-snug text-gray-900">
                {{ cardData.name }}
            </p>
            <div class="mt-2 flex flex-wrap items-center gap-2 text-xs text-gray-500 w-full">
                <span v-if="!isFolder && humanSize">{{ humanSize }}</span>
                <span v-if="!isFolder && humanSize && cardData.index">•</span>
                <span v-if="cardData.index">{{ isFolder ? `${cardData.index} Items` : cardData.index }}</span>
                <span v-if="!isFolder && humanSize && cardData.analyzed">•</span>
                <span v-if="cardData.analyzed"
                    class="ml-1 rounded bg-indigo-50 px-1.5 py-0.5 text-[11px] font-medium text-indigo-600">Analyzed</span>
            </div>
        </div>
    </div>
</template>

<style scoped>
.clamp-2 {
    display: -webkit-box;
    line-clamp: 2;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
}
</style>
