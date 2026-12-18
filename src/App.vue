<script setup lang="ts"></script>

<template>
  <main class="container">
    <h1>D20 Roller</h1>
    <fieldset role="group">
      <input type="text" inputmode="numeric" placeholder="Number of sides" />
      <button>submit</button>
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
