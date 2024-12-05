<template> 
    <div class="popup-overlay">
      <div class="popup-content">
        <div class="popup-header">
          <h2> Nuevo Preset prompt</h2>
          <button @click="closePopup" class="close-button">×</button>
        </div>
        <div class="popup-body">
          <input type="text" v-model="newPromptTitle" placeholder="Título" class="input-title" />
          <textarea v-model="newPromptDescription" placeholder="Describe el checklist que necesitas..." class="textarea-description"></textarea>
          <button @click="addPrompt" class="add-button">+ Agregar</button>
        </div>
        <div class="preset-prompts">
          <div v-for="(prompt, index) in prompts" :key="index" class="prompt-item">
            <p>{{ prompt.title }}</p>
            <button @click="removePrompt(prompt.id)" class="delete-button">
              <img src="@/assets/icons/Trash.svg" class="small-logo" alt="icono" />
            </button>
          </div>
        </div>
      </div>
    </div>
</template>
  
  <script>
  import { postPresetPrompt, getPresetPrompts, deletePresetPrompt } from '@/api/api';

  export default {
    data() {
      return {
        showPopup: true,
        newPromptTitle: '',
        newPromptDescription: '',
        prompts: [],
      };
    },
    created() {
      this.token = sessionStorage.getItem('authToken');
      this.loadPrompts();
      
    },
    methods: {
      loadPrompts() {
      getPresetPrompts(this.token)
        .then((response) => {
          this.prompts = response.data;
          console.log("PROMPTS", response.data);
        })
        .catch((error) => {
          console.log("Error fetching prompts:", error);
        });
    },
      closePopup() {
        this.$emit('closePopup');
      },
      addPrompt() {
        if (this.newPromptTitle && this.newPromptDescription) {
          postPresetPrompt(this.token, this.newPromptTitle, this.newPromptDescription)
          .then(() => {
            this.newPromptTitle = '';
            this.newPromptDescription = '';
            this.$emit('addPrompt');
            this.closePopup();
          })
          .catch((error) => {
            console.error("Error posting preset prompt:", error)
          });          
        }
      },
      removePrompt(id) {
        deletePresetPrompt(this.token, id)
        .then(() => {
          this.loadPrompts();
          this.$emit('deletePrompt');
        })
        .catch((error) => {
          console.error("Error deleting prompt:", error)
        });
      }
    },
  };
  </script>
  
  <style scoped>
  .popup-overlay {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: rgba(0, 0, 0, 0.5);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 1000;
  }
  .popup-content {
    background: #fff;
    padding: 20px;
    width: 500px;
    border-radius: 10px;
    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.2);
  }
  .popup-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 20px;
  }
  .close-button {
    background: transparent;
    border: none;
    font-size: 1.5rem;
    cursor: pointer;
  }
  .input-title {
    width: 100%;
    padding: 10px;
    margin-bottom: 15px;
    border: 1px solid #ccc;
    border-radius: 5px;
  }
  .textarea-description {
    width: 100%;
    height: 100px;
    padding: 10px;
    border: 1px solid #ccc;
    border-radius: 5px;
    margin-bottom: 15px;
  }
  .add-button {
    background-color: #4CAF50;
    color: white;
    padding: 10px;
    border: none;
    border-radius: 5px;
    cursor: pointer;
  }
  .add-button:hover {
    background-color: #45a049;
  }
  .preset-prompts {
    margin-top: 20px;
    max-height: 200px;
    overflow-y: auto;
  }
  .prompt-item {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 10px;
    border-bottom: 1px solid #eee;
  }
  .delete-button {
    background: transparent;
    border: none;
    cursor: pointer;
    font-size: 1rem;
    color: #f00;
  }
</style>
  