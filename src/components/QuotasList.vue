<template>
    <div class="flex flex-col gap-5">
        <div v-if="quotasLoading" class="flex justify-center items-center h-200">
            <svg class="animate-spin h-10 w-10 text-cyan-800" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
        </div>
        <div v-else>
            <div v-if="quotas.length === 0" class="text-center text-gray-500">
                No quotas found.
            </div>
            <ul v-else class="space-y-4">
                <li v-for="quota in props.quotas" :key="quota.id" class="bg-white p-4 rounded shadow">
                    <h2 class="text-lg font-semibold">{{ quota.title }}</h2>
                    <p>{{ quota.description }}</p>
                    <p><strong>Price:</strong> {{ quota.price }}</p>
                </li>
            </ul>
        </div>
    </div>
</template>
<script setup>
    const props = defineProps({
        quotas: {
            type: Array,
            required: true
        },
        quotasLoading: {
            type: Boolean,
            required: true
        }
    });
</script>