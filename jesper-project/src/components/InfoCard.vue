<template>
    <div class="info-item">
      <h6>{{ title }}</h6>
      <div v-if="isEditing">
        <input 
          type="text" 
          v-model="editableInfo" 
          @blur="saveEdit" 
          @keyup.enter="saveEdit"
        />
      </div>
      <div v-else @click="enableEditing">
        <span>{{ editableInfo }}</span>
      </div>
    </div>
  </template>
  
  <script>
  export default {
    props: {
      title: String,
      info: String,
    },
    data() {
      return {
        isEditing: false,
        editableInfo: this.info,
      };
    },
    methods: {
      enableEditing() {
        this.isEditing = true;
      },
      saveEdit() {
        this.isEditing = false;
        this.$emit('update-info', this.editableInfo || '-');
      },
    },
    watch: {
      info(newValue) {
        this.editableInfo = newValue;
      },
    },
  };
  </script>
  
  <style scoped>
  h6 {
    color: #615b78;
  }
  .info-item {
    display: flex;
    flex-direction: column;
    background-color: white;
    padding: 15px;
    border-radius: 5px;
    box-shadow: 0 2px 5px rgba(0, 0, 0, 0.1);
    cursor: pointer;
  }
  input {
    width: 100%;
    padding: 5px;
    border: 1px solid #ccc;
    border-radius: 5px;
    font-size: 14px;
  }
  </style>
  