import {
  Column,
  CreateDateColumn,
  Entity,
  Generated,
  OneToMany,
  PrimaryColumn,
  PrimaryGeneratedColumn,
  type Relation,
  UpdateDateColumn,
} from 'typeorm';
import { ReviewEntity } from '../../review/entities/review.entity.js';

enum GENRE {
  ACTION = 'action',
  DRAMA = 'drama',
  HORROR = 'horror',
}

@Entity({ name: 'movies' })
export class MovieEntity {
  // @PrimaryGeneratedColumn()
  // id: number;

  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({
    type: 'varchar', // отличие от text - можно указать длину.
    length: 128,
  })
  title: string;

  @Column({
    type: 'text',
    nullable: true,
  })
  description: string;

  @Column({
    // в бд лучше использовать snake_case  т.к. при прямых запросах в бд, миграциях, @Check и т.д.
    // нужно будет экранировать camelCase
    name: 'release_year',
    type: 'int',
  })
  releaseYear: number;

  @Column({
    type: 'decimal',
    precision: 3, // сколько цифр в числе
    scale: 1, // сколько после точки
    default: 0.0,
  })
  rating: number;

  @OneToMany(() => ReviewEntity, (review) => review.movie)
  reviews: Relation<ReviewEntity[]>;

  @Column({ type: 'boolean', default: false, name: 'is_public' })
  isPublic: boolean;

  @Column({ type: 'enum', enum: GENRE, default: GENRE.ACTION })
  genre: GENRE;

  @CreateDateColumn({
    name: 'created_at',
  })
  createdAt: Date;

  @UpdateDateColumn({
    name: 'updated_at',
  })
  updatedAt: Date;
}
