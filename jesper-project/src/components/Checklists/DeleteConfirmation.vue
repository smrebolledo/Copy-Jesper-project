<template>
    <div class="popup-container" v-if="isVisible">
      <div class="popup-message">
        <p>¿Estás seguro de que deseas borrar {{ view }}?</p>
        <div class="popup-actions">
          <button @click="confirmDelete" class="confirm-btn">Sí</button>
          <button @click="cancelDelete" class="cancel-btn">No</button>
        </div>
      </div>
    </div>
  </template>
  
  <script>
  export default {
    props: {
        view: String
    },
    data() {
      return {
        isVisible: false,
      };
    },
    methods: {
      showPopup() {
        this.isVisible = true;
      },
      confirmDelete() {
        this.isVisible = false;
        this.$emit("confirm");
      },
      cancelDelete() {
        this.isVisible = false;
      },
    },
  };
  </script>
  
  <style scoped>
  .popup-container {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background-color: rgba(0, 0, 0, 0.4);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 1000;
  }
  
  .popup-message {
    background-color: #fff;
    padding: 20px;
    border-radius: 10px;
    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
    text-align: center;
  }
  
  .popup-message p {
    margin: 0 0 20px;
  }
  
  .popup-actions {
    display: flex;
    justify-content: center;
    gap: 10px;
  }
  
  .confirm-btn {
    background-color: #ff4d4f;
    border: none;
    padding: 10px 20px;
    color: white;
    cursor: pointer;
    border-radius: 5px;
  }
  
  .cancel-btn {
    background-color: #ccc;
    border: none;
    padding: 10px 20px;
    cursor: pointer;
    border-radius: 5px;
  }
  </style>
  