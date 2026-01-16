<template>
  <q-item v-for="(item,index) in items" :key="index" :to="item.to" class="radius-30" exact active-class="bg-primary text-black">
    <q-item-section class="q-py-sm" avatar>
      <q-icon :name="item.icon" />
    </q-item-section>
    <q-item-section>
      {{ item.label }}
    </q-item-section>
  </q-item>
</template>

<script setup>
const items = [
  {
    label: 'Dashboard',
    icon: 'home',
    to: '/practice'
  },
  {
    label: 'Vendors',
    icon: 'group',
    to: '/'
  },
  {
    label: 'Invoices',
    icon: 'email',
    to: '/invoices'
  },
  {
    label: 'Payments',
    icon: 'account_balance_wallet',
    to: '/dfdsaf'
  },
  {
    label: 'Data Import',
    icon: 'data_thresholding',
    bgcolor: 'text-white'
  },
  {
    label: 'Integration',
    icon: 'integration_instructions',
    bgcolor: 'text-white'
  },
  {
    label: 'E-Mails',
    icon: 'email',
    bgcolor: 'text-white'
  },
  {
    label: 'Help',
    icon: 'help',
    bgcolor: 'text-white'
  },
]
</script>

<style scoped>
:deep(.q-item .q-item__section .q-item__label){
  color: white !important;
}
:deep(.q-item .q-item__section .q-item__label .q-item__section .q-icon) {
  color: white !important;
}

:deep(.q-expansion-item__toggle-icon){
  display: none;
}
:deep(.q-btn__content){
  justify-content: start;
}
</style>