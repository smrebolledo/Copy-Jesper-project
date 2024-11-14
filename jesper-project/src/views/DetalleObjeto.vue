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
                <button class="grayish-btn" @click="editarObjeto">
                    <img src="@/assets/icons/LeftArrow.svg" class="small-logo" alt="icono" />
                    Volver
                </button>
            </div>
        </header>
        <hr />
        <div class="details">
            <div class="info-grid">
                <InfoCard title="Tipo" :info="this.object.type || '-'"/>
                <InfoCard title="N° de Serie" :info="this.object.serialNumber|| '-'"/>
                <InfoCard title="Código" :info="this.object.code|| '-'"/>
                <InfoCard title="Marca" :info="this.object.company || '-'"/>
                <InfoCard title="Modelo" :info="this.object.company || '-'"/>
                <InfoCard title="Compañía" :info="this.object.company || '-'"/>
            </div>
            <div class="description-section">
                <InfoCard title="Descripción" :info="this.object.description || '-'" />
            </div>
        </div>
        <hr />
        <div class="tags-and-files">
            <TagsCard />
            <FilesCard id="my_files" :my_token="this.token" :my_id="this.id"/>
            <!-- <div class="files-section">
                <div style="display: flex;">
                    <h3>Archivos asociados</h3>
                    <div class="btn-box">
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
            </div> -->
        </div>
        <Chat />
    </div>
</div>
</template>
  
<script>
import Sidebar from '@/components/Sidebar.vue';
import InfoCard from '@/components/InfoCard.vue';
import TagsCard from '@/components/TagsCard.vue';
import FilesCard from '@/components/FilesCard.vue';
import Chat from '@/components/Chat.vue';
import { getObjectbyId, getObjectDocuments, postDocument } from '@/api/api.js';

export default {
    components: {
    Sidebar,
    InfoCard,
    TagsCard,
    FilesCard,
    Chat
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
                // this.loadDocuments();
                var f = document.getElementById("my_files");
                if (f) {
                    f.loadDocuments();
                }
            })
            .catch((error) => {
                console.error("Error fetching object:", error);
            });
        },
        // loadDocuments() {
        //     getObjectDocuments(this.token, this.id)
        //     .then((response) => {
        //         this.documents = response.data;
        //         console.log("DOCUMENTS", response.data);
        //     })
        //     .catch((error) => {
        //         console.error("Error fetching Documents:", error)
        //     });
        // },  
        // addDocument() {
        //     postDocument(this.token, this.file);
        // },
        // selectDocument(id, index) {
        //     const section = this.$refs.documentSection[index];
        //     if (this.selectedDocumentId === id){
        //     section.style.backgroundColor = 'white';
        //     this.selectedDocumentId = null;
        //     }
        //     else
        //     {
        //     if (this.selectedDocumentId !== null) {
        //         this.$refs.documentSection[index].style.backgroundColor = 'white';
        //     }
        //     section.style.backgroundColor = '#dbeaff';
        //     this.selectedDocumentId = id;
        //     }
        // },
        // generateFlow() {
        //     if (this.selectedDocumentId !== null){
        //     this.$router.push({
        //         name: 'GenerarFlujo',
        //         params: { objectId: this.id, documentId: this.selectedDocumentId},
        //     });
        //     }
        //     else {
        //     alert("Ningún documento ha sido seleccionado")
        //     }      
        // }
    },
};
</script>
  
<style scoped>
hr {
    color: #e2e2ef;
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
}
/* .files-section {
    width: 55%;
    background-color: white;
    padding: 15px;
    border-radius: 5px;
    box-shadow: 0 2px 5px rgba(0, 0, 0, 0.1);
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
.generate-flow-btn {
    margin-top: 10px;
    background-color: #8affd4;;
    color: #372f9d;
    border: none;
    padding: 10px 20px;
    border-radius: 5px;
    cursor: pointer;
} */
.btn-box {
    display: flex;
    justify-content: space-around;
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
</style>
  