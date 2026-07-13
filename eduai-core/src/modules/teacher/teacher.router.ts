import { Router } from 'express';
import { asyncHandler } from '../../common/async-handler';
import type { Database } from '../../database/pg';
import { TeacherController } from './controllers/teacher.controller';
import { TeacherRepository } from './services/teacher.repository';
import { TeacherService } from './services/teacher.service';

export function createTeacherRouter(database: Database): Router {
  const router = Router();
  const repository = new TeacherRepository(database);
  const service = new TeacherService(repository);
  const controller = new TeacherController(service);

  router.get('/', asyncHandler(controller.list));
  router.get('/:id', asyncHandler(controller.get));
  router.post('/', asyncHandler(controller.create));
  router.patch('/:id', asyncHandler(controller.update));
  router.delete('/:id', asyncHandler(controller.remove));

  return router;
}
