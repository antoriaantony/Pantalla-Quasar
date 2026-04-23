<template>
  <q-layout view="lHh Lpr lFf">
    <Titulo/>
    <q-page-container>
      <router-view />
    </q-page-container>
  </q-layout>
</template>

<script setup>
  import { ref } from 'vue'
  import Titulo from "../components/Titulo.vue"
</script>
