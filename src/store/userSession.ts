import { defineStore } from 'pinia';
import { computed } from 'vue';
import { useStorage } from '@vueuse/core';

export const useUserSession = defineStore('userSession', () => {
  const token = useStorage('token', '');
  const user = useStorage<any>('user', {});

  const isLoggedIn = computed(() => !!token.value);

  function setUser(userInfo: any) {
    user.value = userInfo;
  }

  function setToken(newToken: string) {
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
