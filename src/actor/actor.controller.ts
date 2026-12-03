import { Body, Controller, Post } from '@nestjs/common';
import { ActorService } from './actor.service.js';
import { CreateActorDto } from './dto/actor.dto.js';

@Controller('actor')
export class ActorController {
  constructor(private readonly actorService: ActorService) {}

  @Post()
  create(@Body() dto: CreateActorDto) {
    return this.actorService.create(dto);
  }
}
