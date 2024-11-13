<template>
<div class="tags-section">
    <div class="tags-head">
        <h5>Tags</h5>
        <button class="add-tag-btn" @click="agregarTag">Añadir</button>
    </div>
    <hr />
    <div class="tags">
    </div>
</div>
</template>
    
<script>
export default {
    props: {
        'title': String,
        'info': String
    }
}
</script>

<style scoped>
h4, h5, h6 {
    color: #453da4;
}
hr {
    margin-top: 5px;
    color: #e2e2ef;
}
.tags-section {
    width: auto;
    background-color: white;
    padding: 15px;
    border-radius: 5px;
    box-shadow: 0 2px 5px rgba(0, 0, 0, 0.1);
} 
.tags-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
}
.tags {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
}   
.tag {
    background-color: #e1e1e1;
    padding: 5px 10px;
    border-radius: 5px;
}
.add-tag-btn {
    background-color: #f5f5f7;
    color: #3d3d3d;
    border: none;
    padding: 10px 20px;
    border-radius: 5px;
    cursor: pointer;
}
</style>