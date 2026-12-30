import { describe, expect, it } from "vitest";
import { createApp } from "../app.ts";
import { openDatabase } from "../db.ts";

describe("GET /todos", () => {
  it("200 と、保存したタスクの一覧（done は真偽値）を返す", async () => {
    const db = openDatabase(":memory:");
    db.prepare("INSERT INTO todos (id, todoTitle, done) VALUES (?, ?, ?)").run(
      "1",
      "牛乳を買う",
      0,
    );
    db.prepare("INSERT INTO todos (id, todoTitle, done) VALUES (?, ?, ?)").run(
      "2",
      "部屋を掃除する",
      1,
    );
    const app = createApp({ db, corsOrigins: [] });
    const res = await app.request("/todos");
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual([
      { id: "1", todoTitle: "牛乳を買う", done: false },
      { id: "2", todoTitle: "部屋を掃除する", done: true },
    ]);
  });

  it("タスクが無ければ 200 と空の配列を返す", async () => {
    const app = createApp({ db: openDatabase(":memory:"), corsOrigins: [] });
    const res = await app.request("/todos");
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual([]);
  });
});

describe("POST /todos", () => {
  it("201 と、生成した id・未完了（done=false）の作成したタスクを返し、行を保存する", async () => {
    const db = openDatabase(":memory:");
    const app = createApp({ db, corsOrigins: [] });
    const res = await app.request("/todos", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ todoTitle: "牛乳を買う" }),
    });
    expect(res.status).toBe(201);
    const todo = (await res.json()) as { id: string; todoTitle: string; done: boolean };
    expect(todo.todoTitle).toBe("牛乳を買う");
    expect(todo.done).toBe(false);
    expect(typeof todo.id).toBe("string");
    expect(todo.id.length).toBeGreaterThan(0);
    const rows = db.prepare("SELECT id, todoTitle, done FROM todos").all();
    expect(rows).toEqual([{ id: todo.id, todoTitle: "牛乳を買う", done: 0 }]);
  });

  it("todoTitle が空なら 400 とエラー規約の形の本文を返し、行を保存しない", async () => {
    const db = openDatabase(":memory:");
    const app = createApp({ db, corsOrigins: [] });
    const res = await app.request("/todos", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ todoTitle: "" }),
    });
    expect(res.status).toBe(400);
    expect(await res.json()).toEqual({
      code: "validation_error",
      message: "タスク名を入力してください",
    });
    expect(db.prepare("SELECT COUNT(*) AS count FROM todos").get()).toEqual({ count: 0 });
  });

  it("todoTitle が無ければ 400 を返す", async () => {
    const db = openDatabase(":memory:");
    const app = createApp({ db, corsOrigins: [] });
    const res = await app.request("/todos", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({}),
    });
    expect(res.status).toBe(400);
    expect(await res.json()).toEqual({
      code: "validation_error",
      message: "タスク名を入力してください",
    });
  });
});

describe("PATCH /todos/:id", () => {
  it("200 と、done を更新したタスクを返し、行を更新する", async () => {
    const db = openDatabase(":memory:");
    db.prepare("INSERT INTO todos (id, todoTitle, done) VALUES (?, ?, ?)").run(
      "1",
      "牛乳を買う",
      0,
    );
    const app = createApp({ db, corsOrigins: [] });
    const res = await app.request("/todos/1", {
      method: "PATCH",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ done: true }),
    });
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ id: "1", todoTitle: "牛乳を買う", done: true });
    const row = db.prepare("SELECT done FROM todos WHERE id = ?").get("1");
    expect(row).toEqual({ done: 1 });
  });

  it("対象が無ければ 404 とエラー規約の形の本文を返す", async () => {
    const db = openDatabase(":memory:");
    const app = createApp({ db, corsOrigins: [] });
    const res = await app.request("/todos/missing", {
      method: "PATCH",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ done: true }),
    });
    expect(res.status).toBe(404);
    expect(await res.json()).toEqual({
      code: "not_found",
      message: "タスクが見つかりません",
    });
  });

  it("done が真偽値でなければ 400 とエラー規約の形の本文を返し、行を更新しない", async () => {
    const db = openDatabase(":memory:");
    db.prepare("INSERT INTO todos (id, todoTitle, done) VALUES (?, ?, ?)").run(
      "1",
      "牛乳を買う",
      0,
    );
    const app = createApp({ db, corsOrigins: [] });
    const res = await app.request("/todos/1", {
      method: "PATCH",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({}),
    });
    expect(res.status).toBe(400);
    expect(await res.json()).toEqual({
      code: "validation_error",
      message: "完了状態を指定してください",
    });
    const row = db.prepare("SELECT done FROM todos WHERE id = ?").get("1");
    expect(row).toEqual({ done: 0 });
  });
});

describe("DELETE /todos/:id", () => {
  it("204 と本文なしを返し、行を削除する", async () => {
    const db = openDatabase(":memory:");
    db.prepare("INSERT INTO todos (id, todoTitle, done) VALUES (?, ?, ?)").run(
      "1",
      "牛乳を買う",
      0,
    );
    const app = createApp({ db, corsOrigins: [] });
    const res = await app.request("/todos/1", { method: "DELETE" });
    expect(res.status).toBe(204);
    expect(await res.text()).toBe("");
    expect(db.prepare("SELECT COUNT(*) AS count FROM todos").get()).toEqual({ count: 0 });
  });

  it("対象が無ければ 404 とエラー規約の形の本文を返す", async () => {
    const db = openDatabase(":memory:");
    const app = createApp({ db, corsOrigins: [] });
    const res = await app.request("/todos/missing", { method: "DELETE" });
    expect(res.status).toBe(404);
    expect(await res.json()).toEqual({
      code: "not_found",
      message: "タスクが見つかりません",
    });
  });
});
