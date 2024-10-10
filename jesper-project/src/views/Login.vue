<template>
    <div class="login-register-page">
      <Sidebar ref="sidebarComponent"/>
      <div class="form-container">
        <h2 class="form-title">{{ isLogin ? 'Iniciar Sesión' : 'Registrarse' }}</h2>
        <form @submit.prevent="handleSubmit" class="login-register-form">
            <input
            type="text"
            v-model="name"
            placeholder="Name"
            class="form-input"
            required
            />
            <input
            type="email"
            v-model="email"
            placeholder="Email"
            class="form-input"
            required
            />
            <input
            type="password"
            v-model="password"
            placeholder="Password"
            class="form-input"
            required
            />
            <button type="submit" class="submit-button">{{ isLogin ? 'Iniciar Sesión' : 'Registrarse' }}</button>
        </form>
        <button class="toggle-button" @click="toggleForm">{{ isLogin ? 'Registrarse' : 'Iniciar Sesión' }}</button>
      </div>
    </div>
  </template>
  
  <script>
  import Sidebar from '@/components/Sidebar.vue';
  import { postLogin, postRegister } from '@/api/api.js';
  
  export default {
    components: {
      Sidebar
    },
    data() {
      return {
        isLogin: true,
        name: '',
        email: '',
        password: ''
      };
    },
    methods: {
      async handleSubmit() {
        try {
            if (this.isLogin) {
            const response = await postLogin(this.name, this.password, this.email);
            console.log('Login successful:', response.data);
            } else {
            const response = await postRegister(this.name, this.password, this.email);
            console.log('Registration successful:', response.data);
            }
            this.$router.push('/');
            const token = response.data.token;
            sessionStorage.setItem('authToken', token);
        } catch (error) {
            console.error('Error during login/registration:', error);
        }
      },
      toggleForm() {
        this.isLogin = !this.isLogin;
        this.name = '';
      }
    }
  };
  </script>
  
  <style scoped>
  .login-register-page {
    display: flex;
    height: 100vh; /* Full screen height */
    background-color: var(--background);
  }
  
  .form-container {
    margin: auto; /* Center the form */
    background-color: white;
    border-radius: 8px;
    padding: 20px;
    box-shadow: 0px 4px 20px rgba(0, 0, 0, 0.1);
    max-width: 400px; /* Set max width for the form */
    width: 100%; /* Make it responsive */
  }
  
  .form-title {
    text-align: center;
    margin-bottom: 20px;
  }
  
  .form-input {
    width: 100%;
    padding: 10px;
    border-radius: 4px;
    border: 1px solid #ccc;
    margin-bottom: 15px;
  }
  
  .submit-button {
    width: 100%;
    padding: 10px;
    background-color: var(--purple); /* Use the purple color from the root variables */
    color: white;
    border: none;
    border-radius: 8px;
    cursor: pointer;
  }

  
  .toggle-button {
    display: block;
    margin: 10px auto;
    background: none;
    border: none;
    color: var(--purple);
    cursor: pointer;
    text-align: center;
  }
  
  .toggle-button:hover {
    text-decoration: underline;
  }
  </style>
  