import { Module } from '@nestjs/common';
import { MovieService } from './movie.service.js';
import { MovieController } from './movie.controller.js';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MovieEntity } from './entitites/movie.entity.js';
import { ActorEntity } from '../actor/entities/actor.entitiy.js';
import { PosterEntity } from './entitites/poster.entity.js';

@Module({
  imports: [TypeOrmModule.forFeature([MovieEntity, ActorEntity, PosterEntity])],
  controllers: [MovieController],
  providers: [MovieService],
  exports: [MovieService],
})
export class MovieModule {}
