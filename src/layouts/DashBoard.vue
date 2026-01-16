<template>
    <q-layout view="hHh lpR fFf" class="bg-grey-1">
        <q-header elevated class="bg-white text-grey-8" height-hint="64">
            <q-toolbar class="GNL__toolbar">
                <q-btn flat dense round @click="toggleLeftDrawer" aria-label="Menu" icon="menu" class="q-mr-sm lt-md" />

                <q-toolbar-title v-if="$q.screen.gt.xs" shrink class="row items-center no-wrap">
                    <img src="https://cdn.quasar.dev/img/layout-gallery/logo-google.svg">
                    <span class="q-ml-sm">News</span>
                </q-toolbar-title>

                <q-space />

               <q-input outlined="" bg-color="dark" class="GNL__toolbar-input" />

                <q-space />

                <div class="q-gutter-sm row items-center no-wrap">
                    <q-btn to="/" v-if="$q.screen.gt.sm" round dense flat color="text-grey-7" icon="apps">
                        <q-tooltip>Google Apps</q-tooltip>
                    </q-btn>
                    <q-btn round dense flat color="grey-8" icon="notifications">
                        <q-badge color="red" text-color="white" floating>
                            2
                        </q-badge>
                        <q-tooltip>Notifications</q-tooltip>
                    </q-btn>
                    <q-btn round flat>
                        <q-avatar size="26px">
                            <img src="https://cdn.quasar.dev/img/boy-avatar.png">
                        </q-avatar>
                        <q-tooltip>Account</q-tooltip>
                    </q-btn>
                </div>
            </q-toolbar>
            <div class="row">
              <ParentComp/>
            </div>
        </q-header>

        <q-drawer v-model="leftDrawerOpen" show-if-above class="bg-white" :width="280">
            <q-scroll-area class="fit">
                <q-list padding class="text-grey-8">
                    <div>
                        drawer
                    </div>
                    <div>{{ now }}</div>
                </q-list>
            </q-scroll-area>
        </q-drawer>

        <q-page-container>
            <router-view />
        </q-page-container>
    </q-layout>
</template>

<script setup>
import ParentComp from 'src/components/ParentComp.vue';
import { ref,computed, onMounted, onUnmounted  } from 'vue';

const leftDrawerOpen = ref(false)
function toggleLeftDrawer(){
    leftDrawerOpen.value = !leftDrawerOpen.value
}

const now = computed(() => Date())
</script>

<style scoped>
.GNL__toolbar {
    height: 64px;
}

.GNL__toolbar-input {
    width: 55%;
}

.GNL__drawer-item {
    line-height: 24px;
    border-radius: 0 24px 24px 0;
    margin-right: 12px;
}

.GNL__drawer-item .q-item__section--avatar .q-icon {
    color: #5f6368;
}

.GNL__drawer-item .q-item__label {
    color: #3c4043;
    letter-spacing: 0.01785714em;
    font-size: 0.875rem;
    font-weight: 500;
    line-height: 1.25rem;
}

.GNL__drawer-footer-link {
    color: inherit;
    text-decoration: none;
    font-weight: 500;
    font-size: 0.75rem;
}

.GNL__drawer-footer-link:hover {
    color: #000;
}
</style>