import { Args, Mutation, Query, Resolver } from '@nestjs/graphql';
import { StudentType } from './student.type';
import { CreateStudentInput } from './create-student.input';

import { StudentService } from './student.service';

@Resolver(() => StudentType)
export class StudentResolver {
  constructor(private studentService: StudentService) {}

  @Query(() => [StudentType])
  async students(): Promise<StudentType[]> {
    return this.studentService.getAll();
  }

  @Query(() => StudentType, { nullable: true })
  async student(@Args('id') id: string): Promise<StudentType | null> {
    return this.studentService.getById(id);
  }

  @Mutation(() => StudentType)
  async createStudent(
    @Args('createStudent') createStudent: CreateStudentInput,
  ): Promise<StudentType> {
    return this.studentService.create(createStudent);
  }
}
