<script setup>
import { ref, computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { ChevronRightIcon } from 'lucide-vue-next'

import {
    Select,
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectLabel,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"

const breadcrumbs = ref(['Due Diligence Room', 'Legal Documents', 'Financials'])

const { locale, availableLocales } = useI18n()

const languages = computed(() => {
    const labels = { en: 'English', fr: 'Français' }
    return availableLocales.value?.map((code) => ({ code, label: labels[code] || code })) ?? [
        { code: 'en', label: 'English' },
        { code: 'fr', label: 'Français' }
    ]
})

</script>

<template>
    <header class="sticky top-0 z-10 border-b border-gray-200 bg-white/70 backdrop-blur">
        <div class="mx-4 flex h-12 items-center justify-between">
            <nav class="flex items-center gap-2 text-sm text-gray-600">
                <ul class="flex items-center gap-2">
                    <li v-for="(crumb, idx) in breadcrumbs" :key="idx" class="flex items-center">
                        <span class="rounded-md px-2 py-1 text-gray-700 hover:bg-gray-100">{{ crumb }}</span>
                        <span v-if="idx < breadcrumbs.length - 1" class="px-1 text-gray-300">
                            <ChevronRightIcon class="h-4 w-4 text-gray-500" />
                        </span>
                    </li>
                </ul>
            </nav>

            <div class="flex items-center gap-3 text-gray-700">

                <!-- <Select v-model="locale">
                    <SelectTrigger>
                        <SelectValue placeholder="Language" />
                    </SelectTrigger>
                    <SelectContent class="bg-white">
                        <SelectGroup>
                            <SelectItem v-for="lang in languages" :key="lang.code" :value="lang.code">
                                {{ lang.label }}
                            </SelectItem>
                        </SelectGroup>
                    </SelectContent>
                </Select> -->

                <Select>
                    <SelectTrigger>
                        <SelectValue placeholder="Actions" />
                    </SelectTrigger>
                    <SelectContent class="bg-white">
                        <SelectGroup>
                            <SelectItem value="action1">
                                Action 1
                            </SelectItem>
                            <SelectItem value="action2">
                                Action 2
                            </SelectItem>
                        </SelectGroup>
                    </SelectContent>
                </Select>
            </div>
        </div>
    </header>
</template>

<style scoped></style>
