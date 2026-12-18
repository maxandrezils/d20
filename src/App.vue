<script setup lang="ts"></script>

<template>
  <main class="container">
    <h1>D20 Roller</h1>
    <fieldset>
      <p>
        Enter the number of sides for your die:
      </p>
    </fieldset>
    <fieldset role="group">

      <input type="text" inputmode="numeric" placeholder="e.g. 2d12 or d20" />
      <button>Roll</button>
    </fieldset>
    <p id="result"></p>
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
