<template>
    <div class="popup-overlay" v-if="isOpen">
      <div class="popup">
        <h2>Añadir Etapa</h2>
        <label for="phase-type">Tipo:</label>
        <select v-model="selectedType" id="phase-type">
          <option value="checklist">Checklist</option>
          <option value="caracterizacion">Caracterización</option>
        </select>
  
        <label for="phase-name">Nombre:</label>
        <input type="text" id="phase-name" v-model="phaseName" placeholder="Nombre de la etapa" />
  
        <div class="popup-buttons">
          <button @click="addPhase">Añadir</button>
          <button @click="closePopup">Cancelar</button>
        </div>
      </div>
    </div>
  </template>
  
  <script>
  export default {
    props: ['isOpen'],
    data() {
      return {
        selectedType: 'checklist',
        phaseName: '',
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
    background-color: white;
    padding: 20px;
    border-radius: 8px;
    width: 300px;
    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  }
  
  .popup h2 {
    margin-top: 0;
  }
  
  .popup-buttons {
    display: flex;
    justify-content: space-between;
    margin-top: 15px;
  }
  </style>
  