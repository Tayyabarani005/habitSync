import api from "./api";

export const createLog = async (data: {
  habitId: string;
  completedDate: string;
  status: "Completed" | "Missed";
}) => {
  const response = await api.post("/logs", data);
  return response.data?.data;
};

export const getLogsByHabit = async (habitId: string) => {
  const response = await api.get(`/logs/${habitId}`);
  return response.data?.data;
};

export const updateLog = async (id: string, data: { completedDate: string; status: "Completed" | "Missed" }) => {
  const response = await api.put(`/logs/${id}`, data);
  return response.data?.data;
};

export const deleteLog = async (id: string) => {
  const response = await api.delete(`/logs/${id}`);
  return response.data?.data;
};
