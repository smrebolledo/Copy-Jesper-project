<template>
    <div class="popup-overlay" v-if="isOpen">
      <div class="popup">
        <h2>Añadir Etapa</h2>

        <div>
            <label for="phase-type">Tipo:</label>
            <Dropdown :options="['Checklist', 'Caracterizacion']" title="tipo" width="120px" @select-option="handleDropdownSelection"/>
        </div>

        <div>
            <label for="phase-name">Nombre:</label>
            <input type="text" id="phase-name" v-model="phaseName" placeholder="Nombre de la etapa" />
        </div>
  
        <div class="popup-buttons">
          <button @click="addPhase">Añadir</button>
          <button @click="closePopup">Cancelar</button>
        </div>
      </div>
    </div>
  </template>
  
  <script>
  import Dropdown from '@/components/Dropdown.vue';

  export default {
    props: ['isOpen'],
    components: {
      Dropdown,
    },
    data() {
      return {
        selectedType: 'checklist',
        phaseName: '',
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
    width: 400px;
    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  }

  .popup label {
    font-size: 13px;
    margin-right: 15px;
  }
  
  .popup h2 {
    margin-top: 0;
  }

  .popup-buttons {
    display: flex;
    justify-content: space-between;
    margin-top: 15px;
  }
  
  .popup-buttons button{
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
  