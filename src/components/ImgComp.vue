<template>
    <div class="">
        <q-img src="/src/assets/Vector.png" :width="$q.screen.lt.lg ? '40px' : '65px'" />
        <q-img class="q-ml-md" :src="innerimg" :width="$q.screen.lt.lg ? '72px' : '133px'" />
    </div>
    <q-img class="q-mt-md" :src="logoimg" :width="$q.screen.lt.lg ? '120px' : '214px'" />
</template>

<script setup>
import innerLight from '/src/assets/Group 1 (1).png';
import innerDark from '/src/assets/img0021.png';
import logoLight from '/src/assets//Group 2.png';
import logoDark from '/src/assets/img0022.png';
import { computed } from 'vue';
import { Dark } from 'quasar';

const innerimg = computed(() =>
    Dark.isActive ? innerLight : innerDark,
)

const logoimg = computed(() =>
    Dark.isActive ? logoLight : logoDark,
)
</script>