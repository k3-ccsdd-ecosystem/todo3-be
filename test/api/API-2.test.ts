import { describe, expect, it } from "vitest";
import { createApp } from "../../src/app.ts";
import { openDatabase } from "../../src/db.ts";
import { contractErrors } from "../contract.ts";

describe("API-2 createTodo", () => {
  it("API-2: 201 と作成したタスクの応答が契約に合う", async () => {
    const db = openDatabase(":memory:");
    const res = await createApp({ db, corsOrigins: [] }).request("/todos", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ todoTitle: "牛乳を買う" }),
    });
    expect(res.status).toBe(201);
    expect(await contractErrors(res, "post", "/todos")).toEqual([]);
  });

  it("API-2: todoTitle が空なら 400 の応答が契約に合う", async () => {
    const db = openDatabase(":memory:");
    const res = await createApp({ db, corsOrigins: [] }).request("/todos", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ todoTitle: "" }),
    });
    expect(res.status).toBe(400);
    expect(await contractErrors(res, "post", "/todos")).toEqual([]);
  });
});
