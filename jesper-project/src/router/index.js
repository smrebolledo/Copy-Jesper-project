import { createRouter, createWebHistory } from 'vue-router';
import ListObjetos from '../components/ListObjetos.vue';
import DetalleObjeto from '../components/DetalleObjeto.vue';
import Checklist from '@/components/Checklist.vue';

const routes = [
  {
    path: '/',
    name: 'ListObjetos',
    component: ListObjetos,
  },
  {
    path: '/detalle', 
    name: 'DetalleObjeto',
    component: DetalleObjeto,
  },
  {
    path: '/checklist',
    name: Checklist,
    component: Checklist
  }
];

const router = createRouter({
  history: createWebHistory(),
  routes
});

export default router;
