<script setup lang="ts">
import type { Programa } from '@/models/programa'
import type { NivelesAcademico } from '@/models/nivelesAcademico'
import http from '@/plugins/axios'
import { Button, Dialog, InputText, Select, Textarea, InputNumber } from 'primevue'
import { computed, ref, watch } from 'vue'

const ENDPOINT = 'programas'
const props = defineProps({
  mostrar: Boolean,
  programa: {
    type: Object as () => Programa,
    default: () => ({}) as Programa,
  },
  modoEdicion: Boolean,
})
const emit = defineEmits(['guardar', 'close'])

const nivelesAcademicos = ref<NivelesAcademico[]>([])

const dialogVisible = computed({
  get: () => props.mostrar,
  set: (value) => {
    if (!value) emit('close')
  },
})

const programa = ref<Programa>({} as Programa)

async function obtenerNivelesAcademicos() {
  nivelesAcademicos.value = await http.get('niveles-academicos').then((response) => response.data)
}

async function handleSave() {
  try {
    // Validación
    if (!programa.value.idNivelAcademico) {
      alert('Debe seleccionar un nivel académico')
      return
    }

    const body = {
      idNivelAcademico: programa.value.idNivelAcademico,
      nombre: programa.value.nombre,
      descripcion: programa.value.descripcion,
      version: programa.value.version,
      duracionMeses: programa.value.duracionMeses,
      costo: programa.value.costo?.toString().replace(',', '.') || '0',
      fechaInicio: programa.value.fechaInicio,
      estado: programa.value.estado,
      areaConocimiento: programa.value.areaConocimiento,
    }

    console.log('Enviando:', body) // Debug

    if (props.modoEdicion) {
      await http.patch(`${ENDPOINT}/${programa.value.id}`, body)
    } else {
      await http.post(ENDPOINT, body)
    }

    emit('guardar')
    dialogVisible.value = false
  } catch (error: any) {
    console.error('Error:', error)
    alert(error?.response?.data?.message || 'Error al guardar')
  }
}

watch(
  () => props.mostrar,
  async (nuevoValor) => {
    if (nuevoValor) {
      await obtenerNivelesAcademicos()

      if (props.programa?.id) {
        // Modo edición - copiar todo y extraer el ID del nivel académico
        programa.value = {
          ...props.programa,
          idNivelAcademico: props.programa.nivelesAcademicos?.id || null
        }
      } else {
        // Modo creación - inicializar con valores por defecto
        programa.value = {
          id: undefined,
          idNivelAcademico: null,
          nombre: '',
          descripcion: '',
          version: 1,
          duracionMeses: 1,
          costo: 0,
          fechaInicio: '',
          estado: undefined,
          nivelesAcademicos: undefined
        } as any
      }
    }
  },
)
</script>

<template>
  <div class="card flex justify-center">
    <Dialog
      v-model:visible="dialogVisible"
      :header="props.modoEdicion ? 'Editar Programa' : 'Crear Programa'"
      style="width: 30rem"
    >
      <div class="flex items-center gap-4 mb-4">
        <label for="nivelAcademico" class="font-semibold w-3">Nivel Académico</label>
        <Select
          id="nivelAcademico"
          v-model="programa.idNivelAcademico"
          :options="nivelesAcademicos"
          optionLabel="nombre"
          optionValue="id"
          placeholder="Seleccione un nivel"
          class="flex-auto"
          autofocus
        />
      </div>
      <div class="flex items-center gap-4 mb-4">
        <label for="nombre" class="font-semibold w-3">Nombre</label>
        <InputText
          id="nombre"
          v-model="programa.nombre"
          class="flex-auto"
          autocomplete="off"
          maxlength="100"
        />
      </div>
      <div class="flex items-center gap-4 mb-4">
        <label for="descripcion" class="font-semibold w-3">Descripción</label>
        <Textarea
          id="descripcion"
          v-model="programa.descripcion"
          class="flex-auto"
          autocomplete="off"
          rows="4"
          maxlength="2000"
        />
      </div>
      <div class="flex items-center gap-4 mb-4">
        <label for="version" class="font-semibold w-3">Versión</label>
        <InputNumber
          id="version"
          v-model="programa.version"
          class="flex-auto"
          autocomplete="off"
          :min="1"
        />
      </div>
      <div class="flex items-center gap-4 mb-4">
        <label for="duracionMeses" class="font-semibold w-3">Duración (meses)</label>
        <InputNumber
          id="duracionMeses"
          v-model="programa.duracionMeses"
          class="flex-auto"
          autocomplete="off"
          :min="1"
        />
      </div>
      <div class="flex items-center gap-4 mb-4">
        <label for="costo" class="font-semibold w-3">Costo</label>
        <InputNumber
          id="costo"
          v-model="programa.costo"
          class="flex-auto"
          :min="0"
          :minFractionDigits="2"
          :maxFractionDigits="2"
          mode="decimal"
          locale="en-US"
          :useGrouping="false"
        />
      </div>
      <div class="flex items-center gap-4 mb-4">
        <label for="fechaInicio" class="font-semibold w-3">Fecha de Inicio</label>
        <InputText
          id="fechaInicio"
          v-model="programa.fechaInicio"
          class="flex-auto"
          autocomplete="off"
          type="date"
        />
      </div>
      <div class="flex items-center gap-4 mb-4">
        <label for="estado" class="font-semibold w-3">Estado</label>
        <Select
          id="estado"
          v-model="programa.estado"
          :options="['En Planificación', 'En Curso', 'Finalizado']"
          class="flex-auto"
        />
      </div>
      <div class="flex items-center gap-4 mb-4">
        <label for="estado" class="font-semibold w-3">Area Conocimiento</label>
        <Select
          id="areaConocimiento"
          v-model="programa.areaConocimiento"
          :options="['Derecho', 'Ingeniería', 'Economía','Salud']"
          class="flex-auto"
        />
      </div>

      <div class="flex justify-end gap-2">
        <Button
          type="button"
          label="Cancelar"
          icon="pi pi-times"
          severity="secondary"
          @click="dialogVisible = false"
        ></Button>
        <Button type="button" label="Guardar" icon="pi pi-save" @click="handleSave"></Button>
      </div>
    </Dialog>
  </div>
</template>

<style scoped></style>
