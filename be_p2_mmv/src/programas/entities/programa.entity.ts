import { NivelesAcademico } from 'src/niveles_academicos/entities/niveles_academico.entity';
import {
  Column,
  CreateDateColumn,
  DeleteDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';

export enum EstadoProgramaEnum {
  EnPlanificacion = 'En Planificación',
  EnCurso = 'En Curso',
  Finalizado = 'Finalizado',
}

@Entity('programas')
export class Programa {
  @PrimaryGeneratedColumn('identity')
  id: number;
  @Column('integer', { name: 'id_nivel_academico' })
  idNivelAcademico: number;

  @Column('varchar', { length: 100, nullable: false })
  nombre: string;

  @Column('varchar', { length: 2000, nullable: false })
  descripcion: string;

  @Column('integer', { nullable: false })
  version: number;

  @Column('integer', { name: 'duracion_meses', nullable: false })
  duracionMeses: number;

  @Column('decimal', { precision: 10, scale: 2, nullable: false })
  costo: number;

  @Column('date', { name: 'fecha_inicio' })
  fechaInicio: Date;

  @Column({
    type: 'enum',
    enum: EstadoProgramaEnum,
    nullable: false,
  })
  estado: EstadoProgramaEnum;

  @Column('varchar', { name: 'area_conocimiento', length: 200, nullable: false })
  areaConocimiento: string;

  @CreateDateColumn({ name: 'fecha_creacion' })
  fechaCreacion: Date;

  @UpdateDateColumn({ name: 'fecha_modificacion' })
  fechaModificacion: Date;

  @DeleteDateColumn({ name: 'fecha_eliminacion' })
  fechaEliminacion: Date;

  @ManyToOne(() => NivelesAcademico, nivelesAcademicos => nivelesAcademicos.programas)
  @JoinColumn({ name: 'id_nivel_academico', referencedColumnName: 'id' })
  nivelesAcademicos: NivelesAcademico;
}
