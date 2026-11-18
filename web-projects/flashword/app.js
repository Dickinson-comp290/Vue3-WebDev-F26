const Flashword = {
  data() {
    return {
      wordA: 'hola',
      wordB: 'hello',
      answer: '',
      correct: null,
      showFeedback: false,
      hasError: false,
      answerCount: 0,
      correctCount: 0,

      // Array of objects example
      words: [
        { wordA: 'hola', wordB: 'hello' },
        { wordA: 'adios', wordB: 'goodbye' },
        { wordA: 'uno', wordB: 'one' },
        { wordA: 'dos', wordB: 'two' },
      ],
    };
  },
  watch: {
    answer(newAnswer) {
      if (newAnswer != '') {
        this.hasError = false;
      }
    },

    correctCount() {
      // Vue reacts to this change and recalculates showBadge.
    },
  },
  computed: {
    checkHasError() {
      if (this.hasError) {
        return 'error';
      }
    },

    correctPercentage() {
      if (this.answerCount == 0) {
        return 0;
      }
      return (this.correctCount / this.answerCount) * 100;
    },
    showBadge() {
      return this.correctPercentage >= 80;
    },
  },
  methods: {
    checkAnswer() {
      if (this.answer == '') {
        this.hasError = true;
        return;
      }

      this.hasError = false;
      this.answerCount++;
      this.correct = this.wordB == this.answer;

      if (this.correct) {
        this.correctCount++;
      }

      this.showFeedback = true;
    },
    reset() {
      this.answer = '';
      this.showFeedback = false;
      this.correct = null;
      this.hasError = false;
      this.answerCount = 0;
      this.correctCount = 0;

      // Reset to a new random word
      const randomIndex = Math.floor(Math.random() * this.words.length);
      this.wordA = this.words[randomIndex].wordA;
      this.wordB = this.words[randomIndex].wordB;
    },
  },
};

// eslint-disable-next-line no-unused-vars, no-undef
const app = Vue.createApp(Flashword).mount('#app');
