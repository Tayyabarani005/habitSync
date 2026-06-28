import { db } from "../config/db";

export const createHabitRepo = async (
  userId: string,
  title: string,
  description: string,
  category: string,
  frequency: string
) => {
  const result = await db.query(
    `
    INSERT INTO habits
    (
      user_id,
      title,
      description,
      category,
      frequency
    )
    VALUES($1,$2,$3,$4,$5)
    RETURNING *
    `,
    [
      userId,
      title,
      description,
      category,
      frequency,
    ]
  );

  return result.rows[0];
};

export const getHabitsRepo = async (
  userId: string
) => {
  const result = await db.query(
    `
    SELECT *
    FROM habits
    WHERE user_id = $1
    ORDER BY created_at DESC
    `,
    [userId]
  );

  return result.rows;
};

export const getHabitByIdRepo = async (
  id: string
) => {
  const result = await db.query(
    `
    SELECT *
    FROM habits
    WHERE id = $1
    `,
    [id]
  );

  return result.rows[0];
};

export const updateHabitRepo = async (
  id: string,
  title: string,
  description: string,
  category: string,
  frequency: string
) => {
  const result = await db.query(
    `
    UPDATE habits
    SET
      title = $1,
      description = $2,
      category = $3,
      frequency = $4
    WHERE id = $5
    RETURNING *
    `,
    [
      title,
      description,
      category,
      frequency,
      id,
    ]
  );

  return result.rows[0];
};

export const deleteHabitRepo = async (
  id: string
) => {
  await db.query(
    `
    DELETE FROM habits
    WHERE id = $1
    `,
    [id]
  );
};