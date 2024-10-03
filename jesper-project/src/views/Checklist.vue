<template>
    <div class="checklist-container">
      <Sidebar ref="sidebarComponent"/>
      <div class="checklist-main-content">
        <div class="sidebar-icon" @click="toggleSidebarInSidebar">
          <img src="@/assets/icons/SideLines.svg" alt="Sidebar Toggle Icon" />
        </div>
        <div class="main-header">
            <div class="flow-icon">
                <img src="@/assets/icons/Flow.svg"/>
            </div>
            <div class="new-flow">
                <h1>Nuevo flujo de trabajo con IA</h1>
                <p>Descripción</p>
            </div>
        </div>

        <div class="top">
            <div class="tags">
                <div class="tag"><p>Checklist</p></div>
                <div class="tag-sparkle"><p><img src="@/assets/icons/Sparkle.svg"/>IA</p></div>
            </div>
            <div class="titles">
                <h1>Checklist con IA</h1>
                <p>Descripción</p>
            </div>
        </div>
  
        <main class="checklist-main">
          <section class="section" v-for="(section, index) in sections" :key="index">
            <div class="top-section">
                <div class="section-name"> 
                <img src="@/assets/icons/DotsNine.svg"/>
                <p>{{ section.title }}</p>
                </div>
                <div class="section-actions">
                <img src="@/assets/icons/PlusDown.svg"/>
                <img src="@/assets/icons/Copy.svg"/>
                <img src="@/assets/icons/Trash.svg"/>
                </div>
            </div>
            <div class="bottom-section">
                <aside class="line">
                <img src="@/assets/icons/VerticalLine.svg"/>
                </aside>
                <div class="questions">
                <div class="question" v-for="(question, idx) in section.questions" :key="idx">
                    <label>{{ question.label }}</label>
                    <select v-model="question.answer">
                    <option value="si">Sí</option>
                    <option value="no">No</option>
                    </select>
                </div>
                </div>
            </div>
          </section>
        </main>
  
        <div class="checklist-footer">
          <button class="add-section-btn" @click="addSection">Añadir sección</button>
          <button class="add-question-btn" @click="addQuestion">Añadir pregunta</button>
          <button class="save-btn">Guardar</button>
        </div>
      </div>
    </div>
  </template>
  
  <script>
  import Sidebar from '@/components/Sidebar.vue';

  export default {
    components: {
      Sidebar
    },
    data() {
      return {
        isSidebarOpen: true,
        isSecondSidebarOpen: false,
        sections: [
          {
            title: "Nombre de la sección 1",
            questions: [
              { label: "Pregunta 1", answer: "" },
              { label: "Pregunta 2", answer: "" },
            ],
          },
          {
            title: "Nombre de la sección 2",
            questions: [
              { label: "Pregunta 3", answer: "" },
              { label: "Pregunta 4", answer: "" },
            ],
          },
        ],
      };
    },
    mounted() {
      this.setFlowViewAsDefault();
    },
    methods: {
      toggleSidebarInSidebar() {
        this.$refs.sidebarComponent.toggleSidebar();
      },
      setFlowViewAsDefault() {
        this.$refs.sidebarComponent.setFlowView();
      },
      addSection() {
        this.sections.push({
          title: `Nombre de la sección ${this.sections.length + 1}`,
          questions: [{ label: "Pregunta nueva", answer: "" }],
        });
      },
      addQuestion(sectionIndex) {
        this.sections[sectionIndex].questions.push({
          label: `Pregunta ${this.sections[sectionIndex].questions.length + 1}`,
          answer: "",
        });
      },
    },
  };
  </script>

<style>
:root {
  --purple: #372f9d;
  --mint: #8affd4;
  --background: #f5f5f7;
  --save-button: #1ed08f;
}

body {
  margin: 0;
  font-family: 'DM Sans', sans-serif;
  background-color: var(--background);
}

.checklist-container {
  display: flex;
  height: 100vh;
}

.checklist-main-content {
  width: 100%;
}

.main-header {
  display: flex;
  align-items: center;
  max-width: 1016px;
  height: 68px;
  margin: 0 auto;
  background-color: white;
  border-radius: 5px;
  box-shadow: 0px 8px 10px -3px rgba(81, 75, 163, 0.15);
}

.main-header .flow-icon {
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 0;
    margin: 0;
    height: 100%;
    width: 56px;
    background-color: #372F9D;
}

.main-header .flow-icon img{
    height: 20px;
}

.main-header .new-flow {
  display: flex;
  flex-direction: column;
  margin-left: 10px; /* Add space between icon and text */
}

.main-header .new-flow h1 {
  font-size: 18px;
  font-weight: 600;
  margin: 0;
}

.main-header .new-flow p {
  font-size: 14px;
  font-weight: 400;
  margin: 0;
}

.top {
    max-width: 1016px;
    margin: 0 auto;
    padding: 20px;
    display: flex;
    flex-direction: column;
}

.tags {
    display: flex;
    font-size: 13px;
    font-weight: 700;
    flex-direction: row;
    max-width: 1016px;
    gap: 10px;
}

.tag, .tag-sparkle {
    display: flex;
    align-items: center;
    justify-content: center;
    height: 20px;
    padding: 0 10px;
    border-radius: 24px;
    box-shadow: 0px 1px 4px 0px rgba(16, 24, 40, 0.04);
}

.tag {
    width: 83px;
    background-color: #372F9D;
    color: white;
}

.tag-sparkle {
    width: 62px;
    display: flex;
    flex-direction: row;
    gap: 10px;
    background-color: var(--mint);
    color: #372F9D;
}

.tag-sparkle img {
    height: 20px;
}


.checklist-main {
  background-color: #FAFAFB;
  max-width: 1016px;
  padding: 8px;
  margin: 0 auto;
  border-radius: 5px;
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
  margin-bottom: 10px;
}

.section-name {
  display: flex;
  align-items: center;
}

.section-name img {
  margin-right: 10px;
}

.section-actions img {
  cursor: pointer;
  margin-left: 10px;
}

.bottom-section {
  display: flex;
}

.line {
  width: 4px;
  margin-left: 7px;
  margin-right: 20px;
}

.questions {
  flex: 1;
}

.question {
  margin-bottom: 15px;
}

.question label {
  display: block;
  margin-bottom: 5px;
}

.question select {
  width: 100%;
  padding: 5px;
  border-radius: 5px;
  border: 1px solid #ccc;
}

.checklist-footer {
  display: flex;
  justify-content: space-between;
  padding: 20px;
  border-top: 1px solid #ddd;
  background-color: white;
}

.add-section-btn,
.add-question-btn,
.save-btn {
  background-color: var(--save-button);
  border: none;
  color: white;
  padding: 10px 20px;
  cursor: pointer;
}

.add-question-btn {
  background-color: var(--mint);
}

.sidebar-icons {
  display: flex;
  flex-direction: column;
  justify-content: center;
}

</style>
