import { createRouter, createWebHistory } from 'vue-router';
import ListObjetos from '../components/ListObjetos.vue';
import DetalleObjeto from '../components/DetalleObjeto.vue';
import Checklist from '@/components/Checklist.vue';
import GenerarFlujo from '@/components/GenerarFlujo.vue';
import EnProceso from '@/components/EnProceso.vue';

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
