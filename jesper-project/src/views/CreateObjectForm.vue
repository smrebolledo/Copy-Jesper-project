<template>
  <div class="app">
    <Sidebar />
    <div class="content">
      <header class="header">
        <h2>Crear Nuevo Objeto</h2>
      </header>
      <form @submit.prevent="createObject">
        <div class="form-group">
          <label>Nombre</label>
          <input type="text" v-model="newObject.name" required />
        </div>
        <div class="form-group">
          <label>Descripción</label>
          <input type="text" v-model="newObject.description" />
        </div>
        <div class="form-group">
          <label>Código</label>
          <input type="text" v-model="newObject.code" />
        </div>
        <div class="form-group">
          <label>Número de Serie</label>
          <input type="text" v-model="newObject.serialNumber" />
        </div>
        <div class="form-group">
          <label>Compañía</label>
          <input type="text" v-model="newObject.company" />
        </div>
        <div class="button-group">
          <button type="submit" class="save-btn">Guardar</button>
          <button type="button" class="cancel-btn" @click="navigateToList">Cancelar</button>
        </div>
      </form>
    </div>
  </div>
</template>

<script>
import Sidebar from '@/components/Sidebar.vue';
import { postNewObject } from '@/api/api.js';

export default {
  components: {
    Sidebar
  },
  data() {
    return {
      token: sessionStorage.getItem('authToken'),
      newObject: {
        id: 11111,
        name: '',
        description: '',
        code: '',
        serialNumber: '',
        company: '',
      },
    };
  },
  methods: {
    createObject() {
      this.postObject();
      this.$router.push({ name: 'ListObjetos', query: { newObject: JSON.stringify(this.newObject) } });
    },
    navigateToList() {
      this.$router.push({ name: 'ListObjetos' });
    },
    async postObject() {
      try {
          const response = await postNewObject(this.token, this.newObject);
          console.log(`Created object:`, response.data);
      } catch (error) {
          console.error("Error updating object:", error);
      }
    },
  },
};
</script>

<style scoped>
.form-group {
  margin-bottom: 15px;
}
.form-group label {
  display: block;
  margin-bottom: 5px;
}
.form-group input {
  width: 100%;
  padding: 10px;
  border: 1px solid #ccc;
  border-radius: 5px;
}
.button-group {
  display: flex;
  justify-content: flex-start;
  gap: 10px;
}
.save-btn {
  background-color: #372F9D;
  color: white;
  border: none;
  padding: 10px 20px;
  border-radius: 5px;
  cursor: pointer;
}
.cancel-btn {
  background-color: #ccc;
  color: black;
  border: none;
  padding: 10px 20px;
  border-radius: 5px;
  cursor: pointer;
}
</style>
