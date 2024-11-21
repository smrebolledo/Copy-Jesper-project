import { createRouter, createWebHistory } from 'vue-router';
import ListObjetos from '../views/ListObjetos.vue';
import DetalleObjeto from '../views/DetalleObjeto.vue';
import Checklist from '@/views/Checklist.vue';
import GenerarFlujo from '@/views/GenerarFlujo.vue';
import EnProceso from '@/views/EnProceso.vue';
import Login from '@/views/Login.vue';
import Caracterizacion from '@/views/Caracterizacion.vue';
import DetalleEjecucion from '@/views/ExecutionDetails.vue';

const routes = [
  {
    path: '/',
    name: 'Login',
    component: Login,
  },
  {
    path: '/objetos',
    name: 'ListObjetos',
    component: ListObjetos,
  },
  {
    path: '/detalle/:objectId',
    name: 'DetalleObjeto',
    component: DetalleObjeto,
  },
  {
    path: '/detalle/:objectId/generar/:documentId',
    name: 'GenerarFlujo',
    component: GenerarFlujo,
  },
  {
    path: '/enproceso',
    name: 'EnProceso',
    component: EnProceso,
  },
  {
    path: '/workflow/:workflowId/checklist/:checklistId',
    name: 'ChecklistDetail',
    component: Checklist,
    props: true,
  },
  {
    path: '/workflow/:workflowId/caracterizacion/:caracterizacionId',
    name: 'Caracterizacion',
    component: Caracterizacion,
    props: true,
  },
  {
    path: '/ejecuciones/detalle',
    name: 'DetalleEjecucion',
    component: DetalleEjecucion,
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes
});

export default router;
