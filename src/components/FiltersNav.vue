<script setup>
import { ref } from 'vue';
// import { useI18n } from 'vue-i18n'
// const { t } = useI18n()
import { PlusIcon, FolderPlusIcon, ListIcon, LayoutGridIcon, SearchIcon, FilterIcon, ArrowUpDownIcon, ChevronDownIcon } from "lucide-vue-next"

import { Button } from "@/components/ui/button"
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuRadioGroup,
    DropdownMenuRadioItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

const position = ref("name")
</script>

<template>
    <div class="filters-container">
        <div class="mx-4 mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl bg-white/70 p-2">
            <div class="flex items-center gap-2">
                <div class="relative">
                    <span class="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                        <SearchIcon class="h-4 w-4 text-gray-500" />
                    </span>
                    <input placeholder="Search"
                        class="h-9 w-56 rounded-lg border border-gray-200 bg-white pl-9 pr-3 text-sm text-gray-700 placeholder-gray-400 shadow-sm focus:border-gray-300 focus:ring-0"
                        type="text" />
                </div>

                <Button class="rounded-lg border border-gray-200 bg-white text-gray-700 shadow-sm cursor-pointer">
                    <FilterIcon class="h-4 w-4 text-gray-500" />
                    <span>Filter</span>
                </Button>

                <DropdownMenu>
                    <DropdownMenuTrigger as-child>
                        <Button
                            class="rounded-lg border border-gray-200 text-sm text-gray-700 shadow-sm cursor-pointer">
                            <ArrowUpDownIcon class="h-4 w-4 text-gray-500" />
                            <span>Sort by</span>
                            <ChevronDownIcon class="h-4 w-4 text-gray-500" />
                        </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent class="bg-white">
                        <DropdownMenuRadioGroup v-model="position">
                            <DropdownMenuRadioItem value="name">
                                Name
                            </DropdownMenuRadioItem>
                            <DropdownMenuRadioItem value="size">
                                Size
                            </DropdownMenuRadioItem>
                        </DropdownMenuRadioGroup>
                    </DropdownMenuContent>
                </DropdownMenu>

                <div class="ml-1 inline-flex rounded-lg border border-gray-200 bg-white shadow-sm">
                    <Button class="cursor-pointer hover:bg-gray-100">
                        <LayoutGridIcon class="h-4 w-4 text-gray-800" />
                    </Button>
                    <Button class="cursor-pointer hover:bg-gray-100">
                        <ListIcon class="h-4 w-4 text-gray-800" />
                    </Button>
                </div>
            </div>

            <div class="flex items-center gap-2">
                <Button class="cursor-pointer border border-gray-200 shadow-sm text-gray-700">
                    <FolderPlusIcon class="w-4 h-4" /> New Folder
                </Button>
                <Button class="bg-blue-700 text-white cursor-pointer">
                    <PlusIcon class="w-4 h-4" /> Upload 
                </Button>
            </div>
        </div>
    </div>
</template>

<style scoped></style>