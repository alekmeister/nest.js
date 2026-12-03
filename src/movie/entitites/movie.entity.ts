import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  JoinTable,
  ManyToMany,
  OneToMany,
  OneToOne,
  PrimaryGeneratedColumn,
  type Relation,
  UpdateDateColumn,
} from 'typeorm';
import { ReviewEntity } from '../../review/entities/review.entity.js';
import { ActorEntity } from '../../actor/entities/actor.entitiy.js';
import { PosterEntity } from './poster.entity.js';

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

  @Column({
    type: 'uuid',
    name: 'poster_id',
    nullable: true,
  })
  posterId: string;

  @OneToOne(() => PosterEntity, (poster) => poster.movie, {
    onDelete: 'CASCADE',
    nullable: true,
  })
  @JoinColumn({ name: 'poster_id' })
  poster: Relation<PosterEntity> | null;

  @OneToMany(() => ReviewEntity, (review) => review.movie)
  reviews: Relation<ReviewEntity[]>;

  @ManyToMany(() => ActorEntity, (actor) => actor.movies)
  // эта сторона владеет связью и именно она создаёт и заполняет movie_actors
  @JoinTable({
    name: 'movie_actors',
    joinColumn: { name: 'movie_id', referencedColumnName: 'id' },
    inverseJoinColumn: { name: 'actor_id', referencedColumnName: 'id' },
  })
  actors: ActorEntity[];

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
