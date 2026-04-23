<template>
  <q-page class="row justify-center">
    {{ nombre }}  
    <input type="text" placeholder="Ingrese el nombre" 
    class="entrada" v-model="nombre">
    <button @click="enviar">Enviar</button>
  </q-page>
</template>

<script setup>
  import { ref } from "vue";
  const nombre= ref("")
  const enviar=()=>{
    alert(nombre.value)
  }
</script>
<style scoped>
  .entrada{
    width: 200px;
    height: 40px;
    margin-top: 80px;
  }
</style>