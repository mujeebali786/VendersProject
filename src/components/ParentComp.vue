<template>
  <ChildComp @update-value="handleUpdate" />
  <p>Value from Child: {{ value }}</p>
</template>

<script setup>
import { ref } from 'vue';
import ChildComp from './ChildComp.vue';

const value = ref('');

const handleUpdate = (newValue) => {
  value.value = newValue;
};
</script>