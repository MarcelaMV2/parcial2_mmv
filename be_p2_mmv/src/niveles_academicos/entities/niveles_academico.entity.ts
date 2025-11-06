import { Programa } from 'src/programas/entities/programa.entity';
import {
  Column,
  CreateDateColumn,
  DeleteDateColumn,
  Entity,
  OneToMany,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';

export enum NivelAcademicoEnum {
  Diplomado = 'Diplomado',
  Especialidad = 'Especialidad',
  Maestria = 'Maestria',
  Doctorado = 'Doctorado',
}

@Entity('niveles_academicos')
export class NivelesAcademico {
  @PrimaryGeneratedColumn('identity')
  id: number;

  @Column('enum', {
    enum: NivelAcademicoEnum,
    nullable: false,
  })
  nombre: NivelAcademicoEnum;

  @Column('varchar', { nullable: true, length: 500 })
  descripcion: string;

  @CreateDateColumn({ name: 'fecha_creacion' })
  fechaCreacion: Date;

  @UpdateDateColumn({ name: 'fecha_modificacion' })
  fechaModificacion: Date;

  @DeleteDateColumn({ name: 'fecha_eliminacion' })
  fechaEliminacion: Date;

  @OneToMany(() => Programa, programa => programa.nivelesAcademicos)
  programas: Programa[];
}
