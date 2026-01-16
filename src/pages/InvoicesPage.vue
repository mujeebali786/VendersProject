<template>
    <div class="col-md-9 col-12 radius-30" :class="$q.dark.isActive ? 'bg-17181C' : ''">
      <div class="row " :class="$q.screen.lt.lg ? 'q-pa-md' : 'q-pa-36'">
        <div class="col-12" :class="$q.dark.isActive ? 'bg-positive' : ''">
          <div class="row" :class="$q.screen.gt.md ? '' : ''">
            <div class="col-12" :class="$q.screen.gt.md ? '' : ''">
              <TableComp :filter="filter" :rows="rows"/>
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

const rows = ref([
  {
    id: 'AASS11',
    name: 'Aaron Electrical',
    active: 'yes',
    email: 'sdfdsfaf@gmail.com',
    currency: 'USD',
    balance: '$5,725.81',
    past: '$0.00',
    autoPay: 'No',
    users: 1,
  },
  {
    id: 'assa212',
    name: 'Aaron Fitz Electrical',
    active: 'No',
    email: 'smilkri@gmail.com',
    currency: 'USD',
    balance: '$5,725.81',
    past: '$0.00',
    autoPay: 'Yes',
    users: 9
  },
  {
    id: 'aas23423',
    name: 'dfsaf  Electrical',
    active: 'yes',
    email: 'smilkri@gmail.com',
    currency: 'USD',
    balance: '$5,725.81',
    past: '$0.00',
    autoPay: 'Yes',
    users: 31
  },
  {
    id: 'ass2134',
    name: 'Aaro Electrical',
    active: 'yes',
    email: 'dfads@gmail.com',
    currency: 'USD',
    balance: '$5,725.81',
    past: '$0.00',
    autoPay: 'NO',
    users: 3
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
