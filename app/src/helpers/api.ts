import type { AxiosResponse } from "axios";

export const getAPIData = <T = unknown>(
  promise: Promise<AxiosResponse<T>>
): Promise<T> => {
  return promise.then((response: AxiosResponse<T>) => {
    if (!response?.data) {
      return Promise.reject(new Error("No data received from API"));
    }
    return response.data;
  });
};
