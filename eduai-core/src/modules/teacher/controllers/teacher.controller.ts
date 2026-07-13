import type { Request, Response } from 'express';
import { HttpError } from '../../../common/http-error';
import { parseCreateTeacherInput } from '../dto/create-teacher.dto';
import { parseUpdateTeacherInput } from '../dto/update-teacher.dto';
import { TeacherService } from '../services/teacher.service';

export class TeacherController {
  public constructor(private readonly service: TeacherService) {}

  public list = async (_request: Request, response: Response): Promise<void> => {
    const teachers = await this.service.listTeachers();
    response.json({ data: teachers });
  };

  public get = async (request: Request, response: Response): Promise<void> => {
    const id = requireTeacherId(request.params.id);
    const teacher = await this.service.getTeacher(id);
    response.json({ data: teacher });
  };

  public create = async (request: Request, response: Response): Promise<void> => {
    const input = parseCreateTeacherInput(request.body);
    const teacher = await this.service.createTeacher(input);
    response.status(201).json({ data: teacher });
  };

  public update = async (request: Request, response: Response): Promise<void> => {
    const id = requireTeacherId(request.params.id);
    const input = parseUpdateTeacherInput(request.body);
    const teacher = await this.service.updateTeacher(id, input);
    response.json({ data: teacher });
  };

  public remove = async (request: Request, response: Response): Promise<void> => {
    const id = requireTeacherId(request.params.id);
    await this.service.deleteTeacher(id);
    response.status(204).send();
  };
}

function requireTeacherId(id: string | undefined): string {
  if (!id) {
    throw new HttpError(400, 'Teacher id is required');
  }

  return id;
}
