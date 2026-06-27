<template>
    <div class="site-wrapper flex flex-row gap-5 p-3">
        <Nav />
        <div class="py-20 px-30">
            <h1 class="text-3xl font-semibold">Price API Docs</h1>
            <div class="mt-10">
                <div v-for="codeBlock in apiCodeBlocks">
                    <p class="text-xl mb-2">{{ codeBlock.title }}</p>
                    <code>{{ codeBlock.method }} {{ codeBlock.url }}</code> <br />
                    <code>{{ codeBlock.request_schema }}</code> <br />
                    <code>{{ codeBlock.response_schema }}</code>
                </div>
            </div>
        </div>
    </div>
</template>
<script setup>
    import { ref } from 'vue';

    const apiCodeBlocks = ref([{
        title: "Get parcel price between two destinations",
        method: "GET",
        url: "/prices?",
        response_schema: "{'body': {'price': 100}}",
        request_schema: "{'query': {'start_location':'Warsaw', 'end_location': 'Krakow'}}",
    }]);
</script>