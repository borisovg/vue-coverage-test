<template>
  <button @click="handleClick" class="btn">Click Me - Button One</button>
</template>

<script setup lang="ts">
const emit = defineEmits<{
  buttonClicked: [message: string];
}>();

const handleClick = () => {
  emit("buttonClicked", "Button One was clicked!");
};
</script>

<style scoped>
.btn {
  padding: 10px 20px;
  background-color: #4caf50;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 16px;
}

.btn:hover {
  background-color: #45a049;
}
</style>
