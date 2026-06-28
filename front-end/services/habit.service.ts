import api from "./api";

type HabitPayload = Record<string, unknown>;

export const getHabits = async () => {
  const response = await api.get(
    "/habits"
  );

  return response.data?.data;
};

export const createHabit = async (
  data: HabitPayload
) => {
  const response = await api.post(
    "/habits",
    data
  );

  return response.data?.data;
};

export const updateHabit = async (
  id: string,
  data: HabitPayload
) => {
  const response = await api.put(
    `/habits/${id}`,
    data
  );

  return response.data?.data;
};

export const deleteHabit = async (
  id: string
) => {
  const response = await api.delete(
    `/habits/${id}`
  );

  return response.data?.data;
};