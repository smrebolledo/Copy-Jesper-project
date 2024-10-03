<template>
    <div class="app">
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
          <h2>Objeto: Nombre del objeto</h2>
          <h3>Generación de flujo con IA</h3>
        </header>
  
        <section class="generar">
          <div class="left-panel">
            <div class="info-box">
              <h4>Generar flujo</h4>
              <p>Para generar un flujo a partir de los archivos asociados, debes escribir cuál será el requerimiento del checklist y su respectiva caracterización.</p>
            </div>
  
            
            <div class="object-info">
              <label>Objeto</label>
              <p>Nombre del objeto - COD1234</p>
            </div>
  
            
            <div class="dropdown">
              <label>Preset prompts</label>
              <select v-model="selectedPreset">
                <option>Checklist mantención</option>
                <option>Checklist inspección</option>
              </select>
              <button @click="agregarPreset">+ Agregar</button>
            </div>
  
           
            <div class="textbox">
              <textarea v-model="inputPrompt" placeholder="Describe el checklist que necesitas..."></textarea>
            </div>
  
            
            <div class="checkbox">
              <input type="checkbox" id="confirm" v-model="isAgreed" />
              <label for="confirm">De acuerdo</label>
            </div>
          </div>
  
          
          <div class="right-panel">
            <h4>Preview</h4>
            <p>Etapa Caracterización:</p>
            <ul>
              <li>Nombre Inspector</li>
              <li>Fecha inspección</li>
              <li>Código del objeto</li>
            </ul>
            <p>Etapa Checklist:</p>
            <ul>
              <li>Nombre de la sección 1</li>
              <li>Pregunta 1 (tipo sí/no)</li>
              <li>Pregunta 2 (tipo sí/no)</li>
              <li>Nombre de la sección 2</li>
              <li>Pregunta 3 (tipo sí/no - opcional)</li>
              <li>Pregunta 4 (tipo sí/no)</li>
            </ul>
            <button class="use-template-btn">Utilizar esta base</button>
          </div>
        </section>
      </div>
    </div>
  </template>
  
  <script>
  export default {
    data() {
      return {
        selectedPreset: "Checklist mantención",
        inputPrompt: "",
        isAgreed: false
      };
    },
    methods: {
      agregarPreset() {
        console.log(`Agregando preset: ${this.selectedPreset}`);
      }
    }
  };
  </script>
  
  <style scoped>  
  
  header h3 {
    font-size: 20px;
    color: #888;
  }

  .generar {
    display: flex;
    padding: 20px;
  }

  
  .left-panel {
    width: 60%;
  }
  
  .right-panel {
    width: 40%;
    background-color: #f8f8f8;
    padding: 20px;
    border-radius: 10px;
    box-shadow: 0px 0px 10px rgba(0, 0, 0, 0.1);
  }
  
  /* Estilos de los componentes dentro del panel izquierdo */
  .info-box {
    background-color: #e6f7ff;
    padding: 20px;
    margin-bottom: 20px;
    border-radius: 5px;
  }
  
  .object-info, .dropdown, .textbox, .checkbox {
    margin-bottom: 20px;
  }
  
  textarea {
    width: 100%;
    height: 100px;
    padding: 10px;
    border-radius: 5px;
    border: 1px solid #ccc;
  }
  
  .use-template-btn {
    background-color: #6c63ff;
    color: white;
    padding: 10px 20px;
    border: none;
    cursor: pointer;
    border-radius: 5px;
  }
  
  .use-template-btn:hover {
    background-color: #5a55d3;
  }
  
  /* Añadir estilos adicionales para mejor diseño */
  select {
    width: calc(100% - 100px); /* Deja espacio para el botón de agregar */
    padding: 10px;
    border: 1px solid #ccc;
    border-radius: 5px;
  }
  
  button {
    padding: 10px;
    background-color: #4a47a3;
    color: white;
    border: none;
    cursor: pointer;
    margin-left: 10px;
  }
  
  button:hover {
    background-color: #3b379a;
  }
  </style>
  