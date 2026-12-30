import { describe, expect, it } from "vitest";
import { createApp } from "../../src/app.ts";
import { openDatabase } from "../../src/db.ts";
import { contractErrors } from "../contract.ts";

describe("API-4 deleteTodo", () => {
  it("API-4: 204 と本文なしの応答が契約に合う", async () => {
    const db = openDatabase(":memory:");
    db.prepare("INSERT INTO todos (id, todoTitle, done) VALUES (?, ?, ?)").run(
      "1",
      "牛乳を買う",
      0,
    );
    const res = await createApp({ db, corsOrigins: [] }).request("/todos/1", { method: "DELETE" });
    expect(res.status).toBe(204);
    expect(await contractErrors(res, "delete", "/todos/{id}")).toEqual([]);
  });

  it("API-4: 対象が無ければ 404 の応答が契約に合う", async () => {
    const db = openDatabase(":memory:");
    const res = await createApp({ db, corsOrigins: [] }).request("/todos/missing", {
      method: "DELETE",
    });
    expect(res.status).toBe(404);
    expect(await contractErrors(res, "delete", "/todos/{id}")).toEqual([]);
  });
});
