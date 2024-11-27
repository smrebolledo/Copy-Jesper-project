<template>
    <div class="app">      
      <Sidebar />
  
      <div class="content">
        <header class="header">
          <h2>Objetos</h2>
          <span class="count">{{ this.objects.length }} objetos registrados</span>
          <!-- <button class="create-btn" @click="crearNuevoObjeto">
            <router-link class="btn-link" :to="{name: 'EnProceso'}"> + Crear nuevo </router-link></button> -->
            <button class="create-btn" @click="navigateToCreate">
              + Crear nuevo
            </button>
        </header>
  
        <div class="filter">
          <input type="text" v-model="search" placeholder="Buscar..." />
          <select v-model="selectedEstado">
            <option value="">Todos</option>
            <option value="Disponible">Disponible</option>
          </select>
        </div>
  
        <table>
          <thead>
            <tr>
              <th>Nombre <img class="up-down-arrow-icon" src="../icons/ArrowsDownUp.png" alt="Icono de ejemplo"></th>
              <th>Descripción <img class="up-down-arrow-icon" src="../icons/ArrowsDownUp.png" alt="Icono de ejemplo"></th>
              <th>Código <img class="up-down-arrow-icon" src="../icons/ArrowsDownUp.png" alt="Icono de ejemplo"></th>
              <th>Número de serie <img class="up-down-arrow-icon" src="../icons/ArrowsDownUp.png" alt="Icono de ejemplo"></th>
              <th>Compañía <img class="up-down-arrow-icon" src="../icons/ArrowsDownUp.png" alt="Icono de ejemplo"></th>
              <th></th> 
            </tr>
          </thead>
          <tbody> 
            <tr v-for="objeto in objects" :key="objeto.id">              
              <td>
                <router-link :to="{ name: 'DetalleObjeto', params: { objectId: objeto.id } }">
                 {{ objeto.name }}
                </router-link></td>
              <td>{{ objeto.description }}</td>
              <td>{{ objeto.code }}</td>
              <td>{{ objeto.serialNumber }}</td>
              <td>{{ objeto.company }}</td>
              <td><button class="more-btn">...</button></td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </template>

<script>
import Sidebar from '@/components/Sidebar.vue';
import { getObjects } from '@/api/api.js';

export default {
  components: {
      Sidebar
    },
  data() {
    return {
      token: null,
      search: '',
      selectedEstado: '',
      objects: [],
      newObject: null,
    }
  },
  created() {
      this.token = sessionStorage.getItem('authToken');
      console.log("created");
    this.loadObjects();
  },
  watch: {
    '$route.query.newObject': {
      immediate: true,
      handler(newValue) {
        if (newValue) {
          const newObject = JSON.parse(newValue);
          this.addObjectToList(newObject);
        }
      },
    },
  },
  computed: {
    filteredObjetos() {
      return this.objects.filter(objeto => {
        const searchMatch = objeto.nombre.toLowerCase().includes(this.search.toLowerCase());
        const estadoMatch = this.selectedEstado ? objeto.estado === this.selectedEstado : true;
        return searchMatch && estadoMatch;
      });
    }
  },
  methods: {
    addObjectToList(newObject) {
      //this.objects.push(newObject);
      this.newObject = newObject;
      console.log("object", newObject);
      //console.log("list", this.objects);
    },
    loadObjects() {
        getObjects(this.token)
          .then((response) => {
            this.objects = response.data;
            this.objects.push(this.newObject);
            console.log("list", this.objects);
            console.log("OBJECTS", response.data);
          })
          .catch((error) => {
            console.error("Error fetching objects:", error);
          });
      },
    navigateToObject(object) {
      this.$router.push({
        name: 'DetalleObjeto',
        params: { objetoId: object.id },
      });
    },
    navigateToCreate() {
      this.$router.push({ name: 'EnProceso' });
      },
    crearNuevoObjeto(objeto) {
        this.objetos.add(objeto)
    }
  }
}
</script>


<style scoped>  
  .create-btn {
      background-color: #372F9D;
      color: white;
      border: none;
      padding: 10px 20px;
      border-radius: 5px;
      cursor: pointer;
  }
  
  .header .count {
      color: grey;
  }  
  
  .filter {
      margin: 20px 0;
      display: flex;
      justify-content: space-between;
  }
  
  .filter input {
      width: 70%;
      padding: 10px;
      border: 1px solid #ccc;
      border-radius: 5px;
  }
  
  .filter select {
      padding: 10px;
      border: 1px solid #ccc;
      border-radius: 5px;
  }
  
  table {
      width: 100%;
      border-collapse: collapse;
      background-color: white;
      box-shadow: 0px 0px 10px rgba(0, 0, 0, 0.1);
      border-radius: 5px;
  }
  
  thead {
      background-color: #f1f1f1;
  }

  th {
    color: gray;
  }
  
  th, td {
      padding: 15px;
      text-align: left;
      border-bottom: 1px solid #ccc;   
      font-size: small; 
  }  

  tr {
      border-radius: 5px;
  }
  
  .status {
      display: inline-block;
      width: 10px;
      height: 10px;
      border-radius: 50%;
      margin-right: 5px;
  }
  
  .status.disponible {
      background-color: #5cb85c;
  }
  
  .more-btn {
      background: none;
      border: none;
      font-size: 18px;
      cursor: pointer;
      color: #888;
  }
  </style>
  