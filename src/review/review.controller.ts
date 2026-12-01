import { Body, Controller, Post } from '@nestjs/common';
import { ReviewService } from './review.service.js';
import { CreateReviewDto } from './dto/review.dto.js';

@Controller('review')
export class ReviewController {
  constructor(private readonly reviewService: ReviewService) {}

  @Post()
  create(@Body() dto: CreateReviewDto) {
    return this.reviewService.create(dto);
  }
}
