<template>
    <div :class="['question-container', { 'expanded': clickedConfig }]"
        draggable="true" 
        @dragstart="onDragStart" 
        @dragover.prevent 
        @drop="onDrop"
    >
      <div class="top-section">
        <div class="dots-nine-icon"><img src="@/assets/icons/DotsNine-Dark.svg" /></div>
        <div class="question-actions">
          <Dropdown :options="['Si', 'No']" :title="'Si/No'" @select-option="handleDropdownSelection" />
          <img class="action" :src="isChecked ? coloredGearIcon : gearIcon" @click="openOptionalQuestion" />
          <img class="action" src="@/assets/icons/Copy.svg" />
          <img class="action" src="@/assets/icons/Trash.svg" @click="deleteQuestion"/>
        </div>
      </div>
      <div class="question-section">
        <div class="question-number">{{ index + 1 }}</div>
        <div class="question-content">
            <div
            contenteditable="true"
            class="editable-question"
            @input="updateDescription"
            @keydown.enter.prevent="saveDescription"
            @blur="saveDescription"
            >{{ question.name }}</div>
        </div>
      </div>
      <div class="optional-question" v-if="clickedConfig">
        <label class="custom-checkbox">
            <input type="checkbox" :checked="isChecked" @change="toggleCheckbox" />
          <span class="checkmark"></span>
          Pregunta opcional
        </label>
      </div>
    </div>
  </template>
  
  <script>
  import Dropdown from '@/components/Dropdown.vue';
  import gearIcon from '@/assets/icons/Gear.svg';
  import coloredGearIcon from '@/assets/icons/ColoredGear.svg';
  
  export default {
    props: {
      question: Object,
      index: Number,
      sectionIndex: Number,
    },
    components: {
      Dropdown,
    },
    data() {
      return {
        clickedConfig: false,
        isChecked: false,
        dropdownOpen: false,
        selectedOption: "",
        type: "binary",
        editableDescription: this.question.description,
      };
    },
    mounted() {
      if (!this.question.action) {
        this.question.action = '';
      }
    },
    computed: {
      gearIcon() {
        return gearIcon;
      },
      coloredGearIcon() {
        return coloredGearIcon;
      },
    },
    methods: {
    onDragStart(event) {
      this.question.action = 'move';
      event.dataTransfer.setData("text/plain", this.index);
      event.dataTransfer.effectAllowed = "move";
    },
    onDrop(event) {
      const draggedIndex = event.dataTransfer.getData("text/plain");
      this.$emit('move-question', {
        from: parseInt(draggedIndex, 10),
        to: this.index,
      });
    },
      openOptionalQuestion() {
        this.clickedConfig = !this.clickedConfig;
        this.$emit('toggle-config', this.clickedConfig);
      },
      handleDropdownSelection(option) {
        this.selectedOption = option;
      },
      toggleCheckbox(event) {
        this.isChecked = event.target.checked;
      },
      updateDescription(event) {
        this.editableDescription = event.target.innerText;
        console.log("NEW QUESTION EDIT", this.editableDescription);
        this.question.description = this.editableDescription;
        this.question.action = 'update';
      },
      saveDescription() {
        this.$emit('update-description', { index: this.index, description: this.editableDescription });
      },
      deleteQuestion() {
        this.question.action = 'delete';
        this.$emit('delete-question', this.index);
      }
    },
  };
  </script>
  
  <style scoped>
  .question-container {
    width: 948.11px;
    height: 105px;
    padding: 2px;
    border-radius: 5px;
    box-shadow: 0px 8px 10px -3px rgba(81, 75, 163, 0.15);
    transition: height 0.3s;
  }
  
  .question-container.expanded {
    height: 147px;
  }

  .top-section {
  height: 40px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

  .dots-nine-icon {
    width: 40px;
    padding: 12.5px;
  }
  
  .question-actions {
    height: 100px;
    width: 202.03px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    font-size: 13px;
    font-weight: 600;
    color: #372F9D;
  }

  .question-actions .action {
    height: 40px;
    width: 40px;
    padding: 10px;
    object-fit: contain;
  }
  
  .question-section {
    height: 44px;
    margin-top: 2px;
    display: flex;
    align-items: flex-start;
  }
  
  .question-number {
    display: flex;
    justify-content: center;
    font-size: 20px;
    height: 100%;
    width: 34.2px;
  }
  
  .question-content {
    height: 100%;
    width: 898.49px;
    padding: 10px;
    border-radius: 8px;
    font-size: 14px;
    font-weight: 400;
    border: 1px solid #D0D5DD;
  }
  
  .optional-question {
    height: 42px;
    display: flex;
    justify-content: flex-end;
    padding: 14px 20px 0;
    font-size: 13px;
  }
  
  .custom-checkbox {
    display: inline-flex;
    align-items: center;
    cursor: pointer;
  }
  
  .custom-checkbox input {
    display: none;
  }
  
  .checkmark {
    width: 15px;
    height: 15px;
    border: 1.5px solid #372F9D;
    border-radius: 1px;
    margin-right: 8px;
    position: relative;
    background-color: #FFF;
    transition: background-color 0.1s, border-color 0.3s;
  }
  
  .custom-checkbox input:checked + .checkmark {
    background-color: #372F9D;
    border-color: #372F9D;
  }
  
  .custom-checkbox input:checked + .checkmark::after {
    content: '';
    position: absolute;
    top: 0.5px;
    left: 4px;
    width: 4px;
    height: 8px;
    border: solid white;
    border-width: 0 1.5px 1.5px 0;
    transform: rotate(45deg);
  }

.editable-question:focus {
    outline: none;
}

  </style>
