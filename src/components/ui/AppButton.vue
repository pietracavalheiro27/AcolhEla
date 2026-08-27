<script setup>
defineProps({
  texto: {
    type: String,
    default: 'Clique aqui'
  }
})
</script>

<template>
    
  <button class="app-button">
    <slot>{{ texto }}</slot>
  </button>
</template>

<style scoped>
.app-button {
  border: none;
  background-color: #680019;
  color: white;
  padding: 10px 18px;
  border-radius: 7px;
  font-family: Georgia, "Times New Roman", serif;
  font-size: 12px;
  cursor: pointer;
  transition: 0.2s;
}

.app-button:hover {
  background-color: #8a092b;
  transform: translateY(-2px);
}
</style>