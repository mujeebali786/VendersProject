<template>
  <q-layout view="lHh Lpr lFf">
    <header :class="$q.dark.isActive ? '' : 'bg-white text-black'" class="q-py-xs">
      <div class="row " :class="$q.screen.lt.lg ? 'q-pa-md' : 'q-py-lg q-px-xl'">
        <div class="col-2 col-sm-1 self-center col-md-3">
          <q-btn class="q-pa-sm lt-md" flat @click="drawer = !drawer" icon="menu" />
          <div class="gt-sm">
            <ImgComp />
          </div>
        </div>
        <div class="col-8 col-sm-11 col-md-9 self-center" :class="$q.screen.lt.md ? 'q-ml-auto' : ''">
          <div class="row">
            <q-space class="lt-sm" />
            <div class="col-auto col-sm-7 col-lg-6 col-md-5 gt-xs self-center"
              :class="$q.screen.lt.md ? 'q-ml-auto q-px-sm' : ''">
              <q-input :dense="$q.screen.lt.lg" v-model="filter" input-class="text-white"
                :class="$q.dark.isActive ? 'bg-4A4C55 radius-30' : 'bg-4A4C55 text-white radius-30'" rounded outlined
                placeholder="Search Vendors or Invoice by ID">
                <template v-slot:prepend>
                  <q-icon color="white" name="search" />
                </template>
              </q-input>
            </div>
            <q-space class="gt-sm" />
            <NavComp />
          </div>
        </div>
        <div class="col-12 lt-sm q-pt-md">
          <q-input dense v-model="filter" input-class="text-white"
            :class="$q.dark.isActive ? 'bg-4A4C55 radius-30' : 'bg-4A4C55 text-white radius-30'" rounded outlined
            placeholder="Search Vendors or Invoice by ID">
            <template v-slot:prepend>
              <q-icon color="white" name="search" />
            </template>
          </q-input>
        </div>
      </div>
    </header>
    <div class="q-py-md" :class="$q.dark.isActive ? 'text-white' : 'bg-white text-black'">
      <div class="row " :class="$q.screen.lt.lg ? 'q-px-md' : 'q-px-xl'">
        <div class="col-md-3 col-12 text-black q-pr-lg gt-sm">
          <ExpansionComp />
          <div class="q-gutter-y-md q-pt-md">
            <EssentialLink />
          </div>
        </div>
          <router-view :filter="filter" />
      </div>
    </div>
    <q-drawer class="" v-model="drawer" show-if-above :width="300" :breakpoint="1023" bordered v-if="$q.screen.lt.md">
      <div class="row q-pa-md" :class="$q.dark.isActive ? 'text-white' : 'bg-white text-black'">
        <div class="col-12 q-mb-md">
          <ImgComp />
        </div>
        <div class="col-12 text-black">
          <ExpansionComp />
        </div>
        <div class="q-gutter-y-md col-12">
          <EssentialLink />
        </div>
      </div>
    </q-drawer>
  </q-layout>
</template>

<script setup>
import { ref } from 'vue';
import NavComp from 'src/components/NavComp.vue';
import ImgComp from 'src/components/ImgComp.vue';
import ExpansionComp from 'src/components/ExpansionComp.vue';
import EssentialLink from 'src/components/EssentialLink.vue';

const drawer = ref(false);
const filter = ref('');
</script>
