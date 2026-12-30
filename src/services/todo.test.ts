import { describe, expect, it } from "vitest";
import { openDatabase } from "../db.ts";
import { listTodos } from "./todo.ts";

describe("listTodos（サービス）", () => {
  it("保存したタスクの一覧を done を真偽値にそろえて返す", () => {
    const db = openDatabase(":memory:");
    db.prepare("INSERT INTO todos (id, todoTitle, done) VALUES (?, ?, ?)").run(
      "1",
      "牛乳を買う",
      1,
    );
    expect(listTodos(db)).toEqual([{ id: "1", todoTitle: "牛乳を買う", done: true }]);
  });
});
