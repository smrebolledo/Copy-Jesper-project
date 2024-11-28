<template>
    <div class="wf-phases-list-container">
        <div class="wf-phases-title">
            <p>Etapas</p>
        </div>
        <div class="wf-phases-list">
            <div class="wf-phase" v-for="(phase) in phasesList">
                <div class="wf-flag"><img src="../../assets/icons/Flag-Filled.svg"></div>
                <p>{{ phase.name }}</p>
            </div>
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
    background-color: white;
    padding: 20px 15px;
    display: flex;
    flex-direction: column;
    gap: 10px;
}

.wf-phase {
    display: flex;
    align-items: center;
    gap: 5px;
    font-size: 10px;
    font-weight: 600;
}

.wf-flag{
    background-color: #aea8da;
    height: 15px;
    width: 15px;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
}

.wf-flag img{
    height: 10px;
    width: 10px;
}

</style>