<template>
    <div class="app">
      <Sidebar ref="sidebarComponent"/>
  
      <div class="content">
        <header class="header">
          <h3>Generación de flujo con IA</h3>
        </header>
  
        <section class="generar">
          <div class="left-panel">
            <div class="info-box">
              <h4>Generar flujo</h4>
              <p>Para generar un flujo a partir de los archivos asociados, debes escribir cuál será el requerimiento del checklist y su respectiva caracterización.</p>
            </div>
              
            <div class="object-info">
              <h4>Objeto: {{ this.object.name }} - {{ this.object.code }}</h4>
              <h4>Documento: {{ this.document.name }}</h4>
            </div>  
            
            <div class="dropdown">
              <label>Preset prompts</label>
              <select v-model="selectedPreset" @change="definePrompt(selectedPreset)">              
                <option v-for="(prompt, index) in prompts" :key="index"> {{prompt}} </option>
              </select>
              
              <button @click="agregarPreset">+ Agregar</button>
            </div>  
           
            <div class="textbox">
              <textarea v-model="inputPrompt" placeholder="Describe el checklist que necesitas..."></textarea>
            </div>
          </div>  

          
          <div v-if="docAdded" class="right-panel">
            <h3>Preview</h3>
            <h4>Nombre: {{ this.preview.name }}</h4>
            <p> {{ this.preview.description }}</p>

            <div v-for="list in this.preview.checklists" :key="list.name">
              <p> {{ list.name }}</p>

              <ul v-for="section in list.sections" :key="section.name">
                <li> {{ section.name }}</li>

                <ul v-for="question in section.questions" :key="question.name">
                  <li> {{ question.name }} </li> 
                </ul>
              </ul>
            </div>
            
            <button class="use-template-btn" @click="useBase"> Utilizar esta base</button>
          </div>

          <div v-if="newChecklist" class="right-panel">
            <h3> Nueva Checklist creada</h3>
            <br>
            <p> Revisa tus checklists en </p> <h4> Flujos de Trabajo </h4> <p> para encontrarla </p>
          </div>
        </section>
      </div>
    </div>
  </template>
  
  <script>
  import { getObjectbyId, getObjectDocumentbyId, postPreviewWorkflow, getPreviewWorkflow, postWorkflow } from '@/api/api';
  import Sidebar from '@/components/Sidebar.vue';

  export default {
    components: {
      Sidebar,
    },
    data() {
      return {
        token: null,
        objectId: null,
        object: null,
        documentId: null,
        document: null,
        selectedPreset: "Checklist mantención",
        inputPrompt: "",
        selectedPrompt: "",
        isAgreed: false,
        docAdded: false,
        newChecklist: false,
        prompts: ["Checklist mantención", "Checklist inspección"],
        jobId: "",
        statusPreview: "",
        preview: [],
        workflow: null,
      };
    },
    async created() {
      this.objectId = this.$route.params.objectId;
      this.documentId = this.$route.params.documentId;
      this.token = sessionStorage.getItem('authToken');
      await this.loadData();
    },
    methods: {
      loadData() {
        getObjectbyId(this.token, this.objectId)
          .then((response) => {
            this.object = response.data;
            console.log("OBJECT", response.data);
            this.loadDocument();
          })
          .catch((error) => {
            console.error("Error fetching object:", error);
          });
      },
      loadDocument() {
        getObjectDocumentbyId(this.token, this.objectId, this.documentId)
          .then((response) => {
            this.document = response.data;
            console.log("DOCUMENT", response.data);
          })
          .catch((error) => {
            console.error("Error fetching document:", error)
          });
      },
      agregarPreset() {
        console.log("Agregar", this.token, this.selectedPrompt, this.inputPrompt, this.document.url);
        postPreviewWorkflow(this.token, this.selectedPrompt, this.inputPrompt, this.document.url)
          .then((response) => {
            this.jobId = response.data.jobId;
            console.log(this.jobId);
            this.showPreview();
          })
          .catch((error) => {
            console.error("Error posting preview:", error)
          });
      },
      showPreview() {
        this.checkPreviewStatus();     
        this.newChecklist = false;
        this.docAdded = true;
      },
      checkPreviewStatus() {
        this.fetchPreview()
          .then(() => {
            console.log(this.statusPreview);
            if (this.statusPreview === "Job is active") {
              console.log("El trabajo aún está activo, reintentando...");
              setTimeout(() => {
                this.checkPreviewStatus();
              }, 1000); 
            } else {
              console.log("Trabajo completado:", this.preview);
            }
          })
          .catch((error) => {
            console.error("Error fetching preview:", error);
          });
      },
      fetchPreview() {
        return getPreviewWorkflow(this.token, this.jobId)
        .then((response) => {
          //this.workflow = response.data.result.workflow;
          this.statusPreview = response.data.status;
          this.preview = response.data.result.workflow;
        })
        .catch((error) => {
          console.log("Error fetching preview:", error)
        })
      },
      useBase() {
        this.docAdded = false;
        this.newChecklist = true;
        this.postNewWorkflow();     
        console.log(this.selectedPrompt);
      },
      definePrompt(prompt) {
        console.log(prompt);
        this.selectedPrompt = prompt;
      },
      postNewWorkflow() {
        console.log("POST", this.token, this.objectId, this.preview);
        postWorkflow(this.token, parseInt(this.objectId, 10), this.preview)
          .then((response) => {
            console.log("RESPONSE WORKFLOW", response.data);
          })
          .catch((error) => {
            console.error("Error posting preview:", error)
          });
      },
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
  
  select {
    width: calc(100% - 100px);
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
  