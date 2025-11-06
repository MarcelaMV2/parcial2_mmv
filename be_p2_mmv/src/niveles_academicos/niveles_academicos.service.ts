import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { NivelesAcademico } from './entities/niveles_academico.entity';
import { Repository } from 'typeorm';
import { CreateNivelesAcademicoDto } from './dto/create-niveles_academico.dto';
import { UpdateNivelesAcademicoDto } from './dto/update-niveles_academico.dto';

@Injectable()
export class NivelesAcademicosService {
  constructor(
    @InjectRepository(NivelesAcademico)
    private nivelesAcademicoRepository: Repository<NivelesAcademico>,
  ) {}

  async create(createNivelesAcademicoDto: CreateNivelesAcademicoDto): Promise<NivelesAcademico> {
    let nivelAcademico = await this.nivelesAcademicoRepository.findOneBy({
      nombre: createNivelesAcademicoDto.nombre,
    });
    if (nivelAcademico) throw new ConflictException('El nivel académico ya existe');

    nivelAcademico = new NivelesAcademico();
    Object.assign(nivelAcademico, createNivelesAcademicoDto);
    return this.nivelesAcademicoRepository.save(nivelAcademico);
  }

  async findAll(): Promise<NivelesAcademico[]> {
    return this.nivelesAcademicoRepository.find();
  }

  async findOne(id: number): Promise<NivelesAcademico> {
    const nivelAcademico = await this.nivelesAcademicoRepository.findOneBy({ id });
    if (!nivelAcademico) throw new NotFoundException('El nivel académico no existe');
    return nivelAcademico;
  }

  async update(
    id: number,
    updateNivelesAcademicoDto: UpdateNivelesAcademicoDto,
  ): Promise<NivelesAcademico> {
    const nivelAcademico = await this.findOne(id);
    Object.assign(nivelAcademico, updateNivelesAcademicoDto);
    return this.nivelesAcademicoRepository.save(nivelAcademico);
  }

  async remove(id: number): Promise<NivelesAcademico> {
    const nivelAcademico = await this.findOne(id);
    return this.nivelesAcademicoRepository.softRemove(nivelAcademico);
  }
}
