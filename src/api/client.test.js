import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import {
  fetchCalculationCount,
  fetchPagingHistory,
  login,
  logout,
  saveCalculation,
} from "./client";

beforeEach(() => {
  document.cookie = "XSRF-TOKEN=test-csrf-token";
});

afterEach(() => {
  vi.restoreAllMocks();
  document.cookie = "XSRF-TOKEN=; Max-Age=0";
});

describe("login", () => {
  it("returns true on successful login", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn(() => Promise.resolve({ ok: true }))
    );

    const result = await login("alice", "secret");

    expect(result).toBe(true);
    expect(fetch).toHaveBeenCalledWith("/auth/csrf", { credentials: "include" });
    expect(fetch).toHaveBeenCalledWith("/auth/login", {
      method: "POST",
      credentials: "include",
      headers: {
        "Content-Type": "application/json",
        "X-XSRF-TOKEN": "test-csrf-token",
      },
      body: JSON.stringify({ username: "alice", password: "secret" }),
    });
  });

  it("returns false on failed login", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn(() => Promise.resolve({ ok: false }))
    );

    expect(await login("alice", "wrong")).toBe(false);
  });
});

describe("logout", () => {
  it("posts to logout endpoint", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn(() => Promise.resolve({ ok: true }))
    );

    const result = await logout();

    expect(result).toBe(true);
    expect(fetch).toHaveBeenCalledWith("/auth/logout", {
      method: "POST",
      credentials: "include",
      headers: {
        "Content-Type": "application/json",
        "X-XSRF-TOKEN": "test-csrf-token",
      },
    });
  });
});

describe("saveCalculation", () => {
  it("posts calculation as JSON", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn(() => Promise.resolve({ ok: true }))
    );

    const result = await saveCalculation("2+2");

    expect(result).toBe(true);
    expect(fetch).toHaveBeenCalledWith("/api/history", {
      method: "POST",
      credentials: "include",
      headers: {
        "Content-Type": "application/json",
        "X-XSRF-TOKEN": "test-csrf-token",
      },
      body: JSON.stringify({ calculation: "2+2" }),
    });
  });
});

describe("fetchPagingHistory", () => {
  it("returns parsed page on success", async () => {
    const page = {
      content: [{ calculation: "1+1", result: "2" }],
      page: 0,
      size: 10,
      totalElements: 1,
      totalPages: 1,
    };
    vi.stubGlobal(
      "fetch",
      vi.fn(() =>
        Promise.resolve({ ok: true, json: () => Promise.resolve(page) })
      )
    );

    const result = await fetchPagingHistory(0, 10);

    expect(result).toEqual(page);
    expect(fetch).toHaveBeenCalledWith(
      "/api/pagingHistory?page=0&size=10",
      expect.objectContaining({ credentials: "include" })
    );
  });

  it("returns empty page on failure", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn(() => Promise.resolve({ ok: false }))
    );

    expect(await fetchPagingHistory(0, 10)).toEqual({
      content: [],
      page: 0,
      size: 0,
      totalElements: 0,
      totalPages: 0,
    });
  });
});

describe("fetchCalculationCount", () => {
  it("returns count on success", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn(() =>
        Promise.resolve({ ok: true, json: () => Promise.resolve(42) })
      )
    );

    expect(await fetchCalculationCount()).toBe(42);
    expect(fetch).toHaveBeenCalledWith(
      "/api/calculationCount",
      expect.objectContaining({ credentials: "include" })
    );
  });

  it("returns 0 on failure", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn(() => Promise.resolve({ ok: false }))
    );

    expect(await fetchCalculationCount()).toBe(0);
  });
});
