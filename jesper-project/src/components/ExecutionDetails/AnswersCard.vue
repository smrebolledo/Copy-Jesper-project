<template>
    <div class="wf-answers-container">
        <div class="wf-type-title">
            <div class="flag"><img src="../../assets/icons/Flag.svg"></div>
            <p>{{ phase.type }}: {{ phase.name }}</p>
        </div>

        <div v-if="type === 'Caracterización'" class="answers">
            <div class="question-answer" v-for="(question, index) in sections[0]?.questions || []" :key="index">
                <p class="wf-question">{{ question.name }}</p>
                <p class="wf-answer">{{ question.answer }}</p>
            </div>
        </div>

        <div v-if="type === 'Checklist'" class="answers">
            <div class="wf-section" v-for="(section, index) in sections" :key="section.id || index">
                <p class="wf-section-name">{{ section.name }}</p>
                <div class="wf-checklist">
                    <div class="vertical-divider"></div>
                    <div class="question-answer-container">
                        <div class="question-answer" v-for="(question, index) in section.questions || []" :key="question.id || index">
                            <p class="wf-question">{{ question.name }}</p>
                            <p class="wf-answer" v-if="question.answer === null">-</p>
                            <p class="wf-answer" v-else :class="question.answer">
                                <img :src="icon(question.answer)" alt="">{{ getAnswer(question.answer) }}</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script>
import { getChecklistSections, getSectionQuestions } from '@/api/api';
import no from "../../assets/icons/No.svg";
import yes from "../../assets/icons/Yes.svg";

export default {
    props: {
        type: String,
        phase: Object
    },
    data() {
        return {
            token: sessionStorage.getItem('authToken'),
            sections: [],
            loading: true 
        };
    },
    async created() {
        await this.fetchSections();
        this.loading = false;
        
    },
    computed: {
        icon() {
            return (answer) => {
                if (answer === "yes") return yes;
                if (answer === "no") return no;
                return '';
            };
        },
    },
    methods: {
        async fetchSections() {
            try {
                const response = await getChecklistSections(this.token, this.phase.id);
                console.log("Fetched Sections:", response.data);
                this.sections = response.data;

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

                if (sectionIndex >= 0) {
                    this.sections[sectionIndex].questions = response.data;
                } else {
                    console.error(`Section with ID ${sectionId} not found.`);
                }
            } catch (error) {
                console.error("Error fetching questions:", error);
            }
        },
        getAnswer(answer) {
            if (answer === "yes") return "Si";
            if (answer === "no") return "No";
        }

    }
};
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
    display: flex;
    color: grey;
}

.wf-answer.yes {
  color: #2FC267;
}

.wf-answer.no {
  color: #CC2723;
}

.wf-answer img{
    margin-right: 2px;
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

.wf-section .wf-line {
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
