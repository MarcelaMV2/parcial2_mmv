<script setup lang="ts">
import NivelesAcademicoList from '@/components/nivelAcademico/NivelesAcademicoList.vue'
import NivelesAcademicoSave from '@/components/nivelAcademico/NivelesAcademicoSave.vue'
import Button from 'primevue/button'
import { ref } from 'vue'

const mostrarDialog = ref(false)
const nivelesAcademicoListRef = ref<typeof NivelesAcademicoList | null>(null)
const nivelesAcademicoEdit = ref<any>(null)

function handleCreate() {
  nivelesAcademicoEdit.value = null
  mostrarDialog.value = true
}

function handleEdit(artista: any) {
  nivelesAcademicoEdit.value = artista
  mostrarDialog.value = true
}

function handleCloseDialog() {
  mostrarDialog.value = false
}

function handleGuardar() {
  nivelesAcademicoListRef.value?.obtenerLista()
}
</script>

<template>
  <div>
    <h2>Niveles Academicos</h2>
    <Button label="Crear Nuevo" icon="pi pi-plus" @click="handleCreate" />
    <NivelesAcademicoList ref="nivelesAcademicoListRef" @edit="handleEdit" />
    <NivelesAcademicoSave
      :mostrar="mostrarDialog"
      :nivelAcademico="nivelesAcademicoEdit"
      :modoEdicion="!!nivelesAcademicoEdit"
      @guardar="handleGuardar"
      @close="handleCloseDialog"
    />
  </div>
</template>

<style scoped></style>
