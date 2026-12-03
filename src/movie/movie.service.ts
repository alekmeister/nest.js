import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { MovieEntity } from './entitites/movie.entity.js';
import { In, Repository } from 'typeorm';
import { MovieDto } from './dto/movie.dto.js';
import { ActorEntity } from '../actor/entities/actor.entitiy.js';
import { PosterEntity } from './entitites/poster.entity.js';

@Injectable()
export class MovieService {
  constructor(
    @InjectRepository(MovieEntity)
    private readonly movieRepository: Repository<MovieEntity>,
    @InjectRepository(ActorEntity)
    private readonly actorRepository: Repository<ActorEntity>,
    @InjectRepository(PosterEntity)
    private readonly posterRepository: Repository<PosterEntity>,
  ) {}

  async findById(id: string): Promise<MovieEntity> {
    const movie = await this.movieRepository.findOne({
      where: { id },
      relations: { actors: true, poster: true },
    });

    if (!movie) throw new NotFoundException('Фильм не найден');

    return movie;
  }

  async findAll(): Promise<MovieEntity[]> {
    return await this.movieRepository.find({
      where: { isPublic: false },
      order: { createdAt: 'asc' },
      relations: { actors: true, poster: true },
    });
  }

  async create(dto: MovieDto): Promise<MovieEntity> {
    const { releaseYear, title, actorsIds, imageUrl } = dto;

    const actors = await this.actorRepository.find({
      where: {
        id: In(actorsIds),
      },
    });

    if (!actors || !actors.length)
      throw new NotFoundException('1 или несколько актеров не найдены');

    let poster: PosterEntity | null = null;

    if (imageUrl) {
      poster = this.posterRepository.create({ url: imageUrl });
      await this.posterRepository.save(poster);
    }

    const movie = this.movieRepository.create({
      title,
      releaseYear,
      actors,
      poster,
    });

    return await this.movieRepository.save(movie);
  }

  async update(id: string, dto: MovieDto): Promise<boolean> {
    const movie = await this.findById(id);

    Object.assign(movie, dto);

    await this.movieRepository.save(movie);

    return true;
  }

  async delete(id: string): Promise<string> {
    const movie = await this.findById(id);

    await this.movieRepository.remove(movie);

    return movie.id;
  }
}
