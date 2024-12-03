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
  	  	  	  	  	<li :class="{ active: isActiveRoute('/objetos') }">
  	  	  	  	  		<router-link to="/objetos">
  	  	  	  	  			<div class="link"><img src="@/assets/icons/Cube.svg" class="open-icon">Objetos</div>
  	  	  	  	  		</router-link>
  	  	  	  	  	</li>
					<li :class="{ active: isActiveRoute('/ejecuciones') }">
  	  	  	  	  		<router-link to="/ejecuciones">
  	  	  	  	  	    	<div class="link"><img src="@/assets/icons/Flow.svg" class="open-icon">Ejecuciones</div>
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
	  	  	  	  	    <img src="@/assets/icons/Home.svg" class="icon" alt="Home"/>
					</div>
  	  	  	  	  	<div class="icon-container" :class="{ 'clicked': clickedIcon === 'flow' }" @click="clickIcon('flow')">
  	  	  	  	      	<img src="@/assets/icons/Flow.svg" class="icon" alt="Flow"/>
					</div>
  	  	  	  	  	<div class="icon-container" :class="{ 'clicked': clickedIcon === 'members' }" @click="clickIcon('member')">
  	  	  	  	    	<img src="@/assets/icons/Members.svg" class="icon" alt="Members"/>
					</div>
  	  	  	  	  	<div class="icon-container" :class="{ 'clicked': clickedIcon === 'objects' }" @click="clickIcon('objects')">
  	  	  	  	    	<img src="@/assets/icons/Cube.svg" class="icon" alt="Objects"/>
					</div>
					<div class="icon-container" :class="{ 'clicked': clickedIcon === 'exec' }" @click="clickIcon('exec')">
  	  	  	  	      	<img src="@/assets/icons/Flow.svg" class="icon" alt="Flow"/>
					</div>
  	  	  	  	</div>
  	  	  	</div>
  	  	</div>
  	</aside>
  	<SecondSidebar 
  		v-if="isSecondSidebarOpen" 
  		:flows="flows"
  		@close-sidebar="closeSecondSidebar" 
  	/>
</div>
</template>

<script>
import { useRoute } from 'vue-router';
import { getWorkflows } from '@/api/api.js';
import SecondSidebar from './SecondSidebar.vue';

export default {
  	components: {
  		SecondSidebar,
  	},
  	data() {
  		return {
  	    	token: null,
  	    	isSidebarOpen: true,
  	    	isSecondSidebarOpen: false,
  	    	clickedIcon: null,
  	    	selectedFlowId: null,
  	    	selectedChecklistId: null,
  	    	flows: [],
  	    	fetchInterval: null, 
  	  	};
  	},
  	created() {
  		this.token = sessionStorage.getItem('authToken');
  		this.loadFlows();
  		this.startFetchingFlows();
  	},
  	beforeDestroy() {
  	  	clearInterval(this.fetchInterval);
  	},
  	methods: {
  		loadFlows() {
  	    getWorkflows(this.token)
  	    	.then((response) => {
  	        	this.flows = response.data;
  	        	// console.log("FLOWS", response.data);
  	      	})
  	      	.catch((error) => {
  	        	console.error("Error fetching flows:", error);
  	      	});
  	  	},
  	  	startFetchingFlows() {
  	    	this.fetchInterval = setInterval(() => {
  	      		this.loadFlows();
  	    	}, 5000);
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
.icons-containe .icon {
	width: 100%;
	height: 100%;
}
.icon-container img{
	width: 23px;
	height: 23px;
}
</style>
  