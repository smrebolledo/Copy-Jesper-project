<template>
    <div class="checklist-container">
      <aside class="sidebar-wrapper">
        <aside :class="{ 'sidebar-collapsed': !isSidebarOpen, 'sidebar-expanded': isSidebarOpen }">
        <div class="checklist-sidebar">
            <div class="sidebar-content" v-if="isSidebarOpen">
            <div class="logo-container">
                <img src="@/assets/photos/Logo.png" alt="Logo" class="logo" />
            </div>
            <ul>
                <li><a href="#"><div class="link"><img src="@/assets/icons/Home.svg" class="open-icon">Dashboard</div></a></li>
                <li><a href="#" class="active" @click="openSecondSidebar"><div class="link"><img src="@/assets/icons/Flow.svg" class="open-icon">Flujos de trabajo</div></a></li>
                <li><a href="#"><div class="link"><img src="@/assets/icons/Members.svg" class="open-icon">Miembros</div></a></li>
                <li><a href="#"><div class="link"><img src="@/assets/icons/Cube.svg" class="open-icon">Objetos</div></a></li>
            </ul>
            </div>
            <div class="sidebar-icons" v-else>
            <div class="logo-container">
                <img src="@/assets/photos/Small-Logo.png" alt="Logo" class="small-logo" />
            </div>
            <div class="icons-container">
                <div class="icon-container"><img src="@/assets/icons/Home.svg" class="icon" alt="Home"/></div>
                <div class="icon-container"><img src="@/assets/icons/Flow.svg" class="icon" alt="Flow"/></div>
                <div class="icon-container"><img src="@/assets/icons/Members.svg" class="icon" alt="Members"/></div>
            </div>
            </div>
        </div>
        </aside>
        <div v-if="isSecondSidebarOpen" class="second-sidebar">
          <div class="second-sidebar-header"><a href="#">
            <img src="@/assets/icons/LeftArrow.svg" alt="Back Icon" @click="closeSecondSidebar">Flujos de trabajo</a>
          </div>
          <div class="second-sidebar-content">
            <h1>Listado de etapas</h1>
            <ul>
                <li><a href="#"><div class="steps"><img src="@/assets/icons/DotsNine.svg" class="open-icon">Caracterización objeto</div></a></li>
                <li><a href="#" class="active"><div class="steps"><img src="@/assets/icons/DotsNine.svg" class="open-icon">Checklist objeto</div></a></li>
            </ul>
          </div>
        </div>
      </aside>
      <div class="checklist-main-content">
        <div class="sidebar-icon" @click="toggleSidebar">
          <img src="@/assets/icons/SideLines.svg" alt="Sidebar Toggle Icon" />
        </div>
        <div class="main-header">
            <div class="flow-icon">
                <img src="@/assets/icons/Flow.svg"/>
            </div>
            <div class="new-flow">
                <h1>Nuevo flujo de trabajo con IA</h1>
                <p>Descripción</p> <!-- Move the paragraph directly here -->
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
  export default {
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
      toggleSidebar() {
        this.isSidebarOpen = !this.isSidebarOpen;
      },
      openSecondSidebar() {
      this.isSidebarOpen = false; // Close the main sidebar
      this.isSecondSidebarOpen = true; // Open the second sidebar
    },
    closeSecondSidebar() {
      this.isSidebarOpen = true; // Open the main sidebar again
      this.isSecondSidebarOpen = false; // Close the second sidebar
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
/* Colors */
:root {
  --purple: #372f9d;
  --mint: #8affd4;
  --background: #f5f5f7;
  --save-button: #1ed08f;
}

/* General Layout */
body {
  margin: 0;
  font-family: 'DM Sans', sans-serif;
  background-color: var(--background);
}

.checklist-container {
  display: flex;
  height: 100vh;
}

.sidebar-wrapper {
  display: flex;
  height: 100vh;
}

.checklist-sidebar {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  background-color: var(--purple); /* Sidebar background color */
  color: white;
  transition: width 0.3s;
  height: 100vh;
}

.logo-container {
  display: flex;
  justify-content: center;
  padding: 10px 0;
}

.logo {
  max-width: 103px;
}

.small-logo {
  max-width: 34px;
}

.link {
    display: flex;
    align-items: center;
}

.sidebar-collapsed {
  width: 64px;
  background-color: var(--purple); /* Purple background for collapsed sidebar */
}

.sidebar-expanded {
  width: 256px;
  background-color: var(--purple); /* Purple background for expanded sidebar */
}

.sidebar-icon {
  margin-top: 19px;
  margin-left: 32px;
  width: 100%;
  height: 64px;
  background-color: var(--background);
  cursor: pointer;
}

.sidebar-content {
  padding: 20px;
}

.sidebar-content ul {
  list-style: none;
  padding: 0;
}

.sidebar-content li {
  margin-bottom: 20px;
}

.sidebar-content ul li a {
    color: white;
    text-decoration: none;
    font-size: 14px;
}

.sidebar-content ul li a.active {
    font-weight: bold;
}

.second-sidebar {
  width: 256px;
  background-color: white;
  height: 100vh;
  position: relative;
  box-shadow: 2px 0 5px rgba(0, 0, 0, 0.1);
}

.second-sidebar-header {
  display: flex;
  align-items: center;
  padding: 15px;
  border-radius: 5px;
  cursor: pointer;
}

.second-sidebar-header a {
  color: #1D143D;
  font-size: 14px;
  text-decoration: none;
}

.second-sidebar-header img {
  margin-right: 4px;
}

.second-sidebar-content {
    padding: 20px;
}

.second-sidebar-content h1 {
    color: #372F9D;
    font-size: 16px;
    font-weight: 600;
}

.second-sidebar-content ul {
  list-style: none;
  padding: 0;
}

.second-sidebar-content li {
  list-style: none;
  padding: 0;
}

.second-sidebar-content ul li a{
    color: #1D143D;
    font-size: 14px;
    text-decoration: none;
}

.second-sidebar-content ul li img{
    width: 15px;
}

.steps {
    height: 34px;
    display: flex;
    align-items: center;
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
    gap: 10px; /* Adds space between tags */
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
    background-color: #372F9D; /* Purple */
    color: white; /* White text */
}

.tag-sparkle {
    width: 62px;
    display: flex;
    flex-direction: row;
    gap: 10px;
    background-color: var(--mint); /* Mint */
    color: #372F9D; /* Purple text */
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

.icons-container {
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: 10px;
  margin-top: 20px;
}

.icon-container {
  display: flex;
  justify-content: center;
  width: 40px;
  height: 40px;
}

.icon {
    width: 25px;
    height: 25px;
}

.open-icon {
    margin-right: 7px;
    width: 20px;
    height: 20px;
}
</style>
