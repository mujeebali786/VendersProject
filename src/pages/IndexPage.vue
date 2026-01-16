<template>
  <div class="col-md-9 col-12 radius-30" :class="$q.dark.isActive ? 'bg-17181C' : ''">
    <div class="row " :class="$q.screen.lt.lg ? 'q-pa-md' : 'q-pa-36'">
      <div class="col-12" :class="$q.dark.isActive ? 'bg-positive' : ''">
        <div class="row" :class="$q.screen.gt.md ? '' : ''">
          <div class="col-12" :class="$q.screen.gt.md ? '' : ''">
            <TableComp :filter="filter" :rows="rows" :columns="columns" />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

import TableComp from 'src/components/TableComp.vue';

defineProps({
  filter: String
});

const columns = [
  {
    name: 'desc',
    required: true,
    label: 'ID',
    align: 'left',
    field: row => row.id,
    format: val => `${val}`,
    sortable: true
  },
  { align: 'left', label: 'Name', field: 'name', sortable: true },
  { align: 'left', label: 'Active', field: 'active' },
  { align: 'left', label: 'E-mail', field: 'email', sortable: true },
  { align: 'left', label: 'Currency', field: 'currency' },
  { align: 'left', label: 'Balance', field: 'balance' },
  { align: 'left', label: 'Past Due', field: 'past' },
  { align: 'left', label: 'AutoPay', field: 'autoPay' },
  { align: 'left', label: 'Users', field: 'users', sortable: true, sort: (a, b) => parseInt(a, 10) - parseInt(b, 10) }
]

const rows = ref([
  {
    id: 'AARONFIT0001',
    name: 'Aaron Fitz Electrical',
    active: 'yes',
    email: 'smilkri@gmail.com',
    currency: 'USD',
    balance: '$5,725.81',
    past: '$0.00',
    autoPay: 'Yes',
    users: 1,
  },
  {
    id: 'AARONFIT0001',
    name: 'Aaron Fitz Electrical',
    active: 'No',
    email: 'smilkri@gmail.com',
    currency: 'USD',
    balance: '$5,725.81',
    past: '$0.00',
    autoPay: 'Yes',
    users: 1
  },
  {
    id: 'AARONFIT0001',
    name: 'Aaron Fitz Electrical',
    active: 'yes',
    email: 'smilkri@gmail.com',
    currency: 'USD',
    balance: '$5,725.81',
    past: '$0.00',
    autoPay: 'Yes',
    users: 1
  },
  {
    id: 'AARONFIT0001',
    name: 'Aaron Fitz Electrical',
    active: 'yes',
    email: 'smilkri@gmail.com',
    currency: 'USD',
    balance: '$5,725.81',
    past: '$0.00',
    autoPay: 'Yes',
    users: 1
  },
  {
    id: 'AARONFIT0002',
    name: 'Aaron Fitz Electrical',
    active: 'No',
    email: 'smilkri@gmail.com',
    currency: 'USD',
    balance: '$5,725.81',
    past: '$0.00',
    autoPay: 'Yes',
    users: 1
  },
  {
    id: 'AARONFIT0001',
    name: 'Aaron Fitz Electrical',
    active: 'yes',
    email: 'smilkri@gmail.com',
    currency: 'USD',
    balance: '$5,725.81',
    past: '$0.00',
    autoPay: 'Yes',
    users: 1
  },
  {
    id: 'AARONFIT0003',
    name: 'Aaron Fitz Electrical',
    active: 'NO',
    email: 'smilkri@gmail.com',
    currency: 'USD',
    balance: '$5,725.81',
    past: '$0.00',
    autoPay: 'Yes',
    users: 1
  },
  {
    id: 'AARONFIT0001',
    name: 'Aaron Fitz Electrical',
    active: 'yes',
    email: 'smilkri@gmail.com',
    currency: 'USD',
    balance: '$5,725.81',
    past: '$0.00',
    autoPay: 'Yes',
    users: 1
  },
  {
    id: 'AARONFIT0001',
    name: 'Aaron Fitz Electrical',
    active: 'yes',
    email: 'smilkri@gmail.com',
    currency: 'USD',
    balance: '$5,725.81',
    past: '$0.00',
    autoPay: 'Yes',
    users: 1
  },
  {
    id: 'AARONFIT0001',
    name: 'Aaron Fitz Electrical',
    active: 'yes',
    email: 'smilkri@gmail.com',
    currency: 'USD',
    balance: '$5,725.81',
    past: '$0.00',
    autoPay: 'Yes',
    users: 1
  },
])

</script>
