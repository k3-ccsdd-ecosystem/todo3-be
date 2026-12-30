import { describe, expect, it } from "vitest";
import { createApp } from "../../src/app.ts";
import { openDatabase } from "../../src/db.ts";
import { contractErrors } from "../contract.ts";

describe("API-1 listTodos", () => {
  it("API-1: 200 と一覧の応答が契約に合う", async () => {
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
    const res = await createApp({ db, corsOrigins: [] }).request("/todos");
    expect(res.status).toBe(200);
    expect(await contractErrors(res, "get", "/todos")).toEqual([]);
  });

  it("API-1: タスクが無くても 200 の応答が契約に合う", async () => {
    const db = openDatabase(":memory:");
    const res = await createApp({ db, corsOrigins: [] }).request("/todos");
    expect(res.status).toBe(200);
    expect(await contractErrors(res, "get", "/todos")).toEqual([]);
  });
});
