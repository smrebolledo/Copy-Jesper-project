<template>
    <div class="wf-detail-card-container">
        <div class="wf-icon-container"></div>
        <div class="detail-info">
            <p class="title">{{ title }}</p>
            <p>{{ description }}</p>
        </div>
    </div>
</template>

<script>
export default{
    props: {
        type: String,
        title: String,
        description: String
    },
    data() {
        return {
            defaultDescription: "-"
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