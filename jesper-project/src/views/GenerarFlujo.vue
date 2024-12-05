<template>
  <div class="app">
    <Sidebar ref="sidebarComponent" />
    <PresetPrompt v-if="showPopup" @closePopup="showPopup = false" @addPrompt="loadPrompts"
     @deletePrompt="loadPrompts"/>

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
            <select v-model="selectedPrompt" @change="definePrompt(selectedPrompt)">              
              <option v-for="(prompt, index) in Object.entries(prompts)" :key="index"> {{prompt[0]}} </option>
            </select>
            
            <button @click="addPreset"> + Agregar Prompt </button>
          </div>  
         
          <div class="textbox">
            <textarea v-model="inputDescription" placeholder="Describe el checklist que necesitas..."></textarea>
          </div>

          <button @click="sendPreset"> Enviar </button>
        </div>  

        
        <div v-if="docAdded" class="right-panel">
          <h3>Preview</h3>

          <div v-if="isLoading" class="loading-spinner">
            <p>Cargando...</p>
            <div class="spinner"></div>
          </div>

          <div v-else>
            <h4>Nombre: {{ this.records[this.actualRecord][2].name }}</h4>
            <p> {{ this.records[this.actualRecord][2].description }}</p>

            <div v-for="list in this.records[this.actualRecord][2].checklists" :key="list.name">
              <p class="list-title"> {{ list.name }} </p>

              <ul v-for="section in list.sections" :key="section.name">
                <p class="section-title"> {{ section.name }} </p>

                <ul v-for="question in section.questions" :key="question.name" class="question-item">
                  <li> {{   question.name }} </li> 
                </ul>
              </ul>
            </div>

            <div class="preview-btns">
              <div class="other-previews">
                <button class="other-preview-btn" @click="previousPreview"> Preview anterior</button>
                <button class="other-preview-btn" @click="nextPreview"> Preview siguiente</button>
              </div>
              <button class="use-template-btn" @click="useBase"> Utilizar esta base</button>
            </div>
          </div>       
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
import { getObjectbyId, getObjectDocumentbyId, postPreviewWorkflow, getPreviewWorkflow, postWorkflow, getPresetPrompts } from '@/api/api';
import PresetPrompt from '@/components/PresetPrompt.vue';
import Sidebar from '@/components/Sidebar.vue';

