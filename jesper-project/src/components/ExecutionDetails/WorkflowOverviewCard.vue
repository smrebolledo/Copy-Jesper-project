<template>
    <div class="flow-header">
        <div class="flow-icon">
            <img src="@/assets/icons/Flow.svg"/>
        </div>
        <div class="new-flow">
            <h1 contenteditable="true" @input="updateWorfklowName">{{ this.name }}</h1>
            <p contenteditable="true" @input="updateWorfklowDescription">{{ this.description }}</p>
        </div>
    </div>
</template>

<script>
export default{
    props: {
        name: String,
        description: String
    },
    data() {
        return {
            editableName: '',
            editableDescription: '',
        }
    }, 
    methods: {
        updateWorfklowName(event) {
            this.editableName = event.target.innerText;
            this.name = this.editableChecklistName;
        },
        updateWorfklowDescription(event) {
            this.editableDescription = event.target.innerText;
            this.description = this.editableChecklistDescription;
        },
    }
}
</script>

<style>
.flow-header {
  display: flex;
  align-items: center;
  max-width: 1016px;
  height: 68px;
  margin: 0 auto;
  background-color: white;
  border-radius: 5px;
  box-shadow: 0px 8px 10px -3px rgba(81, 75, 163, 0.15);
}

.flow-header .flow-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0;
  margin: 0;
  height: 100%;
  width: 56px;
  background-color: #372F9D;
}

.flow-header .flow-icon img{
  height: 20px;
}

.flow-header .new-flow {
  display: flex;
  flex-direction: column;
  margin-left: 10px; 
}

.flow-header .new-flow h1 {
  font-size: 18px;
  font-weight: 600;
  margin: 0;
}

.flow-header .new-flow p {
  font-size: 14px;
  font-weight: 400;
  margin: 0;
}
</style>