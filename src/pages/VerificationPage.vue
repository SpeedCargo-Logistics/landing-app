<template>
    <div v-if="isConfirmed">
        <p>Password confirmed</p>
    </div>
    <div v-if="isNotValid">
        <p>Link not valid</p>
    </div>
</template>
<script setup>  
    import { onMounted, ref } from 'vue';

    const isConfirmed = ref(false);
    const isNotValid = ref(false);
    const newPassword = ref("");
    const confirmationLink = "21b8e6ed-9a79-40d7-bd42-2738fade75b6";

    onMounted(() => {
        fetch(`${import.meta.env.VITE_BASE_API_URL}/verification/confirm-email/${confirmationLink}`, {
            method: "POST",
            body: {
                newPassword: newPassword.value,
                changePasswordLink: "466fd55f-4c29-4d64-8758-28015ab13a22"
            },
        }).then((response) => {
            isConfirmed.value = true;
        });
    });
</script>