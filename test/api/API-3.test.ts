import { describe, expect, it } from "vitest";
import { createApp } from "../../src/app.ts";
import { openDatabase } from "../../src/db.ts";
import { contractErrors } from "../contract.ts";

describe("API-3 updateTodo", () => {
  it("API-3: 200 と更新したタスクの応答が契約に合う", async () => {
    const db = openDatabase(":memory:");
    db.prepare("INSERT INTO todos (id, todoTitle, done) VALUES (?, ?, ?)").run(
      "1",
      "牛乳を買う",
      0,
    );
    const res = await createApp({ db, corsOrigins: [] }).request("/todos/1", {
      method: "PATCH",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ done: true }),
    });
    expect(res.status).toBe(200);
    expect(await contractErrors(res, "patch", "/todos/{id}")).toEqual([]);
  });

  it("API-3: done が真偽値でなければ 400 の応答が契約に合う", async () => {
    const db = openDatabase(":memory:");
    db.prepare("INSERT INTO todos (id, todoTitle, done) VALUES (?, ?, ?)").run(
      "1",
      "牛乳を買う",
      0,
    );
    const res = await createApp({ db, corsOrigins: [] }).request("/todos/1", {
      method: "PATCH",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({}),
    });
    expect(res.status).toBe(400);
    expect(await contractErrors(res, "patch", "/todos/{id}")).toEqual([]);
  });

  it("API-3: 対象が無ければ 404 の応答が契約に合う", async () => {
    const db = openDatabase(":memory:");
    const res = await createApp({ db, corsOrigins: [] }).request("/todos/missing", {
      method: "PATCH",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ done: true }),
    });
    expect(res.status).toBe(404);
    expect(await contractErrors(res, "patch", "/todos/{id}")).toEqual([]);
  });
});
