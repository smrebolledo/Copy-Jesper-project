<template>
    <div class="popup-overlay" v-if="isOpen">
      <div class="popup">
        <h2>Añadir Etapa</h2>

        <div class="type">
            <Dropdown :options="['Checklist', 'Caracterizacion']" title="Tipo" width="120px" @select-option="handleDropdownSelection"/>
        </div>

        <div class="name">
            <label for="phase-name">Nombre:</label>
            <input type="text" id="phase-name" v-model="phaseName" placeholder="" />
        </div>

        <div class="description">
            <label for="phase-description">Descripción:</label>
            <input type="text" id="phase-description" v-model="phaseDescription" placeholder="" />
        </div>
  
        <div class="popup-buttons">
          <button @click="handleSubmit">Añadir</button>
          <button @click="closePopup">Cancelar</button>
        </div>
      </div>
    </div>
  </template>
  
  <script>
  import Dropdown from '@/components/Dropdown.vue';
  import { postNewChecklist } from '@/api/api';

  export default {
    props: ['isOpen'],
    components: {
      Dropdown,
    },
    data() {
      return {
        workflowId: this.$route.params.workflowId,
        token: sessionStorage.getItem('authToken'),
        id: null,
        selectedType: 'checklist',
        phaseName: '',
        phaseDescription: '',
        selectedOption: '',
      };
    },
    methods: {
      addPhase() {
        if (this.phaseName.trim()) {
          const newPhase = {
            id: Date.now(),
            name: this.phaseName,
            type: this.selectedType,
          };
          this.$emit('add-phase', newPhase);
          this.closePopup();
        } else {
          alert('Por favor, introduce un nombre.');
        }
      },

      handleDropdownSelection(option) {
        this.selectedOption = option;
      },

      closePopup() {
        this.$emit('close-popup');
      },

      handleSubmit() {
        if (!this.phaseName.trim()) {
          alert('Por favor, introduce un nombre.');
          return;
        }

        if (!this.selectedOption) {
          alert('Por favor, selecciona un tipo.');
          return;
        }

        this.postNewChecklist();
      },

      async postNewChecklist() {
        try {
          const response = await postNewChecklist(this.token, this.workflowId, this.phaseName);
          this.id = response.data.id;
          this.$emit('navigateToNewPhase', response.data.id);
        } catch (error) {
          console.error("Error posting new checklist:", error);
        }
      },

    },
  };
  </script>
  
  <style>
  .popup-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
}

.popup {
  display: flex;
  flex-direction: column;
  gap: 20px;
  background-color: #FAFAFB;
  padding: 40px;
  border-radius: 8px;
  height: auto;
  width: 500px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
}

.popup label {
  font-size: 13px;
  margin-right: 15px;
}

.type {
  margin-top: 10px;
  display: flex;
  z-index: 1050;
}

.name, .description {
  position: relative;
  margin-top: 20px;
}

.name input, .description input {
  width: 100%;
  padding: 10px;
  font-size: 14px;
  border: 1px solid #372F9D;
  border-radius: 4px;
  transition: padding-top 0.2s;
}

.name input:focus, 
.name input:not(:placeholder-shown) {
  padding-top: 20px;
}

.description input:focus, 
.description input:not(:placeholder-shown) {
  padding-top: 20px;
}

.name label, .description label {
  position: absolute;
  top: 10px;
  left: 10px;
  color: #aaa;
  font-size: 14px;
  transition: 0.2s;
  pointer-events: none;
}

.name input:focus + label, 
.name input:not(:placeholder-shown) + label {
  top: -10px;
  left: 10px;
  font-size: 12px;
  color: #372F9D;
}

.description input:focus + label, 
.description input:not(:placeholder-shown) + label {
  top: -10px;
  left: 10px;
  font-size: 12px;
  color: #372F9D;
}

.popup h2 {
  margin-top: 0;
}

.popup-buttons {
  display: flex;
  justify-content: space-between;
  margin-top: 15px;
}

.popup-buttons button {
  height: 44px;
  display: flex;
  align-items: center;
  border: none;
  border-radius: 8px;
  background-color: #FAFAFB;
  color: #372F9D;
  padding: 7px 20px;
  cursor: pointer;
}

  </style>
  