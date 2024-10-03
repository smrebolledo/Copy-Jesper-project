<template>
    <div class="app">      
      <aside class="sidebar">
        <div class="logo">
          <img src="../icons/logoJesper.png" alt="Icono de ejemplo">
        </div>
        <ul>
          <li><img class="icon" src="../icons/House.png" alt="Icono de ejemplo">
            <a href="#">Dashboard</a></li>
          <li><img class="icon" src="../icons/Vector.png" alt="Icono de ejemplo">
            <a href="#"><router-link to="/checklist">Flujos de trabajo</router-link></a></li>
          <li><img class="icon" src="../icons/Users.png" alt="Icono de ejemplo">
            <a href="#">Miembros</a></li>
          <li><img class="icon" src="../icons/Cube.png" alt="Icono de ejemplo">
            <a href="#" class="active">Objetos</a></li>
        </ul>
      </aside>
  
      <div class="content">
        <header class="header">
          <h2>Objetos</h2>
          <span class="count">{{ objetos.length }} objetos registrados</span>
          <button class="create-btn" @click="crearNuevoObjeto">
            <router-link class="create-link" :to="{name: 'EnProceso'}"> + Crear nuevo </router-link></button>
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
              <th>Nombre <img class="icon" src="../icons/ArrowsDownUp.png" alt="Icono de ejemplo"></th>
              <th>Tipo <img class="icon" src="../icons/ArrowsDownUp.png" alt="Icono de ejemplo"></th>
              <th>Código <img class="icon" src="../icons/ArrowsDownUp.png" alt="Icono de ejemplo"></th>
              <th>Creación <img class="icon" src="../icons/ArrowsDownUp.png" alt="Icono de ejemplo"></th>
              <th>Estado <img class="icon" src="../icons/ArrowsDownUp.png" alt="Icono de ejemplo"></th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="objeto in filteredObjetos" :key="objeto.codigo">              
              <td><a href="#"> <router-link :to="{ name: 'DetalleObjeto'}">
                    {{ objeto.nombre }} </router-link></a></td>
              <td>{{ objeto.tipo }}</td>
              <td>{{ objeto.codigo }}</td>
              <td>{{ objeto.creacion }}</td>
              <td><span class="status disponible"></span> {{ objeto.estado }}</td>
              <td><button class="more-btn">...</button></td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </template>

<script>
export default {
  data() {
    return {
      search: '',
      selectedEstado: '',
      objetos: [
        { id: 1, nombre: 'Objeto 1', tipo: 'Tipo 1', codigo: 'COD1234', creacion: '08/30/2024', estado: 'Disponible' },
        { id: 2, nombre: 'Objeto 2', tipo: 'Tipo 2', codigo: 'COD5678', creacion: '09/01/2024', estado: 'Disponible' },
      ]
    }
  },
  computed: {
    filteredObjetos() {
      return this.objetos.filter(objeto => {
        const searchMatch = objeto.nombre.toLowerCase().includes(this.search.toLowerCase());
        const estadoMatch = this.selectedEstado ? objeto.estado === this.selectedEstado : true;
        return searchMatch && estadoMatch;
      });
    }
  },
  methods: {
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

  .create-link {
    color: white;
    text-decoration: none;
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
  