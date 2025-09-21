
import axios from "axios";
import { toast } from "react-toastify";
import { store } from "../redux/store";
// Base URL
export const URL = import.meta.env.VITE_APP_ENDPOINT_URL;
const access_token = localStorage?.getItem('access_token')
const api = axios.create({
  baseURL: URL,
});

// Attach token to every request
api.interceptors.request.use((config) => {
  const state = store.getState(); // ✅ direct access to redux state
  const token = state?.combinedReducer?.user_data?.access_token || access_token;
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Handle expired/invalid tokens
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // store.dispatch(setLogout());
      localStorage.clear();
    }

    if (error.response) {
      const errorMessage =
        error.response.data.error ||
        error.response.data.message ||
        error.message;

      if (errorMessage !== "unauthorized") toast.error(errorMessage);
    } else if (error.request) {
      toast.error("No response received from server.");
      console.error("No response received:", error.request);
    } else {
      toast.error(`Request failed: ${error.message}`);
      console.error("Request failed:", error.message);
    }
    return Promise.reject(error);
  }
);

// Generic fetch wrapper
export function fetchData(
  url: string,
  method: any,
  headers: any = {},
  data: any = null,
  params: any = null
) {
  return api({
    method,
    url,
    headers,
    data,
    params,
  });
}

// POST request
export const postData = async (
  url: string,
  data_req: any,
  token?: string,
  content_type: "application/json" | "multipart/form-data" = "application/json"
): Promise<any> => {
  const headers = {
    "Content-Type": content_type,
    ...(token && { Authorization: "Bearer " + token }),
  };
  return fetchData(url, "POST", headers, data_req);
};

// PATCH request
export const patchData = async (
  url: string,
  data_req: any,
  token?: string,
  content_type: "application/json" | "multipart/form-data" = "application/json"
): Promise<any> => {
  const headers = {
    "Content-Type": content_type,
    ...(token && { Authorization: "Bearer " + token }),
  };
  return fetchData(url, "PATCH", headers, data_req);
};

// Auth request (login)
export const AuthReq = async (
  url: string,
  data_req: any
): Promise<any> => {
  return fetchData(url, "POST", {
    Accept: "application/json",
    "Content-Type": "application/json",
  }, data_req);
};

// Get Image as Blob URL
export const getImage = async (url: string, token?: string): Promise<string | null> => {
  try {
    const response = await fetch(`${URL}${url}`, {
      method: "GET",
      headers: {
        Accept: "application/json",
        ...(token && { Authorization: "Bearer " + token }),
      },
    });
    if (!response.ok) throw new Error("Failed to fetch image");

    const blob = await response.blob();
    return window.URL.createObjectURL(blob);
  } catch (error) {
    console.error("Error fetching image:", error);
    return null;
  }
};

// File type detector
export function getFileType(filename: string): string | null {
  const regex = /\.([a-zA-Z0-9]+)$/;
  const match = filename?.match?.(regex);
  return match ? match[1] : null;
}

// Generic Fetch/Download API
export const callApi = async (
  url: string,
  method: "GET" | "POST" | "PATCH" = "GET",
  token?: string,
  body?: any,
  customHeaders?: Record<string, string>
): Promise<any> => {
  try {
    const isFormData = body instanceof FormData;

    const headers: Record<string, string> = {
      ...(token && { Authorization: `Bearer ${token}` }),
      ...(customHeaders || {}),
    };

    if (!isFormData) headers["Content-Type"] = "application/json";

    const options: RequestInit = {
      method,
      headers,
      body: isFormData ? body : body ? JSON.stringify(body) : undefined,
    };

    const response = await fetch(`${URL}${url}`, options);

    if (!response.ok) throw new Error(`HTTP error! Status: ${response.status}`);

    const contentType = response.headers.get("content-type");
    const contentDisposition = response.headers.get("content-disposition");

    // Handle file download (Excel, etc.)
    if (
      contentType?.includes("application/vnd.openxmlformats-officedocument.spreadsheetml.sheet") ||
      contentType?.includes("application/octet-stream")
    ) {
      const blob = await response.blob();
      let filename = "download.xlsx";

      if (contentDisposition) {
        const match = contentDisposition.match(/filename[^;=\n]*=((['"]).*?\2|[^;\n]*)/);
        if (match && match[1]) filename = match[1].replace(/['"]/g, "");
      }
      return { blob, filename };
    }

    if (contentType?.includes("application/json")) {
      return await response.json();
    }

    throw new Error("Unsupported content type: " + contentType);
  } catch (error) {
    console.error("API call failed:", error);
    throw error;
  }
};

export const getData = async (
  url: string,
  params?: Record<string, any>,
  body?: any
): Promise<any> => {
  const headers = {
    Accept: "application/json",
  };
  return fetchData(url, "GET", headers, body, params);
};


export const deleteData = async (
  url: string,
  data_req?: any,
  token?: string,
  content_type: "application/json" | "multipart/form-data" = "application/json"
): Promise<any> => {
  const headers = {
    "Content-Type": content_type,
    ...(token && { Authorization: "Bearer " + token }),
  };
 return fetchData(url, "DELETE", headers, data_req);
};

export default api;


