import axiosLib from "axios";
import { getAPIData } from "../helpers/api";

export const axios = axiosLib.create({
  timeout: 10000,
  baseURL: "http://localhost:8000",
});

export const sendGet = async <T = unknown>(
  path: string,
  params?: Record<string, unknown>
): Promise<T> => {
  return getAPIData<T>(axios.get(path, { params }));
};

export const sendPost = async <T = unknown>(
  path: string,
  data?: Record<string, unknown>
): Promise<T> => {
  return getAPIData<T>(axios.post(path, data));
};
