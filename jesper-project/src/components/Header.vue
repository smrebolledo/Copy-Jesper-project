<template>
    <div class="sidebar-icon">
        <img src="@/assets/icons/SideLines.svg" class="sidelines" @click="toggleSidebarInSidebar"/>
        <User @logout="handleLogout"></User>
    </div>
</template>

<script>
import User from '@/components/User.vue'

export default {
    components: {
        User
    },
    data() {
      return {
        token: sessionStorage.getItem('token'),
      };
    },
    methods: {
        handleLogout() {
          sessionStorage.clear();
          this.$router.push({ name: 'Login' });
        },

        toggleSidebarInSidebar() {
          this.$emit('toggle-sidebar');
        }
    }
}

</script>

<style>
.sidebar-icon {
  margin: 0 auto;
  padding-top: 18px;
  display: flex;
  flex-direction: row;
  align-items: flex-start;
  justify-content: space-between;
  height: 68px;
  max-width: 1016px;
  cursor: pointer;
}

.sidebar-icon .sidelines {
  height: 12px;
}

.sidebar-icon .user {
  height: 30px;
}
</style>