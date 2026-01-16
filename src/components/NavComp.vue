<template>
    <div class="col-auto col-md-2 txt-end self-center" :class="$q.screen.lt.md ? 'q-px-xs' : ''">
        <q-btn @click="darkMode()" rounded class="text-white bg-secondary" :class="$q.dark.isActive ? '' : ''">
            <q-avatar class="q-mr-md" :class="$q.dark.isActive ? '' : 'bg-primary'"
                :size="$q.screen.lt.lg ? '32px' : '54px'" text-color="white" icon="light_mode" />
            <q-avatar :class="$q.dark.isActive ? 'bg-primary' : ''" :size="$q.screen.lt.lg ? '32px' : '54px'"
                text-color="white" icon="dark_mode" />
        </q-btn>
    </div>
    <div class="col-auto justify-end col-md-auto flex self-center" :class="$q.screen.md ? 'q-ml-md':''">
        <div class="self-center bg-secondary bg-radius" :class="$q.screen.lt.lg ? 'q-pa-xs' : 'q-pa-md q-mx-md'">
            <q-icon name="settings" class="flex text-white self-center q-mx-auto fs-32" />
        </div>
        <q-img :width="$q.screen.lt.md ? '35px' : '54px'" :height="$q.screen.lt.md ? '35px' : '54px'"
            src="/src/assets/8 1.png" />
        <div class="poppins gt-sm q-pl-sm gt-xs self-center">
            <div class="text-weight-medium fs-20">
                John Wick
            </div>
            <div class="fs-16">
                K&M Business Soultion
            </div>
        </div>
    </div>
</template>

<script setup>
import { useQuasar } from 'quasar'

const $q = useQuasar()
$q.dark.set(true)

function darkMode() {
    $q.dark.isActive = !$q.dark.isActive;
}
</script>