<template>
  <div id="app">
    <nav class="navigation">
      <h1>Vue Coverage Test</h1>
      <div class="nav-links">
        <RouterLink to="/page-one" class="nav-link">Page One</RouterLink>
        <RouterLink to="/page-two" class="nav-link">Page Two</RouterLink>
      </div>
    </nav>
    <main>
      <RouterView />
    </main>
  </div>
</template>

<script setup lang="ts">
import { RouterLink, RouterView } from "vue-router";
</script>

<style scoped>
#app {
  font-family: Arial, sans-serif;
}

.navigation {
  background-color: #f8f9fa;
  padding: 1rem;
  border-bottom: 1px solid #dee2e6;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.navigation h1 {
  margin: 0;
  color: #333;
  font-size: 1.5rem;
}

.nav-links {
  display: flex;
  gap: 1rem;
}

.nav-link {
  padding: 0.5rem 1rem;
  text-decoration: none;
  color: #007bff;
  border-radius: 4px;
  transition: background-color 0.2s;
}

.nav-link:hover {
  background-color: #e9ecef;
}

.nav-link.router-link-active {
  background-color: #007bff;
  color: white;
}

main {
  min-height: calc(100vh - 80px);
}
</style>
