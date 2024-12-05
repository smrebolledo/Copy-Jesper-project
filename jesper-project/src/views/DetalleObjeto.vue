<template>
<div class="app">
    <Sidebar />
    <div class="content">
        <header class="header">
            <div>
                <h4 class="porpol">Detalle del objeto</h4>
                <h2>{{ this.object.name }}</h2>
            </div>
            <div class="btn-box">
                <button class="edit-btn" @click="editarObjeto">
                    <img src="@/assets/icons/Flow.svg" class="small-logo" alt="icono" />
                    Editar
                </button>
                <button class="grayish-btn" @click="goBack">
                    <img src="@/assets/icons/LeftArrow.svg" class="small-logo" alt="icono" />
                    Volver
                </button>
            </div>
        </header>
        <hr />
        <div class="details">
            <div class="info-grid">
            <InfoCard 
                title="Tipo" 
                :info="this.object.type || '-'" 
                @update-info="updateObject('type', $event)" 
            />
            <InfoCard 
                title="N° de Serie" 
                :info="this.object.serialNumber || '-'" 
                @update-info="updateObject('serialNumber', $event)" 
            />
            <InfoCard 
                title="Código" 
                :info="this.object.code || '-'" 
                @update-info="updateObject('code', $event)" 
            />
            <InfoCard 
                title="Marca" 
                :info="this.object.brand || '-'" 
                @update-info="updateObject('brand', $event)" 
            />
            <InfoCard 
                title="Modelo" 
                :info="this.object.model || '-'" 
                @update-info="updateObject('model', $event)" 
            />
            <InfoCard 
                title="Compañía" 
                :info="this.object.originCompany || '-'" 
                @update-info="updateObject('company', $event)" 
            />
        </div>
        <div class="description-section">
            <InfoCard 
                title="Descripción" 
                :info="this.object.description || '-'" 
                @update-info="updateObject('description', $event)" 
            />
        </div>
        </div>
        <hr />

        <div v-if="isUploading" class="upload-popup">
            <p>Subiendo Archivo...</p>
            <div class="spinner"></div>
        </div>

        <div class="tags-and-files">
            <TagsCard />
            <div class="files-section">
                <div class="files-head">
                    <h5>
                        <img src="@/assets/icons/Copy.svg" class="small-logo" alt="icono" />
                        Archivos asociados
                    </h5>

                    <div class="btn-box">
                        <input class="hidden-input" type="file" ref="fileInput" @change="handleFileUpload" accept=".pdf"/>
                        <button class="add-file-btn" @click="triggerFileInput">
                            <img src="@/assets/icons/Plus-Purple.svg" class="small-logo" alt="icono" />
                            Añadir
                        </button>
                        <button class="generate-flow-btn" @click="generateFlow">
                            <img src="@/assets/icons/Sparkle.svg" class="small-logo" alt="icono" />
                            Generar flujo
                        </button>
                    </div>
                </div>
                <hr />              
                <div class="files">
                    <div v-for="(doc) in this.documents" :key="doc.id" 
                        :class="['file-item', { selected: selectedDocumentId === doc.id }]"
                        @click="selectDocument(doc.id)" 
                    >
                        <div style="display: flex;">
                            <span class="file-icon">📄</span>
                            <p>{{ doc.name }}</p>
                        </div>                        
                        <button @click="removeDocument(doc.id)" class="delete-button">
                            <img src="@/assets/icons/Trash.svg" class="small-logo" alt="icono" />
                        </button>
                    </div>                                
                </div>
            </div>
        </div>
        <Chat />
    </div>
</div>
</template>
  
<script>
import Sidebar from '@/components/Sidebar.vue';
import InfoCard from '@/components/InfoCard.vue';
import TagsCard from '@/components/TagsCard.vue';
import Chat from '@/components/Chat.vue';
import { getObjectbyId, getObjectDocuments, postPdf, postDocument, deleteDocument, patchObject } from '@/api/api.js';

