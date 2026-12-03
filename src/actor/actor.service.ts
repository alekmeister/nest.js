import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ActorEntity } from './entities/actor.entitiy.js';
import type { CreateActorDto } from './dto/actor.dto.js';

@Injectable()
export class ActorService {
  constructor(
    @InjectRepository(ActorEntity)
    private readonly reviewRepository: Repository<ActorEntity>,
  ) {}

  async create(dto: CreateActorDto) {
    const actor = this.reviewRepository.create(dto);

    return await this.reviewRepository.save(actor);
  }
}
