<template>
    <nav class="menu">
        <router-link :to="boton.ruta" class="boton"
        v-for="(boton ,index) in botones" :key="index"> 
        <q-btn :icon="boton.icono" class="icono_boton"/>
        </router-link>
    </nav>
</template>
<script setup>
    import { ref } from "vue"
import { RouterLink } from "vue-router"
    const botones=ref([
        {nombre:"inicio",icono:"fas fa-house",ruta:"/"},
        {nombre:"registro",icono:"fas fa-id-card",ruta:"/registro"},
        {nombre:"login",icono:"fas fa-user-check",ruta:"/login"},
        {nombre:"contacto",icono:"fas fa-phone",ruta:"/contacto"}
    ])
</script>

<style scoped>
    .menu{
        position: absolute;
        top: 0;
        z-index: 1;
        width: 64px;
        height: 100vh;
        background-color: rgb(6, 124, 202);
        display: flex;
        flex-wrap: wrap;
        align-content: center;
        justify-content: center
    }
    .boton{
        text-decoration: none;
        color: white;
        width: 50px;
        height: 50px;
        border-radius: 50%;
        margin-bottom: 30px;
    }
    .icono_boton{
        width: 50px;
        height: 50px;
        border-radius:50%;
        border: 2px solid white;
    }
</style>