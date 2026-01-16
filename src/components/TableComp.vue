<template>
  <q-table flat title-class="fs-36 no-border q-my-sm" :rows="filterrow" :columns="columns" row-key="name"
    :grid="$q.screen.lt.md" :card-class="$q.dark.isActive ? 'bg-positive' : ''" title="Vendors"
    :pagination="initialPagination">
    <template v-slot:top-right>
      <q-btn @click="filterpopup = true" rounded no-caps
        :class="$q.dark.isActive ? 'bg-white text-black' : 'bg-black text-white'" icon-right="filter_alt" label="Filter"
        class="fs-20">
        <q-menu :offset="[100, 10]" class=" " style="border-radius: 33px;"
          :style="$q.screen.lt.md ? 'width: 300px' : 'width: 390px'">
          <q-item clickable v-ripple class="full-width bg-black">
            <q-item-section>Filters</q-item-section>
            <q-item-section avatar v-close-popup>
              <q-avatar color="white" text-color="black" icon="close" />
            </q-item-section>
          </q-item>
          <q-card class="q-pa-md" :class="$q.dark.isActive ? 'bg-white' : 'bg-dark'">
            <q-item class="full-width q-pa-none">
              <q-item-section class="items-end">
                <q-avatar color="black" text-color="white" icon="add" />
              </q-item-section>
            </q-item>
            <div class="q-gutter-y-md text-black q-pa-md q-mt-md"
              :class="$q.dark.isActive ? 'bg-teal-1' : 'bg-dark text-white'">
              <q-item clickable v-ripple class="full-width q-pa-none text-black">
                <q-item-section :class="$q.dark.isActive ? '' : 'text-white'">Filter</q-item-section>
                <q-item-section avatar>
                  <q-avatar color="red" text-color="white" icon="delete" />
                </q-item-section>
              </q-item>
              <div class="row q-gutter-y-md">
                <div class="col-12 q-pr-xs ">
                  <q-select :dense="$q.screen.lt.md" options-dark :bg-color="$q.dark.isActive ? '' : 'blue-grey-2'" rounded outlined v-model="model" behavior="menu" label-color="black" :options="options" label="Standard" />
                </div>
                <div class="col-12 q-pl-xs ">
                  <q-select :dense="$q.screen.lt.md" options-dark="" :bg-color="$q.dark.isActive ? '' : 'blue-grey-2'"
                    rounded outlined v-model="model" behavior="menu" label-color="black" :options="options"
                    label="Standard" />
                </div>
                <div class="col-12 q-pl-xs">
                  <q-input :dense="$q.screen.lt.md" :bg-color="$q.dark.isActive ? '' : 'blue-grey-2'" rounded outlined
                    placeholder="Value" />
                </div>
              </div>
            </div>
            <div class="q-mt-xl">
              <q-btn rounded color="black" no-caps label="Apply" />
            </div>
          </q-card>
        </q-menu>
      </q-btn>
      <q-btn rounded no-caps :class="$q.dark.isActive ? 'bg-white text-black' : 'bg-black text-white'" label="Export"
        class="fs-20 q-ml-md" v-bind:class="$q.screen.gt.md ? 'q-px-xl' : ''" />
    </template>
    <!-- <template v-slot:body-cell-actions="row">
    </template> -->
  </q-table>
</template>

<script setup>
import { ref, computed } from 'vue';

const initialPagination = {
  // page: 10,
  rowsPerPage: 12
}



const props = defineProps({
  filter: String,
  rows: Array,
  columns: Array
})

// const filterrow = computed(() => {
//   const search = props.filter ? props.filter.toLowerCase() : ""; 

//   if (!search) {
//     return props.rows; // Agar filter empty ho, toh saara data show karo
//   }

//   return props.rows.filter(row =>
//     (row.id).toLowerCase().includes(search) ||
//     (row.name).toLowerCase().includes(search) || 
//     (row.email).toLowerCase().includes(search)
//   );
// });
const filterrow = computed(() => {
  return props.rows.filter(row =>
    row.id.toLowerCase().includes(props.filter.toLowerCase()) ||
    row.name.toLowerCase().includes(props.filter.toLowerCase())
  )
})

const model = ref('Google')

const options = [
  'Google', 'Facebook', 'Twitter', 'Apple', 'Oracle'
]

</script>

<style scoped>
:deep(.q-placeholder) {
  color: black;
}

/* :deep(.q-field__native) {
  color: black;
} */

/* :deep(.q-table tbody tr:nth-child(odd)) {
  background-color: #0E0F13;
  color: white;
} */
:deep(.q-table tbody tr:nth-child(even)) {
  background-color: #17181C;
  color: white;
}

:deep(.q-table thead th) {
  background-color: #3E4049;
  color: white;
}
/* :deep(.q-table__bottom){
  background: #0E0F13;
  color: white;
} */
/* :deep(.q-table__top){
  background: #0E0F13;
  color: white;
} */

:deep(.q-table) {
  border: none;
}

:deep(.q-table th),
:deep(.q-table td) {
  border: none !important;
  font-size: clamp(0.5rem, 0.4rem + 0.5vw, 1rem);
}
</style>