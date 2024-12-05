<template>
<div class="filter">
    <span class="small-text">
        <img :src=icon[filterType] class="small-logo" alt="icono" />
        {{ info[filterType] }}
        <img src="@/assets/icons/DownCaret.svg" class="small-logo" alt="icono" />
    </span>
    <div class="dropdown-content">
        <a
        :class="{ selected: selectedFilter === 'Todos', unselected: selectedFilter !== 'Todos' }"
        href="#"
        @click="setFilter('Todos')">Todos los {{ info[filterType] }}s</a>
        <a
        v-for="(filter, index) in filterOptions"
        :key="index"
        :class="{ selected: selectedFilter === filter, unselected: selectedFilter !== filter }"
        href="#"
        @click="setFilter(filter)">{{ filter }}</a>
    </div>
</div>
</template>

<script>
import FlowIcon from "@/assets/icons/Flow-Purple.svg"
import UserIcon from "@/assets/icons/Members-Purple.svg"
import StatusIcon from "@/assets/icons/Gear.svg"
import { inject, ref, watch } from "vue";
export default {
    props: {
        'filterType': String,
        'filterOptions': Array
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
            filterIndex: {
                'Flow': 0,
                'User': 1,
                'Status': 2
            },
            selectedFilter: 'Todos'
        }
    },
    setup() {
        const selectedFilter = ref("Todos");
        const resetFilters = inject("resetFilters");
        watch(resetFilters, () => {
            selectedFilter.value = "Todos";
        });
        const setFilter = (filter) => {
            selectedFilter.value = filter;
            const filterData = {
                id: filterIndex.value[filterType.value],
                filterBy: filter,
            };
            emit("set-filter", filterData);
        };
        return {
            selectedFilter,
            setFilter,
        };
    },
    methods: {
        setFilter(filter_this) {
            this.selectedFilter = filter_this;
            const filterData = {
                id: this.filterIndex[this.filterType],
                filterBy: filter_this
            }
            this.$emit("set-filter", filterData)
        },
        resetFilter() {
            this.selectedFilter = "Todos";
        },
    },
}
</script>

<style scoped>
.small-logo {
  	max-width: 20px;
}
.filter {
    display: flex column;
    margin: 0 5px;
    padding: 5px;
    border-width: 2px;
    border-style: solid;
    border-color: #453da4;
    border-radius: 5px;
    position: relative;
    display: inline-block;
    font-size: 13px;
}
.filter:hover .dropdown-content {
  display: block;
}
.dropdown-content {
  display: none;
  position: absolute;
  min-width: 160px;
  background-color: white;
  z-index: 1;
}
.dropdown-content a {
  padding: 6px 6px;
  text-decoration: none;
  display: block;
  border-style: solid;
  border-color: #453da4;
  border-width: 0px 0px 1px 0px;
  font-size: small;
}
.dropdown-content a:hover {
  background-color: #f5f5f5;
}
.dropdown-content a.selected {
    color: #453da4;
    font-weight: bold;
}
.dropdown-content a.unselected {
    color: black;
    font-weight: 100;
}
</style>