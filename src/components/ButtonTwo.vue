<template>
  <button @click="handleClick" class="btn">Click Me - Button Two</button>
</template>

<script setup lang="ts">
const emit = defineEmits<{
  buttonClicked: [message: string];
}>();

const handleClick = () => {
  emit("buttonClicked", "Button Two was clicked!");
};
</script>

<style scoped>
.btn {
  padding: 10px 20px;
  background-color: #2196f3;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 16px;
}

.btn:hover {
  background-color: #1976d2;
}
</style>
