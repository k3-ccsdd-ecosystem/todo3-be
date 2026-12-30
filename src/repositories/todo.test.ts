import { describe, expect, it } from "vitest";
import { openDatabase } from "../db.ts";
import { listTodos } from "./todo.ts";

describe("listTodos（リポジトリ）", () => {
  it("todos テーブルが空なら空の配列を返す", () => {
    const db = openDatabase(":memory:");
    expect(listTodos(db)).toEqual([]);
  });

  it("保存した行を読み取り、done（0 / 1）を真偽値にそろえて返す", () => {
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
    expect(listTodos(db)).toEqual([
      { id: "1", todoTitle: "牛乳を買う", done: false },
      { id: "2", todoTitle: "部屋を掃除する", done: true },
    ]);
  });
});
