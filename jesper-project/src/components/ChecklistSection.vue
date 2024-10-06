<template>
    <section class="section">
      <div class="top-section">
        <div class="section-name"> 
          <img src="@/assets/icons/DotsNine-Dark.svg" />
          <p>{{ section.title }}</p>
        </div>
        <div class="section-actions">
          <div class="action" @click="addQuestion"><img src="@/assets/icons/PlusDown.svg"></div>
          <div class="action"><img src="@/assets/icons/Copy.svg" /></div>
          <div class="action" @click="deleteSection"><img src="@/assets/icons/Trash.svg" /></div>
        </div>
      </div>
      <div :class="['bottom-section', { 'expanded': isExpanded }]">
        <aside class="line">
          <img src="@/assets/icons/VerticalLine.svg" />
        </aside>
        <div class="questions">
          <Question 
            v-for="(question, idx) in section.questions"
            :key="idx"
            :question="question"
            :index="idx"
            @toggle-config="handleToggleConfig"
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
      }
    },
    data() {
      return {
        clickedConfig: false,
        addedQuestion: false,
      };
    },
    computed: {
      isExpanded() {
      return this.clickedConfig || this.addedQuestion;
      }
    },
    methods: {
      getBottomSectionHeight() {
        const currentHeight = getComputedStyle(document.documentElement).getPropertyValue('--bottom-section-height').trim();
        return parseInt(currentHeight, 10);
        },
      updateBottomSectionHeight(newHeight) {
        document.documentElement.style.setProperty('--bottom-section-height', `${newHeight}px`);
      },
      handleToggleConfig(clickedConfig, sectionIndex) {
        this.clickedConfig = clickedConfig;
      },
      addQuestion() {
        const newQuestion = {
            label: 'New Question',
        };
        this.section.questions.push(newQuestion);
        this.addedQuestion = true;
        const number = this.getBottomSectionHeight() + 105;
        this.updateBottomSectionHeight(number);
      },
      deleteSection() {
        this.$emit('delete-section', this.section.title);
      }
    }
  };
  </script>

<style>
:root {
  --bottom-section-height: 240px;
}

.section {
  background-color: white;
  padding: 0px 10px 0 10px;
  margin-bottom: 20px;
  box-shadow: 0px 8px 10px -3px rgba(81, 75, 163, 0.15);
}

.top-section {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 10px;
  height: 40px;
}

.section-name {
  display: flex;
  align-items: center;
}

.section-name img {
  margin-right: 26px;
}

.section-actions {
  height: 100%;
  width: 120px;
  display: flex;
  justify-content: space-between;
}

.section-actions .action {
  height: 20px;
  width: 20px;
  cursor: pointer;
  margin: 0;
}

.section-actions .action img {
  width: 100%; 
  height: 100%;
}

.bottom-section {
  height: 240px;
  display: flex;
}

.bottom-section.expanded{
  height: var(--bottom-section-height);
}

.line {
  width: 20px;
  margin-right: 14px;
  margin-bottom: 10px;
  display: flex;
  justify-content: flex-end;
}

.questions {
  gap: 8px;
}

</style>