export default {
  components: {
    Sidebar,
    PresetPrompt,
  },
  data() {
    return {
      token: null,
      objectId: null,
      object: null,
      documentId: null,
      document: null,

      prompts: {"":""},
      inputDescription: "",
      selectedPrompt: "",
      showPopup: false,

      isLoading: false,
      isAgreed: false,
      docAdded: false,
      newChecklist: false,      
      jobId: "",
      statusPreview: "",
      preview: [],
      records: [[]],
      actualRecord: -1,
      lastRecord: -1,
      workflow: null,
    };
  },
  async created() {
    this.objectId = this.$route.params.objectId;
    this.documentId = this.$route.params.documentId;
    this.token = sessionStorage.getItem('authToken');
    await this.loadData();
    this.records = [[]];
    this.lastRecord = -1;
  },
  methods: {
    loadData() {
      getObjectbyId(this.token, this.objectId)
        .then((response) => {
          this.object = response.data;
          this.loadDocument();
          this.loadPrompts();
        })
        .catch((error) => {
          console.error("Error fetching object:", error);
        });
    },
    loadDocument() {
      getObjectDocumentbyId(this.token, this.objectId, this.documentId)
        .then((response) => {
          this.document = response.data;
        })
        .catch((error) => {
          console.error("Error fetching document:", error)
        });
    },
    loadPrompts() {
      getPresetPrompts(this.token)
        .then((response) => {
          response.data.forEach((d) => {
            this.prompts[d.title] = d.description;
          }); 
        })
        .catch((error) => {
          console.log("Error fetching prompts:", error);
        });
    },
    addPreset() {
      this.showPopup = true;
    },
    definePrompt(prompt) {
      this.selectedPrompt = prompt;
      this.inputDescription = this.prompts[prompt];
    },
    sendPreset() {
      this.isLoading = true;
      if (this.selectedPrompt === "")
        this.selectedPrompt = this.inputDescription;
      postPreviewWorkflow(this.token, this.selectedPrompt, this.inputDescription, this.document.url)
        .then((response) => {
          this.jobId = response.data.jobId;
          this.isLoading = true;
          this.showPreview();
        })
        .catch((error) => {
          console.error("Error posting preview:", error)
        })
        .finally(() => {
        //this.isLoading = false;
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
          if (this.statusPreview === "Job is active") {
            console.log("El trabajo aún está activo, reintentando...");
            this.isLoading = true;
            setTimeout(() => {
              this.checkPreviewStatus();
            }, 1000); 
          } else {
            console.log("Trabajo completado");
            this.lastRecord += 1;
            this.actualRecord = this.lastRecord;
            this.records[this.lastRecord] = [this.selectedPrompt, this.inputDescription, this.preview];
            this.isLoading = false;
          }
        })
        .catch((error) => {
          console.error("Error fetching preview:", error);
          this.isLoading = false;
        });
    },
    fetchPreview() {
      return getPreviewWorkflow(this.token, this.jobId)
      .then((response) => {
        this.statusPreview = response.data.status;
        this.preview = response.data.result.workflow;
      })
      .catch((error) => {
        console.log("Error fetching preview:", error)
      })
    },
    previousPreview() {
      this.actualRecord = Math.max(0, this.actualRecord - 1);
      this.definePrompt(this.records[this.actualRecord][0]);
    },
    nextPreview() {
      this.actualRecord = Math.min(this.lastRecord, this.actualRecord + 1);
      this.definePrompt(this.records[this.actualRecord][0]);
    },
    useBase() {
      this.docAdded = false;
      this.newChecklist = true;
      this.postNewWorkflow();     
    },
    postNewWorkflow() {
      postWorkflow(this.token, this.objectId, this.records[this.actualRecord][2])
        .then(() => {
          console.log("RESPONSE WORKFLOW");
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
  margin: 15px;
  border-radius: 10px;
  box-shadow: 0px 0px 10px rgba(0, 0, 0, 0.1);
  max-height: 80vh;
  overflow-y: auto;
}

.list-title {
    font-weight: bold;
    margin-top: 1.5rem;
    color: #372f9d; /* Azul oscuro */
    border-bottom: 2px solid #372f9d;
}

.section-title {
    font-weight: bold;
    margin-top: 1rem;
    color: #00509E; /* Azul intermedio */
}

.questions-list {
    margin-left: 2rem;
    padding-left: 1rem;
    list-style-type: circle;
}

.question-item {
    font-size: 1rem;
    color: #333; /* Gris oscuro */
    margin-top: 0.5rem;
}

.loading-spinner {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}

.spinner {
  width: 40px;
  height: 40px;
  border: 4px solid rgba(0, 0, 0, 0.1);
  border-top: 4px solid #4a47a3;
  border-radius: 50%;
  animation: spin 1s linear infinite;
}

@keyframes spin {
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
}

.info-box {
  background-color: #e6f7ff;
  padding: 20px;
  margin-bottom: 20px;
  border-radius: 5px;
  margin-top: 15px;
}

.object-info, .dropdown, .textbox, .checkbox {
  margin-bottom: 20px;
}

.other-previews {
  display: flex;
  margin-top: 5px;
  margin-bottom: 5px;
}

.other-preview-btn {
  background-color: #8affd4;
  color: #372f9d;
  border: none;
  padding: 10px 20px;
  border-radius: 5px;
  cursor: pointer;
}

.other-preview-btn:hover {
  background-color: #80d7b7;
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
.preview-btns {
  display: flex;
  flex-direction: column;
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
  margin: 5px;
}

button:hover {
  background-color: #3b379a;
}
</style>
