import type { Database } from '../../../database/pg';
import type { CreateTeacherInput } from '../dto/create-teacher.dto';
import type { UpdateTeacherInput } from '../dto/update-teacher.dto';
import type { Teacher } from '../entities/teacher.entity';

type TeacherRow = {
  id: string;
  first_name: string;
  last_name: string;
  email: string;
  phone: string | null;
  title: string | null;
  bio: string | null;
  avatar_url: string | null;
  department: string | null;
  status: 'active' | 'inactive';
  created_at: string;
  updated_at: string;
};

const teacherSelect = `
  SELECT
    id,
    first_name,
    last_name,
    email,
    phone,
    title,
    bio,
    avatar_url,
    department,
    status,
    created_at,
    updated_at
  FROM teachers
`;

export class TeacherRepository {
  public constructor(private readonly database: Database) {}

  public async findAll(): Promise<Teacher[]> {
    const rows = await this.database.query<TeacherRow>(`${teacherSelect} ORDER BY created_at DESC`);
    return rows.map(mapTeacherRow);
  }

  public async findById(id: string): Promise<Teacher | null> {
    const rows = await this.database.query<TeacherRow>(`${teacherSelect} WHERE id = $1`, [id]);
    return rows.length > 0 ? mapTeacherRow(rows[0]) : null;
  }

  public async create(input: CreateTeacherInput): Promise<Teacher> {
    const rows = await this.database.query<TeacherRow>(
      `
        INSERT INTO teachers (
          first_name,
          last_name,
          email,
          phone,
          title,
          bio,
          avatar_url,
          department,
          status
        )
        VALUES ($1, $2, $3, $4, $5, $6, $7, $8, COALESCE($9, 'active'))
        RETURNING
          id,
          first_name,
          last_name,
          email,
          phone,
          title,
          bio,
          avatar_url,
          department,
          status,
          created_at,
          updated_at
      `,
      [
        input.firstName,
        input.lastName,
        input.email,
        input.phone ?? null,
        input.title ?? null,
        input.bio ?? null,
        input.avatarUrl ?? null,
        input.department ?? null,
        input.status ?? null,
      ],
    );

    return mapTeacherRow(rows[0]);
  }

  public async update(id: string, input: UpdateTeacherInput): Promise<Teacher | null> {
    const setClauses: string[] = [];
    const values: unknown[] = [id];

    if (input.firstName !== undefined) {
      values.push(input.firstName);
      setClauses.push(`first_name = $${values.length}`);
    }

    if (input.lastName !== undefined) {
      values.push(input.lastName);
      setClauses.push(`last_name = $${values.length}`);
    }

    if (input.email !== undefined) {
      values.push(input.email);
      setClauses.push(`email = $${values.length}`);
    }

    if (input.phone !== undefined) {
      values.push(input.phone);
      setClauses.push(`phone = $${values.length}`);
    }

    if (input.title !== undefined) {
      values.push(input.title);
      setClauses.push(`title = $${values.length}`);
    }

    if (input.bio !== undefined) {
      values.push(input.bio);
      setClauses.push(`bio = $${values.length}`);
    }

    if (input.avatarUrl !== undefined) {
      values.push(input.avatarUrl);
      setClauses.push(`avatar_url = $${values.length}`);
    }

    if (input.department !== undefined) {
      values.push(input.department);
      setClauses.push(`department = $${values.length}`);
    }

    if (input.status !== undefined) {
      values.push(input.status);
      setClauses.push(`status = $${values.length}`);
    }

    setClauses.push('updated_at = NOW()');

    const rows = await this.database.query<TeacherRow>(
      `
        UPDATE teachers
        SET ${setClauses.join(', ')}
        WHERE id = $1
        RETURNING
          id,
          first_name,
          last_name,
          email,
          phone,
          title,
          bio,
          avatar_url,
          department,
          status,
          created_at,
          updated_at
      `,
      values,
    );

    return rows.length > 0 ? mapTeacherRow(rows[0]) : null;
  }

  public async remove(id: string): Promise<boolean> {
    const rows = await this.database.query<{ id: string }>('DELETE FROM teachers WHERE id = $1 RETURNING id', [id]);
    return rows.length > 0;
  }
}

function mapTeacherRow(row: TeacherRow): Teacher {
  return {
    id: row.id,
    firstName: row.first_name,
    lastName: row.last_name,
    email: row.email,
    phone: row.phone,
    title: row.title,
    bio: row.bio,
    avatarUrl: row.avatar_url,
    department: row.department,
    status: row.status,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}
