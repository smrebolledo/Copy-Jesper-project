<template>
<div class="filter">
    <span>
        <img :src=icon[filterBy] class="small-logo" alt="icono" />
        {{ info[filterBy] }}
        <img src="@/assets/icons/DownCaret.svg" class="small-logo" alt="icono" />
    </span>
    <div class="dropdown-content">
        <a href="#">Todos</a>
        <a href="#">Link 2</a>
        <a href="#">Link 3</a>
    </div>
</div>
</template>

<script>
import FlowIcon from "@/assets/icons/Flow-Purple.svg"
import UserIcon from "@/assets/icons/Members-Purple.svg"
import StatusIcon from "@/assets/icons/Gear.svg"
export default {
    props: {
        // 'title': String,
        'filterBy': String
    },
    data() {
        return {
            info: {
                'Flow': "Flujo",
                'User': "Usuario",
                'Status': "Estado"
            },
            icon: {
                'Flow': FlowIcon,
                'User': UserIcon,
                'Status': StatusIcon
            },
        }
    }
}
</script>

<style scoped>
.small-logo {
  	max-width: 20px;
}
.filter {
    display: flex column;
    /* background-color: white; */
    margin: 0 5px;
    padding: 5px;
    border-width: 2px;
    border-style: solid;
    border-color: #453da4;
    border-radius: 5px;
    /* box-shadow: 0 2px 5px rgba(0, 0, 0, 0.1); */
    position: relative;
    display: inline-block;
}
.filter:hover .dropdown-content {
  display: block;
}
.dropdown-content {
  display: none;
  position: absolute;
  min-width: 160px;
  /* box-shadow: 0px 8px 16px 0px rgba(0,0,0,0.2); */
  background-color: white;
  /* padding: 2px 0px; */
  z-index: 1;
}
.dropdown-content a {
  color: black;
  padding: 6px 6px;
  text-decoration: none;
  display: block;
  border-style: solid;
  border-color: #453da4;
  border-width: 0px 0px 1px 0px;
}
.dropdown-content a:hover {
  background-color: #f5f5f5;
}
</style>