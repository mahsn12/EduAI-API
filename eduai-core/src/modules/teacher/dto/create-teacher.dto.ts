import { HttpError } from '../../../common/http-error';
import type { TeacherStatus } from '../entities/teacher.entity';

export interface CreateTeacherInput {
  firstName: string;
  lastName: string;
  email: string;
  phone?: string | null;
  title?: string | null;
  bio?: string | null;
  avatarUrl?: string | null;
  department?: string | null;
  status?: TeacherStatus;
}

export function parseCreateTeacherInput(payload: unknown): CreateTeacherInput {
  if (!payload || typeof payload !== 'object') {
    throw new HttpError(400, 'Request body must be an object');
  }

  const data = payload as Record<string, unknown>;
  const firstName = readRequiredString(data.firstName, 'firstName');
  const lastName = readRequiredString(data.lastName, 'lastName');
  const email = readRequiredString(data.email, 'email').toLowerCase();

  return {
    firstName,
    lastName,
    email,
    phone: readOptionalString(data.phone),
    title: readOptionalString(data.title),
    bio: readOptionalString(data.bio),
    avatarUrl: readOptionalString(data.avatarUrl),
    department: readOptionalString(data.department),
    status: readOptionalStatus(data.status),
  };
}

function readRequiredString(value: unknown, fieldName: string): string {
  if (typeof value !== 'string' || value.trim().length === 0) {
    throw new HttpError(400, `${fieldName} is required`);
  }

  return value.trim();
}

function readOptionalString(value: unknown): string | null | undefined {
  if (value === undefined) {
    return undefined;
  }

  if (value === null) {
    return null;
  }

  if (typeof value !== 'string') {
    throw new HttpError(400, 'Optional text fields must be strings or null');
  }

  return value.trim();
}

function readOptionalStatus(value: unknown): TeacherStatus | undefined {
  if (value === undefined) {
    return undefined;
  }

  if (value === 'active' || value === 'inactive') {
    return value;
  }

  throw new HttpError(400, "status must be either 'active' or 'inactive'");
}
