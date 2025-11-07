import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Programa } from './entities/programa.entity';
import { Like, Repository } from 'typeorm';
import { CreateProgramaDto } from './dto/create-programa.dto';
import { UpdateProgramaDto } from './dto/update-programa.dto';

@Injectable()
export class ProgramasService {
  constructor(@InjectRepository(Programa) private programasRepository: Repository<Programa>) {}

  async create(createProgramaDto: CreateProgramaDto): Promise<Programa> {
    let programa = await this.programasRepository.findOneBy({
      nombre: createProgramaDto.nombre.trim(),
      version: createProgramaDto.version,
    });
    if (programa) throw new ConflictException('El programa ya existe');

    programa = new Programa();
    Object.assign(programa, createProgramaDto);
    return this.programasRepository.save(programa);
  }

  async findAll(areaConocimiento?: string): Promise<Programa[]> {
    const condicion: any = {};

    if (areaConocimiento) {
      condicion.areaConocimiento = Like(`%${areaConocimiento}%`);
    }
    return this.programasRepository.find({
      relations: { nivelesAcademicos: true },
      select: {
        id: true,
        nombre: true,
        descripcion: true,
        version: true,
        duracionMeses: true,
        costo: true,
        fechaInicio: true,
        estado: true,
        areaConocimiento: true,
        nivelesAcademicos: { id: true, nombre: true },
      },
      order: { nombre: 'ASC' },
      where: condicion,
    });
  }

  async findOne(id: number): Promise<Programa> {
    const programa = await this.programasRepository.findOne({
      where: { id },
      relations: { nivelesAcademicos: true },
    });
    if (!programa) throw new NotFoundException('El programa no existe');
    return programa;
  }

  async update(id: number, updateProgramaDto: UpdateProgramaDto): Promise<Programa> {
    const programa = await this.programasRepository.findOneBy({ id });
    if (!programa) throw new NotFoundException('El programa no existe');
    Object.assign(programa, updateProgramaDto);
    return this.programasRepository.save(programa);
  }

  async remove(id: number): Promise<Programa> {
    const programa = await this.findOne(id);
    return this.programasRepository.softRemove(programa);
  }
}
