<template>
    <div class="sidebar-wrapper">
      <aside :class="{ 'sidebar-collapsed': !isSidebarOpen, 'sidebar-expanded': isSidebarOpen }">
        <div class="checklist-sidebar">
          <div class="sidebar-content" v-if="isSidebarOpen">
            <div class="logo-container">
              <img src="@/assets/photos/Logo.png" alt="Logo" class="logo" />
            </div>
            <ul>
              <li :class="{ active: isActiveRoute('/dashboard') }">
                <router-link to="/">
                  <div class="link"><img src="@/assets/icons/Home.svg" class="open-icon">Dashboard</div>
                </router-link>
              </li>
              <li :class="{ active: isActiveRoute('/checklist') }">
                <a href="#" @click="openSecondSidebar">
                  <div class="link"><img src="@/assets/icons/Flow.svg" class="open-icon">Flujos de trabajo</div>
                </a>
              </li>
              <li :class="{ active: isActiveRoute('/members') }">
                <router-link to="/members">
                  <div class="link"><img src="@/assets/icons/Members.svg" class="open-icon">Miembros</div>
                </router-link>
              </li>
              <li :class="{ active: isActiveRoute('/') }">
                <router-link to="/">
                  <div class="link"><img src="@/assets/icons/Cube.svg" class="open-icon">Objetos</div>
                </router-link>
              </li>
            </ul>
          </div>
          <div class="sidebar-icons" v-else>
            <div class="logo-container">
              <img src="@/assets/photos/Small-Logo.png" alt="Logo" class="small-logo" />
            </div>
            <div class="icons-container">
              <div class="icon-container" :class="{ 'clicked': clickedIcon === 'home' }" @click="clickIcon('home')">
                <img src="@/assets/icons/Home.svg" class="icon" alt="Home"/></div>
              <div class="icon-container" :class="{ 'clicked': clickedIcon === 'flow' }" @click="clickIcon('flow')">
                  <img src="@/assets/icons/Flow.svg" class="icon" alt="Flow"/></div>
              <div class="icon-container" :class="{ 'clicked': clickedIcon === 'members' }" @click="clickIcon('member')">
                <img src="@/assets/icons/Members.svg" class="icon" alt="Members"/></div>
              <div class="icon-container" :class="{ 'clicked': clickedIcon === 'objects' }" @click="clickIcon('objects')">
                <img src="@/assets/icons/Cube.svg" class="icon" alt="Objects"/></div>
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
            <li><a href="#">
              <div class="steps" @click="setActiveList('caracterizacion')" :class="{ 'active-step': activeList === 'caracterizacion' }">
                <img src="@/assets/icons/DotsNine.svg" class="open-icon">Caracterización objeto
              </div></a>
            </li>
            <li><router-link to="/checklist">
              <div class="steps" @click="setActiveList('checklist')" :class="{ 'active-step': activeList === 'checklist' }">
                <img src="@/assets/icons/DotsNine.svg" class="open-icon">Checklist objeto
              </div></router-link>
            </li>
          </ul>
          <button class="add-step-btn"><img src="@/assets/icons/Plus.svg"/>Añadir etapa</button>
        </div>
      </div>
    </div>
  </template>
  
  <script>
  import { useRoute } from 'vue-router';
  
  export default {
    data() {
      return {
        isSidebarOpen: true,
        isSecondSidebarOpen: false,
      };
    },
    methods: {
      isActiveRoute(path) {
        const route = useRoute();
        return route.path === path;
      },
      toggleSidebar() {
        this.isSidebarOpen = !this.isSidebarOpen;
      },
      openSecondSidebar() {
        this.clickedIcon = 'flow';
        this.isSidebarOpen = false;
        this.isSecondSidebarOpen = true;
      },
      closeSecondSidebar() {
        this.isSidebarOpen = true;
        this.isSecondSidebarOpen = false;
      },
      clickIcon(iconName) {
      this.clickedIcon = iconName;
    },
      setActive(list) {
      this.activeList = list;
    },
      setFlowView() {
        this.setActiveList('checklist');
        this.openSecondSidebar();
      },
    },
  };
  </script>
  
  <style>
  .active {
  font-weight: bold;
}

.clicked {
  background-color: rgba(255, 255, 255, 0.15);
}

.sidebar-wrapper {
  display: flex;
}

.checklist-sidebar {
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  background-color: var(--purple);
  color: white;
  transition: width 0.3s;
  overflow-y: auto;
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

.open-icon {
    margin-right: 7px;
    width: 20px;
    height: 20px;
}

.link {
    display: flex;
    align-items: center;
}

.sidebar-collapsed {
  width: 64px;
  background-color: var(--purple);
}

.sidebar-expanded {
  width: 256px;
  background-color: var(--purple); 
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
  margin-top: 30px;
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
    border-radius: 8px;
}

.icons-container {
  display: flex;
  flex-direction: column;
  justify-content: center;
  width: 100%;
  padding: 12px;
  margin-top: 20px;
}

.icon-container {
  display: flex;
  justify-content: center;
  align-items: center;
  width: 40px;
  height: 40px;
  border-radius: 7px;
}

.icon {
  width: 100%;
  height: 100%;
}

.icon-container img{
    width: 23px;
    height: 23px;
}

.add-step-btn {
  margin-top: 69px;
  height: 32px;
  width: 220px;
  padding: 6px;
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 6px;
  background-color: white;
  color: #372F9D;
  font-size: 14px;
  font-weight: 500;
  border: 1px solid #372F9D;
  border-radius: 8px;
}

.add-step-btn img {
  fill: #372F9D;
}

  </style>
  