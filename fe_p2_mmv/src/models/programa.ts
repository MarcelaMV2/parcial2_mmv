import type { NivelesAcademico } from './nivelesAcademico'

export interface Programa {
  id: number
  idNivelAcademico: number
  nombre: string
  descripcion: string
  version: number
  duracionMeses: number
  costo: number
  fechaInicio: Date
  estado: string
  areaConocimiento: string
  nivelesAcademicos: NivelesAcademico
}
