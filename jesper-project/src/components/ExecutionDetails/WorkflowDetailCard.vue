<template>
    <div class="wf-detail-card-container">
        <div class="wf-icon-container">
            <img :src="icon" alt="icon" />
        </div>
        <div class="detail-info">
            <p class="title">{{ title }}</p>
            <p>{{ getDescription() }}</p>
        </div>
    </div>
</template>

<script>
import clock from "../../assets/icons/Clock.svg";
import person from "../../assets/icons/Person.svg";

export default{
    props: {
        type: String,
        title: String,
        description: String
    },
    data() {
        return {
            newDescription: ""
        }
    },
    computed: {
        icon() {
        if (this.type === "user") {
            return person;
        } 
        else if (this.type === "time") {
            return clock;
        }
        },
    },
    methods: {
        getDescription() {
            if (this.description === null) return "-";
            else if (this.type === "time") {
                const dateObject = new Date(this.description);
                const date = dateObject.toISOString().split('T')[0];
                const time = dateObject.toTimeString().split(' ')[0].slice(0, 5);
                return date + " " + time;
            }
            return this.description;
        }
    }
}
</script>

<style>
.wf-detail-card-container{
    width: 335px;
    height: 34px;
    font-size: 10px;
    align-items: center;
    display: flex;
}

.wf-icon-container{
    width: 30px;
    height: 100%;
    background-color: #E4E3F2;
    border: none;
    padding: 7px;
    display: flex;
    align-items: center;
}

.detail-info{
    width: 100%;
    background-color: white;
    display: flex;
    gap: 5px;
    padding: 10px;
}

.detail-info .title{
    font-weight: 600;
}
</style>