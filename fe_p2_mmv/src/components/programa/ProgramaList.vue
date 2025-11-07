<script setup lang="ts">
import type { Programa } from '@/models/programa'
import http from '@/plugins/axios'
import { Button, Dialog, InputGroup, InputGroupAddon, InputText } from 'primevue'
import { onMounted, ref, watch } from 'vue'

const ENDPOINT = 'programas'
const programas = ref<Programa[]>([])
const programaDelete = ref<Programa | null>(null)
const mostrarConfirmDialog = ref<boolean>(false)
const busqueda = ref<string>('')
const emit = defineEmits(['edit'])

async function obtenerLista() {
  try {
    const params = busqueda.value.trim() ? { areaConocimiento: busqueda.value.trim() } : {}
    const response = await http.get(ENDPOINT, { params })
    programas.value = response.data
    console.log('Programas obtenidos:', programas.value)
  } catch (error) {
    console.error('Error al obtener programas:', error)
    programas.value = []
  }
}

function emitirEdicion(programa: Programa) {
  emit('edit', programa)
}

function mostrarEliminarConfirm(programa: Programa) {
  programaDelete.value = programa
  mostrarConfirmDialog.value = true
}

async function eliminar() {
  await http.delete(`${ENDPOINT}/${programaDelete.value?.id}`)
  obtenerLista()
  mostrarConfirmDialog.value = false
}

let timeoutId: any = null
watch(busqueda, () => {
  if (timeoutId) clearTimeout(timeoutId)
  timeoutId = setTimeout(() => {
    obtenerLista()
  }, 300)
})

onMounted(() => {
  obtenerLista()
})

defineExpose({ obtenerLista })
</script>

<template>
  <div>

    <div class="col-7 pl-0 mt-3">
      <InputGroup>
        <InputGroupAddon><i class="pi pi-search"></i></InputGroupAddon>
        <InputText v-model="busqueda" type="text" placeholder="Buscar por área de conocimiento" />
      </InputGroup>
    </div>


    <table>
      <thead>
        <tr>
          <th>Nro.</th>
          <th>Nivel Academico</th>
          <th>Nombre</th>
          <th>Descripción</th>
          <th>Duración (meses)</th>
          <th>Costo</th>
          <th>Estado</th>
          <th>Area Conocimiento</th>
          <th>Acciones</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="(programa, index) in programas" :key="programa.id">
          <td>{{ index + 1 }}</td>
          <td>{{ programa.nivelesAcademicos.nombre }}</td>
          <td>{{ programa.nombre }}</td>
          <td>{{ programa.descripcion }}</td>
          <td>{{ programa.duracionMeses }}</td>
          <td>{{ programa.costo }}</td>
          <td>{{ programa.estado }}</td>
          <td>{{ programa.areaConocimiento }}</td>
          <td>
            <Button icon="pi pi-pencil" aria-label="Editar" text @click="emitirEdicion(programa)" />
            <Button
              icon="pi pi-trash"
              aria-label="Eliminar"
              text
              @click="mostrarEliminarConfirm(programa)"
            />
          </td>
        </tr>
        <tr v-if="programas.length === 0">
          <td colspan="9">No se encontraron resultados.</td>
        </tr>
      </tbody>
    </table>

    <Dialog
      v-model:visible="mostrarConfirmDialog"
      header="Confirmar Eliminación"
      :style="{ width: '25rem' }"
    >
      <p>¿Estás seguro de que deseas eliminar el programa {{ programaDelete?.nombre }}?</p>
      <div class="flex justify-end gap-2">
        <Button
          type="button"
          label="Cancelar"
          severity="secondary"
          @click="mostrarConfirmDialog = false"
        />
        <Button type="button" label="Eliminar" @click="eliminar" />
      </div>
    </Dialog>
  </div>
</template>

<style scoped></style>
