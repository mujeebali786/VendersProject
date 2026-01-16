<template>
    <div v-for="(item, index) in items" :key="index">
        <q-select v-model="item.model" :options="item.options" behavior="menu" borderless rounded color="primary"
            dropdown-icon="keyboard_arrow_down" dark :class="item.bgcolor"
            class="fruta radius-30 self-center q-mb-md q-pr-md" @update:model-value="(value) => filterfn(value, index)">

            <template v-slot:selected>
                <q-item dense>
                    <q-icon v-if="getSelectedOption(item.model, item.options).icon"
                        :name="getSelectedOption(item.model, item.options).icon" class="q-mr-sm self-center fs-24" />
                    <span class="self-center">{{ getSelectedOption(item.model, item.options).label }}</span>
                </q-item>
            </template>

            <template v-slot:option="scope">
                <q-item clickable v-ripple @click="filterfn(scope.opt.value, index)" v-close-popup>
                    <q-item-section avatar>
                        <q-icon v-if="scope.opt.icon" :name="scope.opt.icon" />
                    </q-item-section>
                    <q-item-section>
                        {{ scope.opt.label }}
                    </q-item-section>
                </q-item>
            </template>
        </q-select>
        <div v-if="item.label" :class="$q.dark.isActive ? 'text-white' : ''" class="q-py-sm">
            {{ item.label }}
        </div>
    </div>
</template>

<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';

const router = useRouter();

const items = ref([
    {
        model: 'dashboard',
        bgcolor: 'bg-primary',
        label: 'select organization',
        options: [
            { label: 'Dashboard', value: 'dashboard', icon: 'dashboard' },
            { label: 'Vendors', value: 'vendors', icon: 'store' }
        ]
    },
    {
        model: 'favorites',
        bgcolor: 'bg-info',
        options: [
            { label: 'Favorites', value: 'favorites', icon: 'favorite' },
            { label: 'Public', value: 'public', icon: 'public' }
        ]
    }
]);

const getSelectedOption = (value, itemOptions) => {
    // console.log(itemOptions);
    return itemOptions.find(option => option.value === value) || {};
};

function filterfn(value, index) {
    items.value[index].model = value;
    // console.log(items.value[index].model,'items');
    
    if (index === 0 && value === 'dashboard') {
        router.push('/dashboard');
    }
}
</script>