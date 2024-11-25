<template>
  <div class="second-sidebar">
    <div class="second-sidebar-header">
      <a href="#" @click="showFlows ? closeSecondSidebar() : showFlows = true">
        <img src="@/assets/icons/LeftArrow.svg" alt="Back Icon" />
        {{ showFlows ? 'Atrás' : 'Flujos de trabajo' }}
      </a>
    </div>
    <hr class="custom-hr" />
    <div v-if="loading" class="second-sidebar-content">
      <p>Loading...</p>
    </div>
    <div v-else class="second-sidebar-content">
      <h1>{{ showFlows ? 'Flujos de trabajo' : 'Listado de etapas' }}</h1>
      <div class="phases-list">
        <div v-for="(item, index) in showFlows ? flows : phases" 
            :key="index"
            :class="['phase', { 'active-phase': isActiveRoute(showFlows ? `/workflow/${item.id}` : `/workflow/${workflow.id}/checklist/${item.id}`) }]"
            @click="showFlows ? handleFlowClick(item.id) : navigateToPhase(item)">
            <span><img class="icon" :src="isActiveRoute(showFlows ? `/workflow/${item.id}` : `/workflow/${workflow.id}/checklist/${item.id}`) ? dotsNineWhiteIcon : dotsNineIcon" /></span>
            <span>{{ item.name }}</span>
        </div>
      </div>
      <button v-if="!showFlows" class="add-step-btn" @click="showPopup = true">
        <img src="@/assets/icons/Plus-Purple.svg" /> Añadir etapa
      </button>
      <AddPhasePopup :isOpen="showPopup" :workflowId="computedWorkflowId" @add-phase="handleAddPhase" @navigateToNewPhase="navigateToNewPhase" @close-popup="showPopup = false"/>
    </div>
    <hr v-if="!showFlows" class="custom-hr" />
  </div>
</template>

<script>
import AddPhasePopup from './AddPhasePopUp.vue';
import dotsNineIcon from '@/assets/icons/DotsNine.svg';
import dotsNineWhiteIcon from '@/assets/icons/DotsNine-White.svg';
import { useRoute } from 'vue-router';
import { getWorkflowChecklists } from '@/api/api'

export default {
  components: { AddPhasePopup },
  props: {
      flows: {
        type: Array,
        required: true,
      },
    },
  data() {
    return {
      token: sessionStorage.getItem('authToken'),
      phases: [],
      workflow: null,
      selectedChecklistId: null,
      showFlows: true,
      showPopup: false,
      fetchInterval: null,
      loading: false,
    };
  },
  computed: {
    dotsNineIcon() {
      return dotsNineIcon;
    },
    dotsNineWhiteIcon() {
      return dotsNineWhiteIcon;
    },
    computedWorkflowId() {
      return this.workflow ? this.workflow.id : null;
    }
  },
  methods: {
    handleFlowClick(id) {
      this.setWorkflow(id);
      this.loading = true;
      this.loadChecklists();
      this.showFlows = false;
    },
    setWorkflow(id) {
      const index = this.flows.findIndex(flow => flow.id === id);
      const selectedWorkflow = this.flows[index];
      this.workflow = selectedWorkflow;
      sessionStorage.setItem('workflowName', selectedWorkflow.name);
      sessionStorage.setItem('workflowDescription', selectedWorkflow.description);
    },
    loadChecklists() {
      getWorkflowChecklists(this.token, this.workflow.id)
        .then((response) => {
          console.log("CHECKLISTS", response.data);
          this.phases = response.data;
          this.loading = false;
        })
        .catch((error) => {
          console.error("Error fetching flows:", error);
        });
    },
    navigateToNewPhase(workflowId, phase) {
      this.showPopup = false;
      if (phase.type == "Checklist") {
        this.navigateToChecklist(workflowId, phase);
      }
      else {
        this.navigateToCharacterization(workflowId, phase);
      }
    },
    navigateToPhase(phase) {
      if (phase.type == "Checklist") {
        this.navigateToChecklist(this.workflow.id, phase);
      }
      else {
        this.navigateToCharacterization(this.workflow.id, phase);
      }
    },
    navigateToCharacterization(worfklowId, phase) {
      this.$router.push({
        name: 'Caracterizacion',
        params: { workflowId: worfklowId, caracterizacionId: phase.id },
      })
    },
    navigateToChecklist(worfklowId, phase) {
      this.$router.push({
        name: 'ChecklistDetail',
        params: { workflowId: worfklowId, checklistId: phase.id},
      })
    },
    isActiveRoute(path) {
      const route = useRoute();
      return route.path.startsWith(path);
    },
    closeSecondSidebar() {
      this.$emit('close-sidebar');
    },
    handleAddPhase(newPhase) {
      this.phases.push(newPhase);
      this.showPopup = false;
    },
  },
};
</script>

<style scoped>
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

.custom-hr {
  border: none;
  height: 1px;
  background-color: rgba(55, 47, 157, 0.1);
  margin: 0;
  width: 100%;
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

.phase {
  width: 238px;
  padding: 7px 10px;
  display: flex;
  flex-direction: row;
  align-items: center;
  align-content: center;
  border-radius: 8px;
  text-decoration: none;
  cursor: pointer;
}

.icon{
  height: 14px;
  margin: 0 5px;
}

.phase.active-phase {
  color: white;
  background-color: var(--purple);
}

.phase.active-phase span{
  color: white;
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
  cursor: pointer;
}
</style>
