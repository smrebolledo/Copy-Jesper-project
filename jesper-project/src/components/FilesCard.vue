<template>
<div class="files-section">
    <div class="files-head">
        <h5>
            <img src="@/assets/icons/Copy.svg" class="small-logo" alt="icono" />
            Archivos asociados
        </h5>
        <div class="btn-box">
            <button class="add-file-btn" @click="addDocument">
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
        <div v-for="(doc, index) in this.documents" :key="doc.id" 
            :ref="'documentSection'"
            @click="selectDocument(doc.id, index)"
            class="file-item">
            <span class="file-icon">📄</span>
            <p>{{ doc.name }}</p>
        </div>                                
    </div>
</div>

</template>
        
<script>
import { getObjectDocuments, postDocument } from '@/api/api.js';
export default {
    props: {
        'my_token': String,
        'my_id': String
    },
    data() {
        return {
            documents: [],
            newFile: "",
            selectedDocumentId: null,
        };
    },
    methods: {
        loadDocuments() {
            getObjectDocuments(my_token, my_id)
            .then((response) => {
                this.documents = response.data;
                console.log("DOCUMENTS", response.data);
            })
            .catch((error) => {
                console.error("Error fetching Documents:", error)
            });
        },  
        addDocument() {
            postDocument(my_token, this.file);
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
}
</script>

<style scoped>
h5 {
    color: #453da4;
}
hr {
    margin-top: 5px;
    color: #e2e2ef;
}
.small-logo {
  max-width: 20px;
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
.add-file-btn {
    background-color: #f5f5f7;
    color: #3d3d3d;
    border: none;
    padding: 10px 20px;
    border-radius: 5px;
    cursor: pointer;
}
</style>