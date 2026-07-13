import { HttpError } from '../../../common/http-error';
import type { CreateTeacherInput } from '../dto/create-teacher.dto';
import type { UpdateTeacherInput } from '../dto/update-teacher.dto';
import type { Teacher } from '../entities/teacher.entity';
import { TeacherRepository } from './teacher.repository';

export class TeacherService {
  public constructor(private readonly repository: TeacherRepository) {}

  public listTeachers(): Promise<Teacher[]> {
    return this.repository.findAll();
  }

  public async getTeacher(id: string): Promise<Teacher> {
    const teacher = await this.repository.findById(id);

    if (!teacher) {
      throw new HttpError(404, 'Teacher not found');
    }

    return teacher;
  }

  public createTeacher(input: CreateTeacherInput): Promise<Teacher> {
    return this.repository.create(input);
  }

  public async updateTeacher(id: string, input: UpdateTeacherInput): Promise<Teacher> {
    const teacher = await this.repository.update(id, input);

    if (!teacher) {
      throw new HttpError(404, 'Teacher not found');
    }

    return teacher;
  }

  public async deleteTeacher(id: string): Promise<void> {
    const deleted = await this.repository.remove(id);

    if (!deleted) {
      throw new HttpError(404, 'Teacher not found');
    }
  }
}
