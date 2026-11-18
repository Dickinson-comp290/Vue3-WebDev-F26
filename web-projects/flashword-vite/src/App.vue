<script>
import WordCard from './components/WordCard.vue';
import ScoreLine from './components/ScoreLine.vue';

export default {
  components: { ScoreLine, WordCard },
  data() {
    return {
      words: [
        {
          word_spanish: 'hola',
          word_english: 'hello',
          hint: 'greeting',
        },
        {
          word_spanish: 'uno',
          word_english: 'one',
          hint: 'number',
        },
        {
          word_spanish: 'gris',
          word_english: 'grey',
          hint: 'color',
        },
      ],
      correctCount: 0,
      completed: false,
    };
  },
  computed: {
    shuffledWords() {
      return [...this.words].sort(() => 0.5 - Math.random());
    },
    wordCount() {
      return this.words.length;
    },
  },
  watch: {
    correctCount() {
      this.completed = this.correctCount == this.wordCount;
    },
  },
  methods: {
    incrementCorrectCount() {
      this.correctCount++;
    },
  },
};
</script>

<template>
  <div id="app" v-cloak>
    <h1>FlashWord</h1>

    <ScoreLine
      v-bind:correct-count="correctCount"
      v-bind:word-count="wordCount"
      v-bind:completed="completed"
    ></ScoreLine>

    <div id="cards">
      <WordCard
        v-for="word in shuffledWords"
        v-bind:key="word.word_spanish"
        v-bind:word="word"
        v-on:incrementCorrectCount="incrementCorrectCount"
      ></WordCard>
    </div>
  </div>
</template>

<style scoped>
[v-cloak] {
  display: none;
}

#app {
  font-family: Avenir, Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-align: center;
  color: black;
  margin-top: 60px;
}

#cards {
  justify-content: center;
  display: grid;
  grid-template-columns: 300px 300px 300px;
  grid-gap: 30px;
}

.card {
  background-color: #e8f0ff;
  border-radius: 5px;
  padding: 10px 0;
  font-size: 25px;
}

input[type='text'] {
  border: 0;
  font-size: 25px;
  border-radius: 5px;
  margin-top: 5px;
  text-align: center;
  padding: 5px;
}

.word {
  font-weight: bold;
  padding: 0;
  margin: 0;
}

.correctAnswer {
  padding: 0;
  margin: 0;
}

.correct {
  color: #0f5132;
  background-color: #d1e7dd;
}
</style>
