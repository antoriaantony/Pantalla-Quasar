<template>
  <q-page class="flex flex-center">
    <q-card style="width: 400px; padding: 20px">
      <q-card-section>
        <div class="text-h6 text-primary">Crear Cuenta</div>
      </q-card-section>

      <q-card-section class="q-gutter-md">
        <q-input filled v-model="form.nombre" label="Nombre completo" />
        <q-input filled v-model="form.email" label="Email" type="email" />
        <q-input filled v-model="form.password" label="Contraseña" type="password" />
        <q-btn label="Registrarse" color="primary" class="full-width" @click="handleRegister" />
      </q-card-section>
    </q-card>
  </q-page>
</template>

<script setup>
import { ref } from 'vue'

const form = ref({ nombre: '', email: '', password: '' })
const handleRegister = () => {
  console.log('Registrando a:', form.value.nombre)
  // Aquí iría tu lógica de Axios hacia el Backend
}
</script>