<template>
    <div class="app">
      <Sidebar />
  
      <div class="content">
        <header class="header">
          <h2>Detalle del objeto</h2>
        </header>
  
        <div class="details">
          <div class="info-section">
            <div class="info-header">
              <h2>{{ this.object.name }}</h2>
              <button class="edit-btn" @click="editarObjeto">Editar</button>
            </div>
            <div class="info-grid">
              <div class="info-item">
                <span>{{ this.object.serialNumber }}</span>
              </div>
              <div class="info-item">
                <span>{{ this.object.code }}</span>
              </div>
              <div class="info-item">
                <span>{{ this.object.company }}</span>
              </div>
            </div>
  
            <div class="description-section">
              <p>{{ this.object.description || 'Sin descripción' }}</p>
            </div>
  
            <div class="tags-and-files">
              <div class="tags-section">
                <h3>Tags</h3>
                <div class="tags">
                  <button class="add-tag-btn" @click="agregarTag">Añadir</button>
                </div>
              </div>
  
              <div class="files-section">
                <div style="display: flex;">
                    <h3>Archivos asociados</h3>
                    <div>
                        <button class="add-file-btn" @click="addDocument">Añadir</button>
                        <button class="generate-flow-btn" @click="generateFlow"> Generar flujo </button>
                    </div>  
                </div>                  
                <div class="files">
                  <div v-for="(doc, index) in this.documents" :key="doc.id" 
                      :ref="'documentSection'"
                      @click="selectDocument(doc.id, index)"
                      class="file-item">
                      <span class="file-icon">📄</span>
                      <p>{{ doc.name }}</p>
                  </div>                                
                </div>
              </div>
            </div>
          </div>
  
      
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
  import Sidebar from '@/components/Sidebar.vue';
  import { getObjectbyId, getObjectDocuments, postDocument } from '@/api/api.js';

  export default {
    components: {
      Sidebar
    },
    data() {
      return {
        id: null,
        token: null,
        object: null,
        documents: [],
        newFile: "",
        selectedDocumentId: null,
      };
    },
    async created() {
      this.id = this.$route.params.objectId;
      this.token = sessionStorage.getItem('authToken');
      await this.loadObject();
    },
    methods: {
      loadObject() {
        getObjectbyId(this.token, this.id)
          .then((response) => {
            this.object = response.data;
            console.log("OBJECT", response.data);
            this.loadDocuments();
          })
          .catch((error) => {
            console.error("Error fetching object:", error);
          });
      },
      loadDocuments() {
        getObjectDocuments(this.token, this.id)
          .then((response) => {
            this.documents = response.data;
            console.log("DOCUMENTS", response.data);
          })
          .catch((error) => {
            console.error("Error fetching Documents:", error)
          });
      },  
      addDocument() {
        postDocument(this.token, this.file);
      },
      selectDocument(id, index) {
        const section = this.$refs.documentSection[index];
        if (this.selectedDocumentId === id){
          section.style.backgroundColor = 'white';
          this.selectedDocumentId = null;
        }
        else
        {
          if (this.selectedDocumentId !== null) {
            this.$refs.documentSection[index].style.backgroundColor = 'white';
          }
          section.style.backgroundColor = '#dbeaff';
          this.selectedDocumentId = id;
        }
      },
      generateFlow() {
        if (this.selectedDocumentId !== null){
          this.$router.push({
            name: 'GenerarFlujo',
            params: { objectId: this.id, documentId: this.selectedDocumentId},
          });
        }
        else {
          alert("Ningún documento ha sido seleccionado")
        }      
      }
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
  