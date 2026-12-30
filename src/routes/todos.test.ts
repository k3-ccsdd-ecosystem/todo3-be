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
