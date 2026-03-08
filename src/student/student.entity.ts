import { Lesson } from 'src/lesson/lesson.entity';
import {
  Column,
  Entity,
  ManyToMany,
  ObjectIdColumn,
  PrimaryColumn,
} from 'typeorm';

@Entity()
export class Student {
  @ObjectIdColumn()
  _id: string;

  @PrimaryColumn()
  id: string;

  @Column()
  name: string;

  @ManyToMany(() => Lesson, (lesson) => lesson.students)
  lessons: Lesson[];
}
