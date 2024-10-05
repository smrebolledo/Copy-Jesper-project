<template>
    <div class="checklist-container">
      <Sidebar ref="sidebarComponent"/>
      <div class="checklist-main-content">
        <div class="sidebar-icon" @click="toggleSidebarInSidebar">
          <img src="@/assets/icons/SideLines.svg" alt="Sidebar Toggle Icon" />
        </div>
        <div class="flow-header">
            <div class="flow-icon">
                <img src="@/assets/icons/Flow.svg"/>
            </div>
            <div class="new-flow">
                <h1>Nuevo flujo de trabajo con IA</h1>
                <p>Descripción</p>
            </div>
        </div>

        <div class="top">
          <img class="header-line" src="@/assets/icons/HeaderLine.svg"/>
          <div class="tags">
              <div class="tag"><p>Checklist</p></div>
              <div class="tag-sparkle"><p><img src="@/assets/icons/Sparkle.svg"/>IA</p></div>
          </div>
          <h1>Checklist con IA</h1>
          <p>Descripción</p>
        </div>
  
        <main class="checklist-main">
          <section class="section" v-for="(section, index) in sections" :key="index">
            <div class="top-section">
                <div class="section-name"> 
                  <img src="@/assets/icons/DotsNine-Dark.svg"/>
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
                  <div class="question-container" v-for="(question, idx) in section.questions" :key="idx">
                    <div class="top-section">
                      <img class="dots-nine-icon" src="@/assets/icons/DotsNine-Dark.svg"/>
                      <div class="question-actions">
                        <label class="dropdown" >Si/No <img src="@/assets/icons/DownCaret.svg"/></label>
                        <img src="@/assets/icons/Gear.svg"/>
                        <img src="@/assets/icons/Copy.svg"/>
                        <img src="@/assets/icons/Trash.svg"/>
                      </div>
                    </div>
                    <div class="question-section">
                      <div class="question-number">{{ idx + 1 }}</div>
                      <div class="question-content"><label>{{ question.label }}</label></div>
                    </div>
                  </div>
                </div>
            </div>
          </section>
        </main>
  
        <div class="checklist-footer">
          <button class="add-section-btn" @click="addSection"><img src="@/assets/icons/Plus.svg"/>Añadir sección</button>
          <button class="add-question-btn" @click="addQuestion"><img src="@/assets/icons/Plus.svg"/>Añadir pregunta</button>
          <button class="save-btn"><img src="@/assets/icons/Save.svg"/>Guardar</button>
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
  font-family: 'DM';
  background-color: var(--background);
}

.checklist-container {
  display: flex;
  overflow-y: auto;
  overflow-x: hidden;
}

.checklist-main-content {
  width: 100%;
}

.flow-header {
  display: flex;
  align-items: center;
  max-width: 1016px;
  height: 68px;
  margin: 0 auto;
  background-color: white;
  border-radius: 5px;
  box-shadow: 0px 8px 10px -3px rgba(81, 75, 163, 0.15);
}

.flow-header .flow-icon {
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 0;
    margin: 0;
    height: 100%;
    width: 56px;
    background-color: #372F9D;
}

.flow-header .flow-icon img{
    height: 20px;
}

.flow-header .new-flow {
  display: flex;
  flex-direction: column;
  margin-left: 10px; /* Add space between icon and text */
}

.flow-header .new-flow h1 {
  font-size: 18px;
  font-weight: 600;
  margin: 0;
}

.flow-header .new-flow p {
  font-size: 14px;
  font-weight: 400;
  margin: 0;
}

.top {
    max-width: 1016px;
    margin: 0 auto;
    display: flex;
    flex-direction: column;
}

.top .header-line {
  margin: 25px 0px;
}

.top h1 {
  font-size: 28px;
  font-weight: 600;
  margin: 16px 0px;
}

.top p {
  font-size: 14px;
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
  margin: 29px auto 0;
  border-radius: 5px;
}

.section {
  height: 280px;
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

.section-actions img {
  cursor: pointer;
  margin: 0;
}

.bottom-section {
  display: flex;
}

.line {
  width: 20px;
  margin-right: 14px;
  display: flex;
  justify-content: flex-end;
}

.checklist-footer {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: flex-end;
  padding: 20px;
  gap: 6px;
  border-top: 1px solid rgba(55, 47, 157, 0.1);
  background-color: #FAFAFB;
}

.checklist-footer img {
  margin-right: 8px;
}

.add-section-btn,
.add-question-btn,
.save-btn {
  height: 44px;
  display: flex;
  align-items: center;
  border: none;
  border-radius: 8px;
  background-color: #FAFAFB;
  color: #1D143D;
  padding: 7px 20px;
  cursor: pointer;
}

.save-btn {
  background-color: var(--save-button);
}

.sidebar-icons {
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.question-container {
  width: 948.11px;
  height: 105px;
  padding: 2px;
  border-radius: 5px;
  box-shadow: 0px 8px 10px -3px rgba(81, 75, 163, 0.15);
}

.question-actions {
  height: 100px;
  width: 202.03px;
  padding: 10px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 13px;
  font-weight: 600;
  color: #372F9D;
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

</style>
