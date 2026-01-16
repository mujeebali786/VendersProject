<template>
  <input type="text" @input="sendValue" placeholder="Type something..." />
</template>

<script setup>
import { defineEmits } from 'vue';

const emit = defineEmits(['update-value']);

const sendValue = (event) => {
  emit('update-value', event.target.value);
  console.log(event.target.value);

};
</script>