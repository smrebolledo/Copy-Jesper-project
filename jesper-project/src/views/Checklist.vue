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
          <h1>{{this.name}}</h1>
          <p>{{this.description}}</p>
        </div>
  
        <main class="checklist-main">
          <Section ref="sectionComponent"
            v-for="(section, index) in sections" 
            :key="section.title" 
            :section="section"
            :index="index"
            @delete-section="handleDeleteSection"
          />
        </main>
  
        <div class="checklist-footer">
          <button class="add-section-btn" @click="addSection"><img src="@/assets/icons/Plus.svg"/>Añadir sección</button>
          <button class="add-question-btn" @click="addQuestion"><img src="@/assets/icons/Plus.svg"/>Añadir pregunta</button>
          <button class="save-btn" @click="saveChecklist"><img src="@/assets/icons/Save.svg"/>Guardar</button>
        </div>
      </div>
    </div>
  </template>
  
  <script>
  import Sidebar from '@/components/Sidebar.vue';
  import Section from '@/components/ChecklistSection.vue';
  import { getWorkflowChecklistbyId, getChecklistSections, getSectionQuestions, updateChecklistChanges } from '@/api/api.js';

  export default {
    components: {
      Sidebar,
      Section
    },
    watch: {
      '$route'(to, from) {
        // When route changes, reload the checklist data.
        this.fetchWorkflows();
      },
    },
    data() {
      return {
        token: null,
        isSidebarOpen: true,
        isSecondSidebarOpen: false,
        id: null,
        workflowId: null,
        name: '',
        description: '',
        steps: [],
        sections: [
          {
            id: 0,
            name: "Nombre de la sección 1",
            questions: [
              { description: "Pregunta 1", answer: "" },
              { description: "Pregunta 2", answer: "" },
            ],
          },
        ],
      };
    },
    async created() {
      this.id = this.$route.params.checklistId;
      this.workflowId = this.$route.params.workflowId;
      this.token = sessionStorage.getItem('authToken');
      await this.fetchWorkflows();
    },
    
    methods: {
      async fetchWorkflows() {
        try {
          const response = await getWorkflowChecklistbyId(this.token, this.workflowId, this.id);
          this.name = response.data.name;
          this.description = response.data.description;
          console.log("INFO: ", response.data);
          await this.fetchSections();
        } catch (error) {
          console.error("Error fetching checklist:", error);
        }
      },
      async fetchSections() {
        try {
          const response = await getChecklistSections(this.token, this.id);
          this.sections = response.data;
          console.log("SECTIONS: ", response.data);

          await Promise.all(
            this.sections.map(async (section) => {
              await this.fetchQuestions(section.id);
            })
          );

        } catch (error) {
          console.error("Error fetching sections:", error);
        }
      },
      async fetchQuestions(sectionId) {
        try {
          const response = await getSectionQuestions(this.token, sectionId);
          const sectionIndex = this.sections.findIndex((s) => s.id === sectionId);
          this.sections[sectionIndex].questions = response.data;
          console.log("QUESTIONS: ", response.data);
          this.recalculateHeights();
        } catch (error) {
          console.error("Error fetching questions:", error);
        }
      },
      async saveChecklist() {
        try {
          const steps = this.sections[0].questions;
          const response = await updateChecklistChanges(this.token, this.id, steps);
          console.log("questions updated successfully");
        } catch (error) {
          console.error("Error fetching checklist:", error);
        }
      },
      toggleSidebarInSidebar() {
        this.$refs.sidebarComponent.toggleSidebar();
      },
      setFlowViewAsDefault() {
        this.$refs.sidebarComponent.setFlowView();
      },
      handleDeleteSection(sectionTitle) {
        this.sections = this.sections.filter(section => section.title !== sectionTitle);
        this.sections.forEach((section, index) => {
          section.title = `Nombre de la sección ${index + 1}`;
        });
        this.recalculateHeights();
      },
      recalculateHeights() {
        this.$nextTick(() => {
          this.sections.forEach((_, index) => {
            const sectionComponent = this.$refs.sectionComponent[index];
            sectionComponent.bottomSectionHeight = sectionComponent.calculateHeight();
          });
        });
      },
      addSection() {
        this.sections.push({
          title: `Nombre de la sección ${this.sections.length + 1}`,
          questions: [{ label: "Pregunta nueva", answer: "" }],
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
  min-height: 100vh;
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
  margin-left: 10px; 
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

.sidebar-icon {
  margin-top: 19px;
  margin-left: 32px;
  width: 100%;
  height: 64px;
  background-color: var(--background);
  cursor: pointer;
}

</style>
