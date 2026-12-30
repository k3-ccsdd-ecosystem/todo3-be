import { describe, expect, it } from "vitest";
import { openDatabase } from "../db.ts";
import { createTodo, deleteTodo, listTodos, updateTodo } from "./todo.ts";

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

describe("updateTodo（リポジトリ）", () => {
  it("対象の行の done を更新し、更新後のタスク（done は真偽値）を返す", () => {
    const db = openDatabase(":memory:");
    db.prepare("INSERT INTO todos (id, todoTitle, done) VALUES (?, ?, ?)").run(
      "1",
      "牛乳を買う",
      0,
    );
    const todo = updateTodo(db, "1", true);
    expect(todo).toEqual({ id: "1", todoTitle: "牛乳を買う", done: true });
    const row = db.prepare("SELECT id, todoTitle, done FROM todos WHERE id = ?").get("1");
    expect(row).toEqual({ id: "1", todoTitle: "牛乳を買う", done: 1 });
  });

  it("done が false なら 0 で保存する", () => {
    const db = openDatabase(":memory:");
    db.prepare("INSERT INTO todos (id, todoTitle, done) VALUES (?, ?, ?)").run(
      "1",
      "牛乳を買う",
      1,
    );
    updateTodo(db, "1", false);
    const row = db.prepare("SELECT done FROM todos WHERE id = ?").get("1");
    expect(row).toEqual({ done: 0 });
  });

  it("対象の行が無ければ null を返し、行を作らない", () => {
    const db = openDatabase(":memory:");
    expect(updateTodo(db, "missing", true)).toBeNull();
    expect(db.prepare("SELECT COUNT(*) AS count FROM todos").get()).toEqual({ count: 0 });
  });
});

describe("deleteTodo（リポジトリ）", () => {
  it("対象の行を削除し、true を返す", () => {
    const db = openDatabase(":memory:");
    db.prepare("INSERT INTO todos (id, todoTitle, done) VALUES (?, ?, ?)").run(
      "1",
      "牛乳を買う",
      0,
    );
    expect(deleteTodo(db, "1")).toBe(true);
    expect(db.prepare("SELECT COUNT(*) AS count FROM todos").get()).toEqual({ count: 0 });
  });

  it("対象の行が無ければ false を返す", () => {
    const db = openDatabase(":memory:");
    expect(deleteTodo(db, "missing")).toBe(false);
  });

  it("対象以外の行は残す", () => {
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
    expect(deleteTodo(db, "1")).toBe(true);
    expect(db.prepare("SELECT id FROM todos").all()).toEqual([{ id: "2" }]);
  });
});
