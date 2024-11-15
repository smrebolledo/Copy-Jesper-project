<template>
    <div class="workflow-details-container" ref="container">
      <Sidebar ref="sidebarComponent"/>
      <div class="workflow-details-main-content">
        <Header @toggle-sidebar="toggleSidebarInSidebar"></Header>
        
        <div v-if="loading" class="workflow-details-main">
          <p>Loading...</p>
        </div>

        <div class="workflow-top-bar"></div>
        <WorkflowCard name="" description=""></WorkflowCard>
        <div class="workflow-meta"></div>
        <div class="workflow-phases">
          <WorkflowPhasesCard/>
          <div class="phases-answers"></div>
        </div>
      </div>
    </div>
</template>

<script>
import WorkflowCard from '@/components/WorfklowDetails/WorkflowOverviewCard.vue';
import WorkflowPhasesCard from '@/components/WorfklowDetails/WorkflowPhasesCard.vue';

export default{
    components: {
        WorkflowCard, WorkflowPhasesCard
    },
    data() {
        return {
            token: sessionStorage.getItem('authToken'),
            loading: true,
        }
    }
}

</script>