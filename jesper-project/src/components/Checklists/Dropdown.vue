<template>
    <div class="dropdown-container" :class="{ disabled: disabled }" :style="{ width: width }">
      <label class="dropdown" @click="toggleDropdown">
        {{ displayedTitle }}
        <img src="@/assets/icons/DownCaret.svg" alt="caret" />
      </label>
      <ul v-if="dropdownOpen" class="dropdown-options">
        <li v-for="(option, index) in options" :key="index" @click="selectOption(option)">
          {{ option }}
        </li>
      </ul>
    </div>
  </template>
  
  <script>
  export default {
    props: {
      title: {
        type: String,
        required: false
      },
      options: {
        type: Array,
        required: true,
      },
      width: {
        type: String,
        default: "82px",
        },
      disabled: {
        type: Boolean
      }
    },
    computed: {
      containerWidth() {
        return this.width;
      },
    },
    computed: {
      displayedTitle() {
        return this.selectedOption || this.title;
      },
    },
    data() {
      return {
        dropdownOpen: false,
        selectedOption: "",
      };
    },
    methods: {
      toggleDropdown() {
        if (!this.disabled)
          this.dropdownOpen = !this.dropdownOpen;
      },
      selectOption(option) {
        this.selectedOption = option;
        this.dropdownOpen = false;
        this.$emit('select-option', option);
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
    border-radius: 7px;
  }

  .dropdown-container.disabled {
    opacity: 0.4;
    cursor: not-allowed;
    border: 1px solid #ccc;
  }
  
  .dropdown {
    background-color: #FFF;
    padding: 2px 0px;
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
    width: 100%;
  }
  
  .dropdown-options li {
    padding: 10px;
    cursor: pointer;
    transition: background-color 0.2s ease;
  }
  
  .dropdown-options li:hover {
    background-color: #f0f0f0;
  }

  .user {
    height: 30px;
  }

  </style>
  