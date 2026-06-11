import { defineStore } from 'pinia';
import { computed } from 'vue';
import { useStorage } from '@vueuse/core';
export const useUserSession = defineStore('userSession', () => {
    const token = useStorage('token', '');
    const user = useStorage('user', {});
    const isLoggedIn = computed(() => !!token.value);
    function setUser(userInfo) {
        user.value = userInfo;
    }
    function setToken(newToken) {
        token.value = newToken;
    }
    function logoutUser() {
        token.value = '';
        user.value = {};
    }
    return {
        user,
        token,
        isLoggedIn,
        setUser,
        setToken,
        logoutUser,
    };
});
