import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Lesson } from './lesson.entity';
import { v7 as uuid } from 'uuid';
import { CreateLessonInput } from './lesson.input';

@Injectable()
export class LessonService {
  constructor(
    @InjectRepository(Lesson) private lessonRepository: Repository<Lesson>,
  ) {}

  async getAllLessons(): Promise<Lesson[]> {
    return this.lessonRepository.find();
  }

  async getLesson(id: string): Promise<Lesson | null> {
    return this.lessonRepository.findOneBy({ id });
  }

  async createLesson(createLessonInput: CreateLessonInput): Promise<Lesson> {
    const lesson = this.lessonRepository.create({
      id: uuid(),
      name: createLessonInput.name,
      startDate: createLessonInput.startDate,
      endDate: createLessonInput.endDate,
      students: createLessonInput.students,
    });
    return this.lessonRepository.save(lesson);
  }

  async assignStudentToLesson(
    lessonId: string,
    studentIds: string[],
  ): Promise<Lesson> {
    const lesson = await this.lessonRepository.findOne({
      where: { id: lessonId },
      relations: ['students'],
    });
    if (!lesson) {
      throw new Error('Lesson not found');
    }
    lesson.students = [...(lesson.students ?? []), ...studentIds];
    return this.lessonRepository.save(lesson);
  }
}
