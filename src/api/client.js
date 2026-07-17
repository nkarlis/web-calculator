const CSRF_COOKIE_NAME = "XSRF-TOKEN";
const CSRF_HEADER_NAME = "X-XSRF-TOKEN";

export const getCsrfToken = () => {
  const match = document.cookie.match(
    new RegExp(`(?:^|;\\s*)${CSRF_COOKIE_NAME}=([^;]*)`)
  );
  return match ? decodeURIComponent(match[1]) : null;
};

export const ensureCsrfToken = async () => {
  await fetch("/auth/csrf", { credentials: "include" });
};

const withCsrfHeaders = (headers = {}, method = "GET") => {
  const nextHeaders = { ...headers };
  if (method !== "GET" && method !== "HEAD") {
    const csrfToken = getCsrfToken();
    if (csrfToken) {
      nextHeaders[CSRF_HEADER_NAME] = csrfToken;
    }
  }
  return nextHeaders;
};

const apiFetch = (path, options = {}) => {
  const method = options.method ?? "GET";
  return fetch(path, {
    credentials: "include",
    ...options,
    headers: withCsrfHeaders(
      {
        "Content-Type": "application/json",
        ...options.headers,
      },
      method
    ),
  });
};

export const login = async (username, password) => {
  await ensureCsrfToken();
  const response = await apiFetch("/auth/login", {
    method: "POST",
    body: JSON.stringify({ username, password }),
  });
  return response.ok;
};

export const logout = async () => {
  const response = await apiFetch("/auth/logout", {
    method: "POST",
  });
  return response.ok;
};

export const saveCalculation = async (calculation) => {
  const response = await apiFetch("/api/history", {
    method: "POST",
    body: JSON.stringify({ calculation }),
  });
  return response.ok;
};

const EMPTY_PAGE = {
  content: [],
  page: 0,
  size: 0,
  totalElements: 0,
  totalPages: 0,
};

export const fetchPagingHistory = async (page, size) => {
  const params = new URLSearchParams({
    page: String(page),
    size: String(size),
  });
  const response = await apiFetch(`/api/pagingHistory?${params.toString()}`);
  if (!response.ok) return EMPTY_PAGE;
  return response.json();
};

export const fetchCalculationCount = async () => {
  const response = await apiFetch("/api/calculationCount");
  if (!response.ok) return 0;
  return response.json();
};
