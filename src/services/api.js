const BASE_URL = "http://localhost:8080";

export const apiRequest = (
  endpoint,
  method = "GET",
  body = null
) => {

  const token = localStorage.getItem("token");

  const options = {
    method,
    headers: {
      "Content-Type": "application/json"
    }
  };

  if (token) {
    options.headers.Authorization = `Bearer ${token}`;
  }

  if (body) {
    options.body = JSON.stringify(body);
  }

  return fetch(`${BASE_URL}${endpoint}`, options)

    .then((response) => {

      return response
        .json()
        .catch(() => null)
        .then((data) => {

          if (!response.ok) {

            throw new Error(
              data?.message ||
              data?.error ||
              "Something went wrong"
            );
          }

          return data;
        });
    })

    .catch((error) => {

      throw new Error(
        error.message || "Network Error"
      );
    });
};