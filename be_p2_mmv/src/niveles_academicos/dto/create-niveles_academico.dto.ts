import { ApiProperty } from '@nestjs/swagger';
import { Transform } from 'class-transformer';
import { IsEnum, IsNotEmpty, IsOptional, IsString, MaxLength } from 'class-validator';
import { NivelAcademicoEnum } from '../entities/niveles_academico.entity'; // Asegúrate de importar el enum

export class CreateNivelesAcademicoDto {
  @ApiProperty()
  @IsNotEmpty({ message: 'El campo nombre es obligatorio' })
  @IsEnum(NivelAcademicoEnum, {
    message:
      'El campo nombre debe ser uno de los valores: Diplomado, Especialidad, Maestría, Doctorado',
  })
  @Transform(({ value }): string | undefined => (typeof value === 'string' ? value.trim() : value))
  readonly nombre: NivelAcademicoEnum;

  @ApiProperty()
  @IsOptional() // descripcion es opcional
  @IsString({ message: 'El campo descripcion debe ser de tipo cadena' })
  @MaxLength(500, { message: 'El campo descripcion no debe ser mayor a 500 caracteres' })
  @Transform(({ value }): string | undefined => (typeof value === 'string' ? value.trim() : value))
  readonly descripcion?: string;
}
