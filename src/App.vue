<script setup lang="ts">
import { ref } from "vue";
import d20Url from "@/assets/d20.svg";
import { DND_DICE, MAX_DICE_COUNT } from "@/lib/die";
import { rollDice } from "@/lib/roll";

const notation = ref("");
const message = ref("");
const invalid = ref(false);
const history = ref<{ id: number; notation: string; message: string }[]>([]);
const HISTORY_LIMIT = 10;
let nextId = 0;

function roll() {
    if (notation.value.trim() === "") return;
    const result = rollDice(notation.value);
    invalid.value = !result.ok;
    message.value = result.ok ? result.message : result.error;
    if (result.ok) {
        history.value = [
            {
                id: nextId++,
                notation: notation.value.trim(),
                message: result.message,
            },
            ...history.value,
        ].slice(0, HISTORY_LIMIT);
    }
}

function clearHistory() {
    history.value = [];
}
</script>

<template>
  <main class="container">
    <img :src="d20Url" alt="" width="96" height="96" class="die" />
    <h1>D20 Roller</h1>
    <form @submit.prevent="roll">
      <fieldset>
        <label for="notation">Enter the dice to roll:</label>
        <small id="help">
          Use <code>NdS</code>: <code>N</code> is how many dice (1&ndash;{{ MAX_DICE_COUNT }}) and
          <code>S</code> is the number of sides ({{ DND_DICE.join(", ") }}). Leave out <code>N</code>
          to roll one die. Examples: <code>d20</code>, <code>2d6</code>, <code>4d8</code>.
        </small>
      </fieldset>
      <fieldset role="group">
        <input
          id="notation"
          v-model="notation"
          type="text"
          inputmode="numeric"
          placeholder="e.g. 2d12 or d20"
          :aria-invalid="invalid || undefined"
          aria-describedby="help result"
        />
        <button type="submit">Roll</button>
      </fieldset>
    </form>
    <p id="result" :role="invalid ? 'alert' : 'status'" aria-live="polite">{{ message }}</p>
    <section v-if="history.length" aria-labelledby="history-title">
      <h2 id="history-title">History</h2>
      <ol class="history">
        <li v-for="entry in history" :key="entry.id">
          <strong>{{ entry.notation }}</strong> &mdash; {{ entry.message }}
        </li>
      </ol>
      <button type="button" class="secondary outline" @click="clearHistory">Clear history</button>
    </section>
  </main>
</template>

<style scoped>
section {
  text-align: left;
}

.history {
  list-style: none;
  padding: 0;
}

.die {
  align-self: center;
}

main {
  max-width: 32rem;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  text-align: center;
}
</style>
