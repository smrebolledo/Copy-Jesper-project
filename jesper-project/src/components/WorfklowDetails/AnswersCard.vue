<template>
    <div class="wf-answers-container">
        <div class="wf-type-title">
            <div class="flag"><img src="../../assets/icons/Flag.svg"></div>
            <p>{{ type }}: {{ phase.name }}</p>
        </div>

        <div v-if="type === 'Caracterización'" class="answers">
            <div class="question-answer" v-for="(question) in sections[0].questions">
                <p class="wf-question">{{ question.name }}</p>
                <p class="wf-answer">answer</p>
            </div>
        </div>

        <div v-if="type === 'Checklist'" class="answers">
            <div class="wf-section" v-for="(section) in sections">
                <p class="wf-section-name">{{ section.name }}</p>
                <div class="wf-checklist">
                    <div class="vertical-divider"></div>
                    <div class="question-answer-container">
                        <div class="question-answer" v-for="(question) in section.questions">
                            <p class="wf-question">{{ question.name }}</p>
                            <p class="wf-answer">{{ question.choices === null ? '-' : question.choices }}</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script>
import { getChecklistSections, getSectionQuestions } from '@/api/api'

export default{
    props: {
        type: String,
        phase: Object
    },
    data() {
        return {
            token: sessionStorage.getItem('authToken'),
            sections: null,
        }
    },
    async created() {
        await this.fetchSections();
    },
    methods: {
        async fetchSections() {
        try {
          const response = await getChecklistSections(this.token, this.phase.id);
          this.sections = response.data;
          console.log("SECTIONS: ", response.data);

          await Promise.all(
            this.sections.map(async (section) => {
              await this.fetchQuestions(section.id);
            })
          );

        } catch (error) {
          console.error("Error fetching sections:", error);
        }
      },
      async fetchQuestions(sectionId) {
        try {
          const response = await getSectionQuestions(this.token, sectionId);
          const sectionIndex = this.sections.findIndex((s) => s.id === sectionId);
          this.sections[sectionIndex].questions = response.data;
          console.log("QUESTIONS: ", response.data);
        } catch (error) {
          console.error("Error fetching questions:", error);
        }
      },
    }
}
</script>

<style>
.wf-answers-container {
    width: 826px;
    border-radius: 5px;
    box-shadow: 0px 8px 10px -3px rgba(81, 75, 163, 0.15);
    transition: height 0.3s;
}

.wf-type-title {
    background-color: white;
    color: #372f9d;
    height: 34px;
    display: flex;
    align-items: center;
    font-size: 13px;
    font-weight: 600;
}

.flag {
    background-color: #372f9d;
    height: 100%;
    width: 34px;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-right: 8px;
}

.flag img {
    width: 17px;
    height: 17px;
}

.answers {
    padding: 10px;
    display: flex;
    flex-direction: column;
    gap: 9px;
}

.question-answer {
    background-color: white;
    width: 100%;
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 15px;
    font-size: 12px;
    font-weight: 600;
    border-radius: 5px;
    box-shadow: 0px 3px 10px -3px rgba(81, 75, 163, 0.15);
    transition: height 0.3s;
}

.wf-answer {
    color: grey;
}

.wf-section {
    background-color: white;
    display: flex;
    flex-direction: column;
    padding: 12px;
}

.wf-section p {
    font-size: 12px;
    font-weight: 600;
}

.wf-section .wf-line{
    height: 50px;
}

.wf-checklist {
    display: flex;
    margin-top: 5px;
}

.vertical-divider {
  width: 3px;
  margin-right: 5px;
  background-color: rgba(55, 47, 157, 0.2);
}

.question-answer-container {
    width: 100%;
    display: flex;
    flex-direction: column;
    justify-content: center;
}


</style>