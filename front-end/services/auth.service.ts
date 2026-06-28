import api from "./api";

export const registerUser = async (
  data: {
    name: string;
    email: string;
    password: string;
  }
) => {
  const response = await api.post(
    "/auth/register",
    data
  );

  // backend responds with { success: true, data: user }
  return response.data?.data;
};

export const loginUser = async (
  data: {
    email: string;
    password: string;
  }
) => {
  const response = await api.post(
    "/auth/login",
    data
  );

  // backend responds with { success: true, data: { token, user } }
  return response.data?.data;
};