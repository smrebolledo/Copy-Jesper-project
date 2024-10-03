<template>
    <div class="app">      
      <aside class="sidebar">
        <div class="logo">
          <h2>Jesper</h2>
        </div>
        <ul>
          <li><a href="#">Dashboard</a></li>
          <li><a href="#"><router-link to="/checklist">Flujos de trabajo</router-link></a></li>
          <li><a href="#">Miembros</a></li>
          <li><a href="#" class="active">Objetos</a></li>
        </ul>
      </aside>
  
      <div class="content">
        <header class="header">
          <h2>Objetos</h2>
          <span class="count">{{ objetos.length }} objetos registrados</span>
          <button class="create-btn" @click="crearNuevoObjeto">+ Crear nuevo</button>
        </header>
  
        <div class="filter">
          <input type="text" v-model="search" placeholder="Buscar..." />
          <select v-model="selectedEstado">
            <option value="">Todos</option>
            <option value="Disponible">Disponible</option>
            <!-- Otros estados -->
          </select>
        </div>
  
        <table>
          <thead>
            <tr>
              <th>Nombre</th>
              <th>Tipo</th>
              <th>Código</th>
              <th>Creación</th>
              <th>Estado</th>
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
        { id: 1, nombre: 'Nombre del objeto', tipo: 'Tipo de objeto', codigo: 'COD1234', creacion: '08/30/2024', estado: 'Disponible' },
        { id: 2, nombre: 'Nombre del objeto', tipo: 'Tipo de objeto', codigo: 'COD5678', creacion: '09/01/2024', estado: 'Disponible' },
        // Puedes agregar más objetos aquí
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
  * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
      font-family: 'DM Sans', sans-serif;
  }
  
  .app {
      display: flex;
      height: 100vh;
      width: 100%;
  }
  
  .sidebar {
      width: 250px;
      background-color: #372F9D;
      padding: 20px;
      color: white;
      display: flex;
      flex-direction: column;
      justify-content: flex-start;
      height: 100%;
  }
  
  .sidebar .logo {
      margin-bottom: 40px;
      text-align: center;
  }
  
  .sidebar ul {
      list-style: none;
  }
  
  .sidebar ul li {
      margin-bottom: 20px;
  }
  
  .sidebar ul li a {
      color: white;
      text-decoration: none;
      font-size: 18px;
  }
  
  .sidebar ul li a.active {
      font-weight: bold;
  }
  
  .content {
      flex-grow: 1;
      padding: 40px;
      background-color: #f5f5f5;
  }
  
  .header {
      display: flex;
      justify-content: space-between;
      align-items: center;
  }
  
  .header h2 {
      font-size: 24px;
  }
  
  .header .count {
      color: grey;
  }
  
  .create-btn {
      background-color: #5858FA;
      color: white;
      border: none;
      padding: 10px 20px;
      border-radius: 5px;
      cursor: pointer;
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
  }
  
  thead {
      background-color: #f1f1f1;
  }
  
  th, td {
      padding: 15px;
      text-align: left;
      border-bottom: 1px solid #ccc;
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
  