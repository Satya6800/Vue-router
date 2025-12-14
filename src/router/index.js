import { createRouter, createWebHistory } from 'vue-router'
import heroBanner from '@/components/home/hero-banner.vue';
import about from '@/components/home/about.vue';
import contact from '@/components/home/contact.vue';

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
 routes: [
    { path: '/' , name: 'home', component : heroBanner},
    { path: '/about' , name:'about', component : about},
    { path: '/contact-us', component: contact, name : 'contact'},
    
    // { path: '/:pathMatch(.*)*', component: Notfond}
  ],
})

export default router
