<template>
    <button @click="handleClick">Jesper App</button>
  </template>
  
  <script>
  export default {
    name: 'MyButton',
  };
  </script>
  
  <style scoped>
  button {
    padding: 10px 20px;
    background-color: #42b983;
    color: white;
    border: none;
    border-radius: 4px;
    cursor: pointer;
  }
  button:hover {
    background-color: #2c8f72;
  }
  </style>
  