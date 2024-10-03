import { createRouter, createWebHistory } from 'vue-router';
import ListObjetos from '../views/ListObjetos.vue';
import DetalleObjeto from '../views/DetalleObjeto.vue';
import Checklist from '@/views/Checklist.vue';
import GenerarFlujo from '@/views/GenerarFlujo.vue';
import EnProceso from '@/views/EnProceso.vue';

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
  },
  {
    path: '/generar',
    name: 'GenerarFlujo',
    component: GenerarFlujo,
  },
  {
    path: '/enproceso',
    name: 'EnProceso',
    component: EnProceso,
  }
];

const router = createRouter({
  history: createWebHistory(),
  routes
});

export default router;
