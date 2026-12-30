import { describe, expect, it } from "vitest";
import { openDatabase } from "../db.ts";
import { createTodo, listTodos } from "./todo.ts";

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

describe("createTodo（サービス）", () => {
  it("id を生成し、done を未完了（false）で作成して保存する", () => {
    const db = openDatabase(":memory:");
    const todo = createTodo(db, "牛乳を買う");
    expect(todo.todoTitle).toBe("牛乳を買う");
    expect(todo.done).toBe(false);
    expect(typeof todo.id).toBe("string");
    expect(todo.id.length).toBeGreaterThan(0);
    expect(listTodos(db)).toEqual([todo]);
  });

  it("作成するたびに別の id を振る", () => {
    const db = openDatabase(":memory:");
    const first = createTodo(db, "牛乳を買う");
    const second = createTodo(db, "部屋を掃除する");
    expect(first.id).not.toBe(second.id);
  });
});
