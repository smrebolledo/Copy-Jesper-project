<template>
    <section class="section"
        draggable="true" 
        @dragstart="onDragStart"
        @dragover.prevent="onDragOver"
        @drop="onDrop">
      <div class="top-section">
        <div class="section-name"> 
          <div class="dots-nine-icon"><img src="@/assets/icons/DotsNine-Dark.svg" /></div>
          <p
            contenteditable="true"
            class="editable-section"
            @input="updateName"
            @keydown.enter.prevent="saveDescription"
            @blur="saveDescription"
            >{{ section.name }}</p>
        </div>
        <div class="section-actions">
          <img class="action" src="@/assets/icons/PlusDown.svg" @click="addQuestion">
          <img class="action" src="@/assets/icons/Copy.svg" />
          <img class="action" src="@/assets/icons/Trash.svg" @click="deleteSection"/>
        </div>
      </div>
      <div class="bottom-section" :style="{ height: `${bottomSectionHeight}px` }">
        <aside class="line">
          <img src="@/assets/icons/VerticalLine.svg" />
        </aside>
        <div class="questions">
          <Question 
            v-for="(question, idx) in section.questions"
            :key="idx"
            :question="question"
            :index="idx"
            selectedDropdown="Si/No"
            @toggle-config="handleToggleConfig"
            @delete-question="handleDeleteQuestion"
            @move-question="handleMoveQuestion"
          />
        </div>
      </div>
    </section>
  </template>
  
  <script>
  import Question from './ChecklistQuestion.vue';
  
  export default {
    components: {
      Question
    },
    props: {
      section: {
        type: Object,
        required: true
      },
      index: {
        type: Number,
        required: true
      },
    },
    computed: {
      filterQuestions() {
        if (!Array.isArray(this.section.questions)) {
          return []
        }
      
        this.section.questions.forEach(question => {
            if (!question.action) {
            question.action = ''; 
            }
        });
        return this.section.questions.filter(question => question.action !== 'delete');
      },
    },
    data() {
      return {
        editableName: this.section.name,
        bottomSectionHeight: 30,
      };
    },
    created() {
        this.bottomSectionHeight = this.calculateHeight();
        console.log("HEIGHT", this.bottomSectionHeight);
    },
    methods: {
      calculateHeight() {
        const baseHeight = 30;
        const questionHeight = 105;
        const numberOfQuestions = this.filterQuestions.length; 
        return baseHeight + (numberOfQuestions * questionHeight);
      },

      getBottomSectionHeight() {
        const currentHeight = getComputedStyle(document.documentElement).getPropertyValue('--bottom-section-height').trim();
        return parseInt(currentHeight, 10);
        },

      updateBottomSectionHeight(newHeight) {
        document.documentElement.style.setProperty('--bottom-section-height', `${newHeight}px`);
      },

      onDragStart(event) {
        event.dataTransfer.setData('sectionIndex', this.index);
        event.dataTransfer.effectAllowed = "move";
      },
      /*onDragOver(event) {
        this.$emit('dragging', event, this.bottomSectionHeight);
      },*/
      onDrop(event) {
        const draggedIndex = parseInt(event.dataTransfer.getData('sectionIndex'), 10);
        this.$emit('move-section', { from: draggedIndex, to: this.index });
      },

      handleToggleConfig(clickedConfig) {
        const adjustment = clickedConfig ? 42 : -42;
        this.bottomSectionHeight += adjustment;
      },

      handleDeleteQuestion(questionIndex) {
        this.section.questions.splice(questionIndex, 1);
        this.bottomSectionHeight = this.calculateHeight();
      },

      addQuestion() {
        const order = this.section.questions.length + 1;
        const newQuestion = {
            order: order,
            name: 'Nueva pregunta',
            type: 'yes_no',
        };
        this.section.questions.push(newQuestion);
        console.log("new questions", this.section.questions);
        this.bottomSectionHeight = this.calculateHeight();
      },

      deleteSection() {
        this.$emit('delete-section', this.section.name);
      },

      handleMoveQuestion({ from, to }) {
        const questionToMove = this.section.questions.splice(from, 1)[0];
        const questionMoved = this.section.questions[to];
        this.section.questions.splice(to, 0, questionToMove);
        questionToMove.order = to + 1;
        questionMoved.order = from + 1;
        console.log("new questions", this.section.questions);
        this.bottomSectionHeight = this.calculateHeight();
      },

      updateName(event) {
        this.editableName = event.target.innerText;
        this.section.name = this.editableName;
      },
    }
  };
  </script>

<style>
:root {
  --bottom-section-height: 240px;
}

.section {
  background-color: white;
  padding: 0px 2.7px 0 2.7px;
  margin-bottom: 10px;
  box-shadow: 0px 8px 10px -3px rgba(81, 75, 163, 0.15);
}

.top-section {
  height: 40px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.section-name {
  z-index: 0;
  padding: 10px;
  display: flex;
  align-items: center;
}

.section-actions {
  z-index: 1;
  height: auto;
  width: 120px;
  display: flex;
  align-items: center;
}

.section-actions .action {
  height: auto;
  width: 40px;
  padding: 10px;
  object-fit: contain;
  cursor: pointer;
}

.section-name .dots-nine-icon {
  width: 40px;
  padding: 2.5px;
}

.bottom-section {
  display: flex;
}

.line {
  width: 24px;
  margin-right: 12px;
  margin-bottom: 10px;
  display: flex;
  justify-content: flex-end;
}

.line img {
  width: 5px;
  height: 100%;
  object-fit: cover;
}

.questions {
  display: flex;
  margin-bottom: 20px;
  flex-direction: column;
  gap: 8px;
}

</style>