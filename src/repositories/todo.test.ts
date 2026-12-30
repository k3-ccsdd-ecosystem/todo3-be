import { describe, expect, it } from "vitest";
import { openDatabase } from "../db.ts";
import { createTodo, listTodos } from "./todo.ts";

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

describe("createTodo（リポジトリ）", () => {
  it("todos テーブルに行を作成し、done を 0 / 1 で保存する", () => {
    const db = openDatabase(":memory:");
    const todo = createTodo(db, { id: "1", todoTitle: "牛乳を買う", done: false });
    expect(todo).toEqual({ id: "1", todoTitle: "牛乳を買う", done: false });
    const rows = db.prepare("SELECT id, todoTitle, done FROM todos").all();
    expect(rows).toEqual([{ id: "1", todoTitle: "牛乳を買う", done: 0 }]);
  });

  it("done が true なら 1 で保存する", () => {
    const db = openDatabase(":memory:");
    createTodo(db, { id: "2", todoTitle: "部屋を掃除する", done: true });
    const row = db.prepare("SELECT done FROM todos WHERE id = ?").get("2");
    expect(row).toEqual({ done: 1 });
  });
});
