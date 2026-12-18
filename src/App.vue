<script setup lang="ts">
import { ref } from "vue";
import { rollDice } from "@/lib/roll";

const notation = ref("");
const message = ref("");
const invalid = ref(false);

function roll() {
  if (notation.value.trim() === "") return;
  const result = rollDice(notation.value);
  invalid.value = !result.ok;
  message.value = result.ok ? result.message : result.error;
}
</script>

<template>
  <main class="container">
    <h1>D20 Roller</h1>
    <form @submit.prevent="roll">
      <fieldset>
        <label for="notation">Enter the dice to roll:</label>
      </fieldset>
      <fieldset role="group">
        <input
          id="notation"
          v-model="notation"
          type="text"
          inputmode="numeric"
          placeholder="e.g. 2d12 or d20"
          :aria-invalid="invalid || undefined"
          aria-describedby="result"
        />
        <button type="submit">Roll</button>
      </fieldset>
    </form>
    <p id="result" :role="invalid ? 'alert' : 'status'" aria-live="polite">{{ message }}</p>
  </main>
</template>

<style scoped>
main {
  max-width: 32rem;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  text-align: center;
}
</style>
