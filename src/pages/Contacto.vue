<template>
  <q-page class="q-pa-md">
    <div class="text-h4 q-mb-md">Contáctanos</div>
    
    <div class="row q-col-gutter-md">
      <div class="col-12 col-md-6">
        <q-list bordered separator>
          <q-item clickable v-ripple>
            <q-item-section avatar><q-icon name="fas fa-phone" /></q-item-section>
            <q-item-section>+123 456 789</q-item-section>
          </q-item>
          <q-item clickable v-ripple>
            <q-item-section avatar><q-icon name="fas fa-envelope" /></q-item-section>
            <q-item-section>soporte@tuapp.com</q-item-section>
          </q-item>
        </q-list>
      </div>

      <div class="col-12 col-md-6">
        <q-input filled v-model="mensaje" type="textarea" label="Déjanos un mensaje" />
        <q-btn label="Enviar" color="black" class="q-mt-sm" />
      </div>
    </div>
  </q-page>
</template>

<script setup>
import { ref } from 'vue'
const mensaje = ref('')
</script>