<template>
    <div class="popup-container" v-if="isVisible">
      <div class="popup-message">
        <p>{{ view }} actualizada exitosamente</p>
        <button @click="closePopup">Cerrar</button>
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
        setTimeout(() => {
          this.isVisible = false;
        }, 3000);
      },
      closePopup() {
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
    margin: 0 0 10px;
  }
  
  .popup-message button {
    background-color: #1ed08f;
    border: none;
    padding: 10px 20px;
    color: white;
    cursor: pointer;
    border-radius: 5px;
  }
  </style>
  