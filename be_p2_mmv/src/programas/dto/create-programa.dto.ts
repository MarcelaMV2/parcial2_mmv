import { ApiProperty } from '@nestjs/swagger';
import { Transform } from 'class-transformer';
import {
  IsDateString,
  IsDecimal,
  IsDefined,
  IsEnum,
  IsInt,
  IsNotEmpty,
  IsNumber,
  IsPositive,
  IsString,
  MaxLength,
  Min,
} from 'class-validator';
import { EstadoProgramaEnum } from '../entities/programa.entity'; // Asegúrate de importar el enum

export class CreateProgramaDto {
  @ApiProperty()
  @IsDefined({ message: 'El campo id del nivel academico debe estar definido' })
  @IsInt({ message: 'El campo id del nivel academico debe ser numérico' })
  idNivelAcademico: number;

  @ApiProperty()
  @IsNotEmpty({ message: 'El campo nombre es obligatorio' })
  @IsString({ message: 'El campo nombre debe ser de tipo cadena' })
  @MaxLength(100, { message: 'El campo nombre no debe ser mayor a 100 caracteres' })
  @Transform(({ value }): string | undefined => (typeof value === 'string' ? value.trim() : value))
  readonly nombre: string;

  @ApiProperty()
  @IsNotEmpty({ message: 'El campo descripcion es obligatorio' })
  @IsString({ message: 'El campo descripcion debe ser de tipo cadena' })
  @MaxLength(2000, { message: 'El campo descripcion no debe ser mayor a 2000 caracteres' })
  @Transform(({ value }): string | undefined => (typeof value === 'string' ? value.trim() : value))
  readonly descripcion: string;

  @ApiProperty()
  @IsNotEmpty({ message: 'El campo version es obligatorio' })
  @IsInt({ message: 'El campo version debe ser un número entero' })
  @Min(1, { message: 'El campo version debe ser mayor o igual a 1' })
  readonly version: number;

  @ApiProperty()
  @IsNotEmpty({ message: 'El campo duracion_meses es obligatorio' })
  @IsInt({ message: 'El campo duracion_meses debe ser un número entero' })
  readonly duracionMeses: number;

  @ApiProperty()
  @IsNotEmpty({ message: 'El campo costo es obligatorio' })
  @Transform(({ value }) => parseFloat(value)) // Convierte string a número
  @IsNumber(
    { maxDecimalPlaces: 2 },
    { message: 'El campo costo debe ser un número decimal válido' },
  )
  @IsPositive({ message: 'El campo costo debe ser un número positivo' })
  readonly costo: number;

  @ApiProperty()
  @IsNotEmpty({ message: 'El campo fecha_inicio es obligatorio' })
  @IsDateString({}, { message: 'El campo fecha_inicio debe ser de tipo fecha' })
  readonly fechaInicio: Date;

  @ApiProperty()
  @IsNotEmpty({ message: 'El campo estado es obligatorio' })
  @IsEnum(EstadoProgramaEnum, {
    message:
      'El campo estado debe ser uno de los siguientes valores: En Planificación, En Curso, Finalizado',
  })
  readonly estado: EstadoProgramaEnum;

  @ApiProperty()
  @IsNotEmpty({ message: 'El campo area conocimiento es obligatorio' })
  @IsString({ message: 'El campo area conocimiento debe ser de tipo cadena' })
  @MaxLength(200, { message: 'El campo area conocimiento no debe ser mayor a 2000 caracteres' })
  @Transform(({ value }): string | undefined => (typeof value === 'string' ? value.trim() : value))
  readonly areaConocimiento: string;
}
