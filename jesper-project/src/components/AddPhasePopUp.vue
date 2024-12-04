<template>
    <div class="popup-overlay" v-if="isOpen">
      <div class="popup">
        <div class="titles">
          <h2>Crear etapa</h2>
          <p>Define la configuración general de la etapa</p>
        </div>

        <div class="type">
            <Dropdown :options="['Checklist', 'Caracterización']" title="Selecciona una opción" width="347px" :disabled="false" @select-option="handleDropdownSelection"/>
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
          <button class="close-button" @click="closePopup">Cancelar</button>
          <button class="accept-button" @click="handleSubmit">Aceptar</button>
        </div>
      </div>
    </div>
  </template>
  
  <script>
  import Dropdown from '@/components/Checklists/Dropdown.vue';
  import { postChecklist } from '@/api/api';

  export default {
    props: {
      isOpen: Boolean,
      workflowId: Number
    },
    components: {
      Dropdown,
    },
    data() {
      return {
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
          const response = await postChecklist(this.token, this.workflowId, this.phaseName, this.phaseDescription, this.selectedOption);
          this.id = response.data.id;
          this.$emit('navigateToNewPhase', this.workflowId, response.data);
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
  background-color: white;
  padding: 40px;
  border-radius: 8px;
  height: 396px;
  width: 385px;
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

.titles h2{
  font-size: 18px;
  font-weight: 600;
}

.titles p{
  font-size: 13px;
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
  justify-content: flex-end;
  margin-top: 15px;
}

.popup-buttons .accept-button {
  color: white;
  background-color: #372F9D;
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
  