<template>
    <div class="detalle-objeto">
      <aside class="sidebar">
        <div class="logo">
          <h2>Jesper</h2>
        </div>
        <ul>
          <li><a href="#">Dashboard</a></li>
          <li><a href="#">Flujos de trabajo</a></li>
          <li><a href="#">Miembros</a></li>
          <li><a href="#" class="active">Objetos</a></li>
        </ul>
      </aside>
  
      <div class="content">
        <header class="header">
          <h2>Detalle del objeto</h2>
        </header>
  
        <div class="details">
          <div class="info-section">
            <div class="info-header">
              <h2>{{ objeto.nombre }}</h2>
              <button class="edit-btn" @click="editarObjeto">Editar</button>
            </div>
            <div class="info-grid">
              <div class="info-item">
                <span>{{ objeto.tipo }}</span>
              </div>
              <div class="info-item">
                <span>{{ objeto.numeroSerie }}</span>
              </div>
              <div class="info-item">
                <span>{{ objeto.codigo }}</span>
              </div>
              <div class="info-item">
                <span>{{ objeto.marca }}</span>
              </div>
              <div class="info-item">
                <span>{{ objeto.modelo }}</span>
              </div>
              <div class="info-item">
                <span>{{ objeto.dato }}</span>
              </div>
            </div>
  
            <div class="description-section">
              <p>{{ objeto.descripcion || 'Sin descripción' }}</p>
            </div>
  
            <div class="tags-and-files">
              <div class="tags-section">
                <h3>Tags</h3>
                <div class="tags">
                  <span v-for="tag in objeto.tags" :key="tag" class="tag">{{ tag }}</span>
                  <button class="add-tag-btn" @click="agregarTag">Añadir</button>
                </div>
              </div>
  
              <div class="files-section">
                <div style="display: flex;">
                    <h3>Archivos asociados</h3>
                    <div>
                        <button class="add-file-btn" @click="agregarArchivo">Añadir</button>
                        <button class="generate-flow-btn" @click="generarFlujo">Generar flujo</button>
                    </div>  
                </div>                  
                <div class="files">
                  <div v-for="archivo in objeto.archivos" :key="archivo.id" class="file-item">
                    <span class="file-icon">📄</span>
                    <div>
                      <p>{{ archivo.nombre }}</p>
                      <span>{{ archivo.fecha }}</span>
                    </div>
                  </div>
                                
                </div>
              </div>
            </div>
          </div>
  
          <!-- Sección para el chat con AI -->
          <div class="chat-ai">
            <p><strong>Este objeto usa tornillos en su parte superior, ¿cuáles son las medidas de esos tornillos? ¿Cuántos hay?</strong></p>
            <div class="ai-response">
              <p>Según el manual, son tornillos M2×12 y necesitas 2 unidades.</p>
            </div>
            <div class="ai-input">
              <input type="text" placeholder="¿En qué puedo ayudarte?" />
              <button class="chat-btn">Enviar</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </template>
  
  <script>
  export default {
    data() {
      return {
        objeto: {
          nombre: "Nombre del objeto",
          tipo: "Nombre del tipo",
          numeroSerie: "COD1234",
          codigo: "COD1234",
          marca: "Marca",
          modelo: "Modelo",
          dato: "Dato",
          descripcion: "",
          tags: [],
          archivos: [
            { id: 1, nombre: "Nombre del documento", fecha: "12 sept 2024" },
            { id: 2, nombre: "Nombre del documento", fecha: "12 sept 2024" },
          ],
        },
      };
    },
    methods: {
      editarObjeto() {
        alert("Editar objeto");
      },
      agregarTag() {
        alert("Añadir tag");
      },
      agregarArchivo() {
        alert("Añadir archivo");
      },
      generarFlujo() {
        alert("Generar flujo clickeado");
      },
    },
  };
  </script>
  
  <style scoped>

  .detalle-objeto {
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
    padding: 0;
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
    display: flex;
    flex-direction: column;
    gap: 20px;
    flex-grow: 1;
    padding: 40px;
    background-color: #f5f5f5;
  }
  
  .header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 30px;
  }
  
  .details {
    display: grid;
    justify-content: space-between;
  }
  
  .info-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
  
  .info-grid {
    display: grid;
    grid-template-columns: 1fr 1fr 1fr;
    gap: 20px;
  }
  
  .info-item {
    background-color: white;
    padding: 15px;
    border-radius: 5px;
    box-shadow: 0 2px 5px rgba(0, 0, 0, 0.1);
  }
  
  .description-section {
    margin-top: 20px;
    background-color: white;
    padding: 15px;
    border-radius: 5px;
    box-shadow: 0 2px 5px rgba(0, 0, 0, 0.1);
  }
  
  .tags-and-files {
    display: flex;
    justify-content: space-between;
    margin-top: 20px;
  }
  
  .tags-section, .files-section {
    width: 35%;
    background-color: white;
    padding: 15px;
    border-radius: 5px;
    box-shadow: 0 2px 5px rgba(0, 0, 0, 0.1);
  }

  .files-section {
    width: 55%;
  }
  
  .tags {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
  }
  
  .tag {
    background-color: #e1e1e1;
    padding: 5px 10px;
    border-radius: 5px;
  }
  
  .add-tag-btn, .add-file-btn, .generate-flow-btn {
    margin-top: 10px;
    background-color: #5858fa;
    color: white;
    border: none;
    padding: 10px 20px;
    border-radius: 5px;
    cursor: pointer;
  }
  
  .files {
    display: flex;
    flex-direction: column;
    gap: 10px;
  }
  
  .file-item {
    display: flex;
    align-items: center;
    background-color: white;
    padding: 10px;
    border-radius: 5px;
    box-shadow: 0 2px 5px rgba(0, 0, 0, 0.1);
  }
  
  .file-icon {
    font-size: 24px;
    margin-right: 10px;
  }
  
  .chat-ai {
    width: 25%;
    background-color: #fff;
    padding: 20px;
    border-radius: 5px;
    box-shadow: 0 2px 5px rgba(0, 0, 0, 0.1);
  }
  
  .chat-ai p {
    margin-bottom: 10px;
  }
  
  .ai-response {
    margin-bottom: 20px;
  }
  
  .ai-input {
    display: flex;
  }
  
  .ai-input input {
    flex-grow: 1;
    padding: 10px;
    border: 1px solid #ccc;
    border-radius: 5px;
  }
  
  .chat-btn {
    background-color: #5858fa;
    color: white;
    border: none;
    padding: 10px;
    border-radius: 5px;
    margin-left: 10px;
  }
  </style>
  