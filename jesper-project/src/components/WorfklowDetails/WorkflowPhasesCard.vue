<template>
    <div class="wf-phases-list-container">
        <div class="wf-phases-title">
            <p>Etapas</p>
        </div>
        <div class="wf-phases-list">
            <p v-for="(phase) in phasesList"></p>
        </div>
    </div>
</template>

<script>
export default{
    props: {
        phasesList: Object
    }
}
</script>

<style>
.wf-phases-list-container{
    width: 180px;
    height: 138px;
}

.wf-phases-title{
    background-color: #372f9d;
    color: white;
    font-size: 13px;
    font-weight: 600;
    height: 35px;
    padding: 12px;
    width: 100%;
}

.wf-phases-list{
    height: 103px;
    background-color: white;
}
</style>