export default {
    components: {
    Sidebar,
    InfoCard,
    TagsCard,
    Chat
    },
    data() {
        return {
            id: null,
            token: null,
            object: null,
            documents: [],
            newFile: null,
            selectedDocumentId: null,
            isUploading: false, 
        };
    },
    async created() {
        this.id = this.$route.params.objectId;
        this.token = sessionStorage.getItem('authToken');
        this.loadObject();
    },
    methods: {
        loadObject() {
            getObjectbyId(this.token, this.id)
            .then((response) => {
                this.object = response.data;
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
            })
            .catch((error) => {
                console.error("Error fetching Documents:", error)
            });
        }, 
        triggerFileInput() {
            this.$refs.fileInput.click();
        }, 
        handleFileUpload(event) {
            this.newFile = event.target.files[0];
            if (this.newFile) {
                const isPdf = this.newFile.type === 'application/pdf';
                if (!isPdf) {
                    alert('Solo se permiten archivos PDF.');
                    return;
                }
                this.addDocument();
            }            
        },
        addDocument() {
            this.isUploading = true;
            const formData = new FormData();
            formData.append('files', this.newFile);

            postPdf(this.token, formData)
            .then(response => {
                console.log('Archivo subido exitosamente:');
                const document = response.data;
                this.postDocument(document);
            })
            .catch(error => {
                console.error('Error al subir el archivo:', error);
            })
            .finally(() => {
                this.isUploading = false;
            });
        },
        postDocument(document) {
            document.urls.forEach(url => {
                postDocument(this.token, this.id, this.newFile.name, url)
                .then(() => {
                    this.loadDocuments();
                })
                .catch(error => {
                    console.error('Error al postear el archivo:', error);
                });           
            });
            
        },
        selectDocument(id) {
            /* const section = this.$refs.documentSection[index];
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
            } */
            if (this.selectedDocumentId === id) {
                this.selectedDocumentId = null;
            } else {
                this.selectedDocumentId = id;
            }
        },
        removeDocument(id) {
            deleteDocument(this.token, this.id, id)
            .then(() => {
                this.loadDocuments();
            })
            .catch((error) => {
                console.error("Error deleting prompt:", error)
            });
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
        },
        async updateObject(key, value) {
            try {
                const updatedField = { [key]: value };
                await patchObject(this.token, this.id, updatedField);
                this.object[key] = value;
            } catch (error) {
                console.error("Error updating object:", error);
            }
        },
        goBack() {
            this.$router.push({
                name: 'ListObjetos'
            });
        }
    },
};
</script>
  
<style scoped>
hr {
    margin-top: 5px;
    color: #e2e2ef;
}
h5 {
    color: #453da4;
}
.small-logo {
  max-width: 20px;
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
}    
.hidden-input {
    display: none;
}
.details {
    display: flex;
    flex-flow: column nowrap
}  
.info-grid {
    display: grid;
    grid-template-columns: 1fr 1fr 1fr;
    gap: 10px;
}    
.description-section {
    margin-top: 10px;
    margin-bottom: 10px;
    border-radius: 5px;
}    
.tags-and-files {
    display: grid;
    grid-template-columns: 1fr 2fr;
    gap: 10px;
    max-height: 20%;
}
.files-section {
    width: auto;
    background-color: white;
    padding: 15px;
    border-radius: 5px;
    box-shadow: 0 2px 5px rgba(0, 0, 0, 0.1);
}
.files-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
}
.files {
    display: flex;
    flex-direction: column;
    gap: 10px;
    max-height: 30vh;
    overflow-y: auto;
}
.file-item {
    display: flex;
    align-items: center;
    background-color: white;
    padding: 10px;
    border-radius: 5px;
    box-shadow: 0 2px 5px rgba(0, 0, 0, 0.1);
    justify-content: space-between;
    cursor: pointer;
}   
.file-item.selected {
    background-color: #dbeaff;
}
.file-icon {
    font-size: 24px;
    margin-right: 10px;
}
.generate-flow-btn {
    background-color: #8affd4;
    color: #372f9d;
    border: none;
    padding: 10px 20px;
    border-radius: 5px;
    cursor: pointer;
}
.btn-box {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 5px;
} 
.edit-btn {
    background-color: #372F9D;
    color: white;
    border: none;
    padding: 10px 20px;
    border-radius: 5px;
    cursor: pointer;
}
.grayish-btn, .add-file-btn {
    background-color: #f5f5f7;
    color: #3d3d3d;
    border: none;
    padding: 10px 20px;
    border-radius: 5px;
    cursor: pointer;
}
.porpol {
    color: #372F9D;
}
.delete-button {
    background: transparent;
    border: none;
    cursor: pointer;
    font-size: 1rem;
    color: #f00;
}
.upload-popup {
    position: fixed;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    background: #372f9d;
    color: white;
    padding: 20px;
    border-radius: 10px;
    z-index: 1000;
    font-size: 18px;
    text-align: center;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
}
.spinner {
  width: 40px;
  height: 40px;
  border: 4px solid rgba(0, 0, 0, 0.1);
  border-top: 4px solid white;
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
</style>
  