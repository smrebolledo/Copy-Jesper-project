<template>
    <div class="phases-list">
      <div v-for="(item, index) in items"
        :key="index"
        :class="['phase', { 'active-phase': isActive(item) }]"
        @click="handleClick(item)">

        <div class="phase-content">
          <span><img class="icon" :src="isActive(item) ? dotsNineWhiteIcon : dotsNineIcon" /></span>
          <span class="phase-name">{{ item.name }}</span>
        </div>
        
        <button v-if="isFlows" class="trash-btn" @click.stop="removeItem(item.id)"><img src="@/assets/icons/Trash.svg" alt="Remove"/></button>
      </div>
    </div>
</template>
  
  <script>
  import dotsNineIcon from '@/assets/icons/DotsNine.svg';
  import dotsNineWhiteIcon from '@/assets/icons/DotsNine-White.svg';

  export default {
    props: {
      items: {
        type: Array,
        required: true,
      },
      workflowId: {
        type: Number,
        default: null,
      },
      isFlows: {
        type: Boolean,
        default: false,
      },
    },
    computed: {
      dotsNineIcon() {
        return dotsNineIcon;
      },
      dotsNineWhiteIcon() {
        return dotsNineWhiteIcon;
      }
    },
    methods: {
      isActive(item) {
        if (this.isFlows)
          return this.$route.path.startsWith(`/workflow/${item.id}`);
        if (item.type === "Checklist")
          return this.$route.path === `/workflow/${this.workflowId}/checklist/${item.id}`;
        return this.$route.path === `/workflow/${this.workflowId}/caracterizacion/${item.id}`
      },

      handleClick(item) {
        if (this.isFlows) {
          this.$emit('flow-click', item.id);
        } else {
          this.$emit('phase-click', item);
        }
      },
      
      removeItem(id) {
        this.$emit('remove-item', id);
      },
    },
  };
  </script>
  
  <style scoped>
  .phases-list {
    font-size: 13px;
    padding: 11px 9px 0px;
  }
  
  .phase {
    width: 238px;
    padding: 7px 10px;
    display: flex;
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
    border-radius: 8px;
    cursor: pointer;
  }

  .icon {
    height: 14px;
    margin: 0 5px;
  }
  
  .phase.active-phase {
    color: white;
    background-color: var(--purple);
  }
  
  .phase.active-phase span {
    color: white;
  }

  .trash-btn {
    background: none; 
    border: none;
    padding: 0;
    margin: 0;
    cursor: pointer;
  }

  .trash-btn img {
    width: 16px;
    height: 16px;
    background: none;
    border: none;
    padding: 0;
    margin: 0;
  }
  </style>
  