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
              <li :class="{ active: isActiveRoute('/checklist/:id') }">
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
        <div class="second-sidebar-header">
          <a href="#" @click="showChecklists ? closeSecondSidebar() : showChecklists = true">
            <img src="@/assets/icons/LeftArrow.svg" alt="Back Icon" />
            {{ showChecklists ? 'Atrás' : 'Flujos de trabajo' }}
          </a>
        </div>
        <img src="@/assets/icons/SidebarLine.svg" class="sidebar-line">
        <div class="second-sidebar-content">
          <h1 v-if="!showChecklists">Listado de etapas</h1>
          <h1 v-if="showChecklists">Flujos de trabajo</h1>
          <div class="phases-list">
            <div v-if="showChecklists" v-for="(checklist, index) in checklists" :key="index" :class="['phase', { 'active-phase': isActiveRoute(`/checklist/${checklist.id}`) }]">
              <a href="#" @click="handleChecklistClick(checklist.id)">
                <img class="icon" :src="isActiveRoute(`/checklist/${checklist.id}`) ? dotsNineWhiteIcon : dotsNineIcon">
                <span>{{ checklist.name }}</span>
              </a>
            </div>
            <div v-if="!showChecklists" v-for="(phase, index) in phases" :key="index" :class="['phase', { 'active-phase': isActiveRoute(`/checklist/${selectedChecklistId}`) }]">
              <a href="#" @click="navigateToPhase()">
                <img class="icon" :src="isActiveRoute(`/checklist/${selectedChecklistId}`) ? dotsNineWhiteIcon : dotsNineIcon">
                <span>{{ phase.name }}</span>
              </a>
            </div>
          </div>
          <button v-if="!showChecklists" class="add-step-btn" @click="addPhase"><img src="@/assets/icons/Plus-Purple.svg"/>Añadir etapa</button>
        </div>
        <img v-if="!showChecklists" src="@/assets/icons/SidebarLine.svg" class="sidebar-line">
      </div>
    </div>
  </template>
  
  <script>
  import { useRoute } from 'vue-router';
  import dotsNineIcon from '@/assets/icons/DotsNine.svg';
  import dotsNineWhiteIcon from '@/assets/icons/DotsNine-White.svg';
  import { getChecklists } from '@/api/api.js';
  
  export default {
    data() {
      return {
        token: null,
        isSidebarOpen: true,
        isSecondSidebarOpen: false,
        clickedIcon: null,
        selectedChecklistId: null,
        showChecklists: true,
        checklists: [],
        phases: [
          { name: "Checklist", router: "/checklist" },
        ],
        fetchInterval: null, // To hold the interval ID
      };
    },
    created() {
      this.token = sessionStorage.getItem('token');
      this.loadChecklists();
      this.startFetchingChecklists(); // Start the continuous fetch
    },
    beforeDestroy() {
      clearInterval(this.fetchInterval); // Clear the interval when the component is destroyed
    },
    computed: {
      dotsNineIcon() {
        return dotsNineIcon;
      },
      dotsNineWhiteIcon() {
        return dotsNineWhiteIcon;
      },
    },
    methods: {
      loadChecklists() {
        getChecklists()
          .then((response) => {
            this.checklists = response.data;
            console.log("CHECKLISTS", response.data);
          })
          .catch((error) => {
            console.error("Error fetching checklists:", error);
          });
      },
      startFetchingChecklists() {
        this.fetchInterval = setInterval(() => {
          this.loadChecklists(); // Fetch checklists continuously
        }, 5000); // Fetch every 5 seconds (adjust as necessary)
      },
      handleChecklistClick(id) {
        this.selectedChecklistId = id;
        this.showChecklists = false;
      },
      navigateToPhase() {
        this.$router.push(`/checklist/${this.selectedChecklistId}`);
      },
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
      addPhase() {
        const newPhaseName = `Nueva fase ${this.phases.length + 1}`;
        const newPhaseRouter = `/fase${this.phases.length + 1}`;
        this.phases.push({ name: newPhaseName, router: newPhaseRouter });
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

.sidebar-icons {
  display: flex;
  flex-direction: column;
  justify-content: center;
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
  height: 44px;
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

.second-sidebar-content h1 {
  margin: 26px 21px 0px;
  color: #372F9D;
  font-size: 16px;
  font-weight: 600;
}

.second-sidebar-content img{
  width: 15px;
}

.sidebar-line {
  margin: 0;
}

.phases-list {
  font-size: 14px;
  padding: 11px 9px 0px;
}

.phases-list a {
  color: #1D143D;
  text-decoration: none;
}

.phase {
  height: 34px;
  width: 238px;
  padding: 7px 13px;
  display: flex;
  align-items: center;
  border-radius: 8px;
  text-decoration: none;
}

.phase.active-phase {
  color: white;
  background-color: var(--purple);
}

.phase.active-phase span{
  color: white;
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
  margin: 69px 18px 24px;
  height: 32px;
  width: 220px;
  padding: 6px;
  background-color: white;
  color: #372F9D;
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 6px;
  font-size: 14px;
  font-weight: 500;
  border: 1px solid #372F9D;
  border-radius: 8px;
}

  </style>
  