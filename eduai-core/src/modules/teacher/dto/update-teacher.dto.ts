import { HttpError } from '../../../common/http-error';
import type { TeacherStatus } from '../entities/teacher.entity';

export interface UpdateTeacherInput {
  firstName?: string;
  lastName?: string;
  email?: string;
  phone?: string | null;
  title?: string | null;
  bio?: string | null;
  avatarUrl?: string | null;
  department?: string | null;
  status?: TeacherStatus;
}

export function parseUpdateTeacherInput(payload: unknown): UpdateTeacherInput {
  if (!payload || typeof payload !== 'object') {
    throw new HttpError(400, 'Request body must be an object');
  }

  const data = payload as Record<string, unknown>;
  const input = {
    firstName: readOptionalString(data.firstName),
    lastName: readOptionalString(data.lastName),
    email: readOptionalString(data.email)?.toLowerCase(),
    phone: readOptionalNullableString(data.phone),
    title: readOptionalNullableString(data.title),
    bio: readOptionalNullableString(data.bio),
    avatarUrl: readOptionalNullableString(data.avatarUrl),
    department: readOptionalNullableString(data.department),
    status: readOptionalStatus(data.status),
  };

  if (Object.values(input).every((value) => value === undefined)) {
    throw new HttpError(400, 'At least one field must be provided');
  }

  return input;
}

function readOptionalString(value: unknown): string | undefined {
  if (value === undefined) {
    return undefined;
  }

  if (typeof value !== 'string' || value.trim().length === 0) {
    throw new HttpError(400, 'Text fields must be non-empty strings');
  }

  return value.trim();
}

function readOptionalNullableString(value: unknown): string | null | undefined {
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
