<template>
    <div class="dropdown-container" :style="{ width: width }">
      <label class="dropdown" @click="toggleDropdown">
        <img src="@/assets/icons/User.svg" alt="user" class="user">
      </label>
      <ul v-if="dropdownOpen" class="dropdown-options">
        <li @click="logout">Logout</li>
      </ul>
    </div>
  </template>
  
  <script>
  export default {
    data() {
      return {
        dropdownOpen: false,
      };
    },
    methods: {
      toggleDropdown() {
        this.dropdownOpen = !this.dropdownOpen;
      },
      logout() {
        this.dropdownOpen = false;
        this.$emit('logout');
      },
    },
  };
  </script>
  
  <style scoped>
  .dropdown-container {
    font-size: 13px;
    padding: 0px 15px;
    position: relative;
    display: inline-block;
  }
  
  .dropdown {
    cursor: pointer;
    background-color: #FFF;
    display: flex;
    align-items: center;
    justify-content: space-between;
  }
  
  .dropdown-options {
    position: absolute;
    top: 100%;
    left: 0;
    background-color: white;
    border: 1px solid #ccc;
    border-radius: 4px;
    list-style-type: none;
    padding: 0;
    margin: 0;
    width: 82px;
  }
  
  .dropdown-options li {
    padding: 10px;
    cursor: pointer;
    transition: background-color 0.2s ease;
  }
  
  .dropdown-options li:hover {
    background-color: #f0f0f0;
  }

  </style>
  