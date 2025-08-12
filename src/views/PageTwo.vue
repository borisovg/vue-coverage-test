<template>
  <div class="page">
    <h1>Page Two</h1>
    <p>This is the second page for testing code coverage with Istanbul vs V8 providers.</p>
    <ButtonTwo @button-clicked="handleButtonClick" />
    <div v-if="lastMessage" class="message">
      {{ lastMessage }}
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from "vue";
import ButtonTwo from "../components/ButtonTwo.vue";

const lastMessage = ref("");

const handleButtonClick = (message: string) => {
  console.log("Page Two received:", message);
  lastMessage.value = message;
};
</script>

<style scoped>
.page {
  padding: 20px;
  max-width: 600px;
  margin: 0 auto;
}

.message {
  margin-top: 20px;
  padding: 10px;
  background-color: #f0f0f0;
  border-radius: 4px;
  border-left: 4px solid #2196f3;
}

h1 {
  color: #333;
}
</style>
