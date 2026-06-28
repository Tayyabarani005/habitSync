import { db } from "../config/db";

export const createLogRepo = async (
  habitId: string,
  completedDate: string,
  status: string
) => {
  const result = await db.query(
    `
    INSERT INTO habit_logs
    (
      habit_id,
      completed_date,
      status
    )
    VALUES ($1,$2,$3)
    RETURNING *
    `,
    [habitId, completedDate, status]
  );

  return result.rows[0];
};

export const getLogsByHabitRepo = async (
  habitId: string
) => {
  const result = await db.query(
    `
    SELECT *
    FROM habit_logs
    WHERE habit_id = $1
    ORDER BY completed_date DESC
    `,
    [habitId]
  );

  return result.rows;
};

export const updateLogRepo = async (
  id: string,
  completedDate: string,
  status: string
) => {
  const result = await db.query(
    `
    UPDATE habit_logs
    SET
      completed_date = $1,
      status = $2
    WHERE id = $3
    RETURNING *
    `,
    [completedDate, status, id]
  );

  return result.rows[0];
};

export const deleteLogRepo = async (
  id: string
) => {
  await db.query(
    `
    DELETE FROM habit_logs
    WHERE id = $1
    `,
    [id]
  );
};