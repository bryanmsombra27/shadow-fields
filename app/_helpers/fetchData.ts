type RequestMethods = "POST" | "DELETE" | "GET" | "PATCH" | "PUT";

interface RequestOptions {
  url: string;
  method?: RequestMethods;
  body?: any;
  token?: string;
}

export async function makeApiRequest<T>(options: RequestOptions): Promise<T> {
  const { url, body, token = "", method = "GET" } = options;

  const headers = new Headers();
  let optionRequest: RequestInit = {
    headers,
  };

  if (method != "GET" && method != "DELETE" && body) {
    headers.append("Content-Type", "application/json");
    optionRequest.method = method;
    optionRequest.body = JSON.stringify(body);
  }
  if (token) {
    headers.append("Authorization", `Bearer ${token}`);
  }

  const request = await fetch(
    `${process.env.NEXT_PUBLIC_BASE_API_URL}/${url}`,
    optionRequest,
  );
  const data = await request.json();

  return data;
}
