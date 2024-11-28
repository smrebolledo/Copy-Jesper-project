import { createRouter, createWebHistory } from 'vue-router';
import ListObjetos from '../views/ListObjetos.vue';
import DetalleObjeto from '../views/DetalleObjeto.vue';
import Checklist from '@/views/Checklist.vue';
import GenerarFlujo from '@/views/GenerarFlujo.vue';
import CreateObjectForm from '@/views/CreateObjectForm.vue';
import Login from '@/views/Login.vue';
import Caracterizacion from '@/views/Caracterizacion.vue';
import DetalleEjecucion from '@/views/ExecutionDetails.vue';
import Ejecuciones from '@/views/ListEjecuciones.vue';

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
    path: '/create-object-form',
    name: 'CreateObjectForm',
    component: CreateObjectForm,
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
    path: '/ejecuciones-detalle',
    name: 'DetalleEjecucion',
    component: DetalleEjecucion,
    props: true,
  },
  {
    path: '/ejecuciones',
    name: 'Ejecuciones',
    component: Ejecuciones,
    // props: true,
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes
});

export default router;
