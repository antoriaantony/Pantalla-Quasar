<template>
  <q-page class="flex flex-center">
    <q-card style="width: 350px; padding: 15px">
      <q-card-section class="text-center">
        <q-avatar size="80px" font-size="52px" color="primary" text-color="white" icon="fas fa-user-check" />
        <div class="text-h5 q-mt-md">Bienvenido</div>
      </q-card-section>

      <q-card-section>
        <q-input v-model="login.user" label="Usuario" class="q-mb-sm" />
        <q-input v-model="login.pass" label="Contraseña" type="password" />
      </q-card-section>

      <q-card-actions align="center">
        <q-btn label="Entrar" color="blue-9" @click="onLogin" />
      </q-card-actions>
    </q-card>
  </q-page>
</template>

<script setup>
import { ref } from 'vue'
const login = ref({ user: '', pass: '' })
const onLogin = () => console.log('Login intentado')
</script>