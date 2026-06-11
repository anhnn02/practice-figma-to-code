import { createRouter, createWebHistory } from 'vue-router';
import Home from '@/views/Home.vue';
import ButtonShowcase from '@/views/ButtonShowcase.vue';
const routes = [
    {
        path: '/',
        name: 'Home',
        component: Home,
    },
    {
        path: '/showcase/button',
        name: 'ButtonShowcase',
        component: ButtonShowcase,
    },
    {
        path: '/:pathMatch(.*)*',
        redirect: '/',
    },
];
const router = createRouter({
    history: createWebHistory(),
    routes,
});
export default router;
