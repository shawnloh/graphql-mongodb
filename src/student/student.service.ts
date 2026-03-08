import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Student } from './student.entity';
import { MongoRepository } from 'typeorm';
import { CreateStudentInput } from './create-student.input';
import { v7 as uuid } from 'uuid';

@Injectable()
export class StudentService {
  constructor(
    @InjectRepository(Student)
    private studentRepository: MongoRepository<Student>,
  ) {}

  getAll(): Promise<Student[]> {
    return this.studentRepository.find();
  }

  getById(id: string): Promise<Student | null> {
    return this.studentRepository.findOneBy({ id });
  }
  create(createStudentInput: CreateStudentInput): Promise<Student> {
    const student = this.studentRepository.create({
      id: uuid(),
      name: createStudentInput.name,
    });
    return this.studentRepository.save(student);
  }

  getManyStudentsByIds(ids: string[]): Promise<Student[]> {
    return this.studentRepository.find({
      where: {
        id: { $in: ids },
      },
    });
  }
}
