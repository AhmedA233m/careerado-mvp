const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8000";


type RequestOptions = {
  method?: string;
  body?: unknown;
  token?: string;
};


export async function apiRequest<T>(
  endpoint: string,
  options: RequestOptions = {},
): Promise<T> {
  const response = await fetch(`${API_URL}${endpoint}`, {
    method: options.method || "GET",
    headers: {
      "Content-Type": "application/json",

      ...(options.token
        ? {
            Authorization: `Bearer ${options.token}`,
          }
        : {}),
    },

    body: options.body
      ? JSON.stringify(options.body)
      : undefined,
  });


  if (!response.ok) {
    const error = await response.json();

    throw new Error(
      error.detail || "Something went wrong",
    );
  }


  return response.json();
}