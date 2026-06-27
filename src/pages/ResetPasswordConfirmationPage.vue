<template>
    <div v-if="isConfirmed">
        <p>Password confirmed</p>
    </div>
    <div v-else class="p-5 bg-red-100">
        <p>Provide new password</p>
        <input
            placeholder="New password"
            v-bind:value="newPassword"
            v-on:change="handleNewPasswordChange"
        />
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
     
    const handleNewPasswordChange = (e) => {
        newPassword.value = e.target.value;
    };

    onMounted(() => {
        fetch(`/user/request-password-reset/${confirmationLink}`, {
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